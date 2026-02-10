"use client"

/**
 * ============================================================================
 * SISTEMA DE FACTURACIÓN PARA CAJERO - LuckFeer
 * ============================================================================
 * Este componente permite al cajero crear facturas sin necesidad de tener
 * un cliente registrado en el sistema. El cajero puede ingresar manualmente
 * el nombre y documento del cliente.
 *
 * Características:
 * - Ingreso manual de datos del cliente (nombre, documento)
 * - Selección de productos con búsqueda y preview de imagen
 * - Cálculo automático de totales e IVA
 * - Exportar factura a PDF
 * - Exportar factura a Excel
 * - Imprimir factura directamente
 * ============================================================================
 */

import type React from "react"
import { useState, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Trash2,
  Plus,
  Receipt,
  FileText,
  FileSpreadsheet,
  Printer,
  User,
  CreditCard,
  Banknote,
  CheckCircle2,
  Search,
  Package,
  ImageIcon,
} from "lucide-react"

// ----------------------------------------------------------------------------
// INTERFACES - Definición de tipos para el sistema de facturación
// ----------------------------------------------------------------------------

/**
 * Representa un item dentro de la factura
 */
interface BillingItem {
  id: number
  name: string
  price: number
  quantity: number
  subtotal: number
  image?: string // Agregado campo de imagen
}

/**
 * Datos del cliente ingresados manualmente por el cajero
 */
interface ManualCustomer {
  name: string
  documentType: string
  documentNumber: string
}

/**
 * Datos completos de la factura generada
 */
interface Invoice {
  number: string
  date: string
  customer: ManualCustomer
  items: BillingItem[]
  subtotal: number
  tax: number
  total: number
  paymentMethod: string
}

// ----------------------------------------------------------------------------
// DATOS MOCK - Productos disponibles para agregar a la factura
// ----------------------------------------------------------------------------

/**
 * Productos de prueba con imagenes actualizadas
 * Las imagenes estan organizadas en /public/images/productos/
 */
const mockProducts = [
  {
    id: 1,
    name: "Martillo de Carpintero",
    price: 25.99,
    stock: 45,
    category: "Herramientas",
    image: "/images/productos/martillo-16oz.jpg",
  },
  {
    id: 2,
    name: "Destornillador Phillips",
    price: 8.5,
    stock: 120,
    category: "Herramientas",
    image: "/images/productos/destornillador-phillips.jpg",
  },
  {
    id: 3,
    name: "Taladro Eléctrico",
    price: 89.99,
    stock: 15,
    category: "Herramientas Eléctricas",
    image: "/images/productos/taladro-electrico.jpg",
  },
  {
    id: 4,
    name: "Pintura Blanca 1 Galón",
    price: 35.0,
    stock: 60,
    category: "Pinturas",
    image: "/images/productos/pintura-galon-blanco.jpg",
  },
  {
    id: 5,
    name: "Clavos 2 pulgadas (100u)",
    price: 5.99,
    stock: 200,
    category: "Clavos y Tornillos",
    image: "/images/productos/clavos-2-pulgadas.jpg",
  },
  {
    id: 6,
    name: "Tornillos Madera (50u)",
    price: 4.5,
    stock: 180,
    category: "Clavos y Tornillos",
    image: "/images/productos/tornillos-madera.jpg",
  },
  {
    id: 7,
    name: "Cinta Métrica 5m",
    price: 12.99,
    stock: 75,
    category: "Medición",
    image: "/images/productos/cinta-metrica-5m.jpg",
  },
  {
    id: 8,
    name: 'Llave Inglesa 10"',
    price: 18.5,
    stock: 40,
    category: "Herramientas",
    image: "/images/productos/llave-ajustable-10.jpg",
  },
  {
    id: 9,
    name: "Sierra Manual",
    price: 22.0,
    stock: 30,
    category: "Herramientas",
    image: "/images/productos/serrucho-carpinteria.jpg",
  },
  {
    id: 10,
    name: "Brocha 3 pulgadas",
    price: 6.99,
    stock: 90,
    category: "Pinturas",
    image: "/images/productos/brocha-3-pulgadas.jpg",
  },
]

// ----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------------

export function CashierBilling() {
  // -------------------------------------------------------------------------
  // ESTADOS DEL COMPONENTE
  // -------------------------------------------------------------------------

  /** Datos del cliente ingresados manualmente */
  const [customer, setCustomer] = useState<ManualCustomer>({
    name: "",
    documentType: "cedula",
    documentNumber: "",
  })

  /** Items agregados a la factura actual */
  const [billingItems, setBillingItems] = useState<BillingItem[]>([])

  /** Controla la visibilidad del selector de productos */
  const [showProductSelector, setShowProductSelector] = useState(false)

  /** Texto de búsqueda para filtrar productos */
  const [productSearch, setProductSearch] = useState("")

  /** Método de pago seleccionado */
  const [paymentMethod, setPaymentMethod] = useState<string>("")

  /** Factura generada para previsualización */
  const [generatedInvoice, setGeneratedInvoice] = useState<Invoice | null>(null)

  /** Controla la visibilidad del modal de factura */
  const [showInvoiceModal, setShowInvoiceModal] = useState(false)

  /** Referencia al contenedor de la factura para impresión */
  const invoiceRef = useRef<HTMLDivElement>(null)

  const [hoveredProductId, setHoveredProductId] = useState<number | null>(null)

  // -------------------------------------------------------------------------
  // FUNCIONES DE MANEJO DE PRODUCTOS
  // -------------------------------------------------------------------------

  /**
   * Agrega un producto a la factura o incrementa su cantidad si ya existe
   * @param product - Producto a agregar
   */
  const addProduct = (product: { id: number; name: string; price: number; image?: string }) => {
    const existingItem = billingItems.find((item) => item.id === product.id)

    if (existingItem) {
      // Si el producto ya existe, incrementar cantidad
      setBillingItems(
        billingItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
            : item,
        ),
      )
    } else {
      // Si es nuevo, agregarlo a la lista con su imagen
      setBillingItems([
        ...billingItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          subtotal: product.price,
          image: product.image, // Guardar imagen del producto
        },
      ])
    }
    setShowProductSelector(false)
    setProductSearch("")
  }

  /**
   * Actualiza la cantidad de un producto en la factura
   * @param id - ID del producto
   * @param quantity - Nueva cantidad
   */
  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }

    setBillingItems(
      billingItems.map((item) => (item.id === id ? { ...item, quantity, subtotal: quantity * item.price } : item)),
    )
  }

  /**
   * Elimina un producto de la factura
   * @param id - ID del producto a eliminar
   */
  const removeItem = (id: number) => {
    setBillingItems(billingItems.filter((item) => item.id !== id))
  }

  // -------------------------------------------------------------------------
  // CÁLCULOS DE TOTALES
  // -------------------------------------------------------------------------

  /** Subtotal de todos los items */
  const subtotal = billingItems.reduce((sum, item) => sum + item.subtotal, 0)

  /** IVA calculado al 12% */
  const tax = subtotal * 0.12

  /** Total final incluyendo IVA */
  const total = subtotal + tax

  // -------------------------------------------------------------------------
  // FUNCIONES DE GENERACIÓN DE FACTURA
  // -------------------------------------------------------------------------

  /**
   * Genera el número de factura único basado en timestamp
   * Formato: FAC-YYYYMMDD-XXXX
   */
  const generateInvoiceNumber = () => {
    const now = new Date()
    const date = now.toISOString().slice(0, 10).replace(/-/g, "")
    const random = Math.floor(Math.random() * 9999)
      .toString()
      .padStart(4, "0")
    return `FAC-${date}-${random}`
  }

  /**
   * Genera la factura completa y muestra el modal de previsualización
   */
  const handleGenerateInvoice = (e: React.FormEvent) => {
    e.preventDefault()

    // Validaciones
    if (!customer.name.trim()) {
      alert("Por favor ingresa el nombre del cliente")
      return
    }
    if (!customer.documentNumber.trim()) {
      alert("Por favor ingresa el documento del cliente")
      return
    }
    if (billingItems.length === 0) {
      alert("Por favor agrega al menos un producto")
      return
    }
    if (!paymentMethod) {
      alert("Por favor selecciona un método de pago")
      return
    }

    // Crear objeto de factura
    const invoice: Invoice = {
      number: generateInvoiceNumber(),
      date: new Date().toLocaleString("es-ES"),
      customer: { ...customer },
      items: [...billingItems],
      subtotal,
      tax,
      total,
      paymentMethod,
    }

    setGeneratedInvoice(invoice)
    setShowInvoiceModal(true)
  }

  // -------------------------------------------------------------------------
  // FUNCIONES DE EXPORTACIÓN
  // -------------------------------------------------------------------------

  /**
   * Genera y descarga la factura en formato PDF
   * Utiliza la API de impresión del navegador para generar el PDF
   */
  const downloadPDF = () => {
    if (!generatedInvoice) return

    // Crear contenido HTML para el PDF
    const pdfContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Factura ${generatedInvoice.number}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #1e3a5f; padding-bottom: 20px; }
          .header h1 { color: #1e3a5f; margin: 0; font-size: 28px; }
          .header p { color: #666; margin: 5px 0; }
          .invoice-info { display: flex; justify-content: space-between; margin-bottom: 30px; }
          .customer-info, .invoice-details { background: #f8f9fa; padding: 15px; border-radius: 8px; width: 48%; }
          .customer-info h3, .invoice-details h3 { margin: 0 0 10px 0; color: #1e3a5f; font-size: 14px; }
          .customer-info p, .invoice-details p { margin: 5px 0; font-size: 13px; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th { background: #1e3a5f; color: white; padding: 12px; text-align: left; }
          td { padding: 12px; border-bottom: 1px solid #ddd; }
          .totals { text-align: right; margin-top: 20px; }
          .totals p { margin: 5px 0; font-size: 14px; }
          .totals .total { font-size: 20px; font-weight: bold; color: #1e3a5f; }
          .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🔧 LUCKFEER</h1>
          <p>Ferretería y Materiales de Construcción</p>
          <p>NIT: 123456789-0 | Tel: (555) 123-4567</p>
        </div>
        
        <div class="invoice-info">
          <div class="customer-info">
            <h3>CLIENTE</h3>
            <p><strong>Nombre:</strong> ${generatedInvoice.customer.name}</p>
            <p><strong>Documento:</strong> ${generatedInvoice.customer.documentType.toUpperCase()} ${generatedInvoice.customer.documentNumber}</p>
          </div>
          <div class="invoice-details">
            <h3>FACTURA</h3>
            <p><strong>No:</strong> ${generatedInvoice.number}</p>
            <p><strong>Fecha:</strong> ${generatedInvoice.date}</p>
            <p><strong>Pago:</strong> ${generatedInvoice.paymentMethod === "efectivo" ? "Efectivo" : "Tarjeta"}</p>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio Unit.</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${generatedInvoice.items
              .map(
                (item) => `
              <tr>
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>$${item.subtotal.toFixed(2)}</td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>

        <div class="totals">
          <p>Subtotal: $${generatedInvoice.subtotal.toFixed(2)}</p>
          <p>IVA (12%): $${generatedInvoice.tax.toFixed(2)}</p>
          <p class="total">TOTAL: $${generatedInvoice.total.toFixed(2)}</p>
        </div>

        <div class="footer">
          <p>¡Gracias por su compra!</p>
          <p>LuckFeer - Su ferretería de confianza</p>
        </div>
      </body>
      </html>
    `

    // Abrir ventana de impresión para guardar como PDF
    const printWindow = window.open("", "_blank")
    if (printWindow) {
      printWindow.document.write(pdfContent)
      printWindow.document.close()
      printWindow.print()
    }
  }

  /**
   * Genera y descarga la factura en formato Excel (CSV)
   * Crea un archivo CSV compatible con Excel
   */
  const downloadExcel = () => {
    if (!generatedInvoice) return

    // Crear contenido CSV
    let csvContent = "FACTURA LUCKFEER\n\n"
    csvContent += `Numero de Factura,${generatedInvoice.number}\n`
    csvContent += `Fecha,${generatedInvoice.date}\n`
    csvContent += `Cliente,${generatedInvoice.customer.name}\n`
    csvContent += `Documento,${generatedInvoice.customer.documentType} ${generatedInvoice.customer.documentNumber}\n`
    csvContent += `Metodo de Pago,${generatedInvoice.paymentMethod}\n\n`

    csvContent += "DETALLE DE PRODUCTOS\n"
    csvContent += "Producto,Precio Unitario,Cantidad,Subtotal\n"

    generatedInvoice.items.forEach((item) => {
      csvContent += `${item.name},$${item.price.toFixed(2)},${item.quantity},$${item.subtotal.toFixed(2)}\n`
    })

    csvContent += `\nSubtotal,,,$ ${generatedInvoice.subtotal.toFixed(2)}\n`
    csvContent += `IVA (12%),,,$ ${generatedInvoice.tax.toFixed(2)}\n`
    csvContent += `TOTAL,,,$ ${generatedInvoice.total.toFixed(2)}\n`

    // Crear y descargar archivo
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `Factura_${generatedInvoice.number}.csv`
    link.click()
  }

  /**
   * Imprime la factura directamente
   */
  const printInvoice = () => {
    downloadPDF()
  }

  /**
   * Reinicia el formulario después de completar una venta
   */
  const resetForm = () => {
    setCustomer({ name: "", documentType: "cedula", documentNumber: "" })
    setBillingItems([])
    setPaymentMethod("")
    setGeneratedInvoice(null)
    setShowInvoiceModal(false)
  }

  // -------------------------------------------------------------------------
  // FILTRADO DE PRODUCTOS
  // -------------------------------------------------------------------------

  /** Productos filtrados según el texto de búsqueda */
  const filteredProducts = mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      product.category.toLowerCase().includes(productSearch.toLowerCase()),
  )

  // -------------------------------------------------------------------------
  // RENDERIZADO DEL COMPONENTE
  // -------------------------------------------------------------------------

  return (
    <div className="space-y-6">
      {/* ------------------------------------------------------------------ */}
      {/* FORMULARIO PRINCIPAL DE FACTURACIÓN */}
      {/* ------------------------------------------------------------------ */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Receipt className="h-5 w-5 text-primary" />
            Nueva Factura Rápida
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerateInvoice} className="space-y-6">
            {/* -------------------------------------------------------------- */}
            {/* SECCIÓN: DATOS DEL CLIENTE (INGRESO MANUAL) */}
            {/* -------------------------------------------------------------- */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <User className="h-4 w-4 text-primary" />
                Datos del Cliente
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Campo: Nombre del cliente */}
                <div className="md:col-span-1 space-y-2">
                  <Label htmlFor="customerName">Nombre Completo *</Label>
                  <Input
                    id="customerName"
                    placeholder="Ej: Juan Pérez"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    className="bg-background"
                  />
                </div>

                {/* Campo: Tipo de documento */}
                <div className="space-y-2">
                  <Label htmlFor="documentType">Tipo Documento</Label>
                  <Select
                    value={customer.documentType}
                    onValueChange={(value) => setCustomer({ ...customer, documentType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cedula">Cédula</SelectItem>
                      <SelectItem value="ruc">RUC</SelectItem>
                      <SelectItem value="pasaporte">Pasaporte</SelectItem>
                      <SelectItem value="consumidor_final">Consumidor Final</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Campo: Número de documento */}
                <div className="space-y-2">
                  <Label htmlFor="documentNumber">Número de Documento *</Label>
                  <Input
                    id="documentNumber"
                    placeholder="Ej: 1234567890"
                    value={customer.documentNumber}
                    onChange={(e) => setCustomer({ ...customer, documentNumber: e.target.value })}
                    className="bg-background"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* -------------------------------------------------------------- */}
            {/* SECCIÓN: PRODUCTOS DE LA FACTURA */}
            {/* -------------------------------------------------------------- */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Package className="h-4 w-4 text-primary" />
                  Productos
                </div>
                <Button type="button" variant="outline" size="sm" onClick={() => setShowProductSelector(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Agregar Producto
                </Button>
              </div>

              {/* Tabla de productos agregados */}
              {billingItems.length > 0 ? (
                <div className="relative border border-border rounded-lg overflow-visible">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="text-foreground">Producto</TableHead>
                        <TableHead className="text-foreground">Precio</TableHead>
                        <TableHead className="text-foreground w-24">Cant.</TableHead>
                        <TableHead className="text-foreground text-right">Subtotal</TableHead>
                        <TableHead className="text-foreground w-16"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {billingItems.map((item) => (
                        <TableRow
                          key={item.id}
                          className="relative"
                          onMouseEnter={() => setHoveredProductId(item.id)}
                          onMouseLeave={() => setHoveredProductId(null)}
                        >
                          <TableCell className="font-medium text-foreground">
                            <div className="flex items-center gap-3">
                              <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                                {item.image ? (
                                  <Image
                                    src={item.image || "/placeholder.svg"}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <Package className="h-5 w-5 text-muted-foreground" />
                                  </div>
                                )}
                              </div>
                              <span>{item.name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-foreground">${item.price.toFixed(2)}</TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, Number.parseInt(e.target.value) || 0)}
                              className="w-20 bg-background"
                            />
                          </TableCell>
                          <TableCell className="text-right font-medium text-foreground">
                            ${item.subtotal.toFixed(2)}
                          </TableCell>
                          <TableCell>
                              <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:bg-destructive/10"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  
                  {/* Preview de imagen del producto - Fuera de la tabla para evitar errores de hidratacion */}
                  {hoveredProductId && (
                    (() => {
                      const hoveredItem = billingItems.find(item => item.id === hoveredProductId)
                      if (!hoveredItem?.image) return null
                      return (
                        <div className="fixed z-50 pointer-events-none" style={{ top: '50%', left: '20%', transform: 'translate(-50%, -50%)' }}>
                          <div className="bg-card border border-border rounded-xl shadow-2xl p-3 w-56 animate-in fade-in-0 zoom-in-95 duration-200">
                            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-border">
                              <ImageIcon className="h-4 w-4 text-primary" />
                              <span className="text-xs font-medium text-muted-foreground">Vista previa</span>
                            </div>
                            <div className="relative w-full h-40 rounded-lg overflow-hidden bg-muted">
                              <Image
                                src={hoveredItem.image || "/placeholder.svg"}
                                alt={hoveredItem.name}
                                fill
                                className="object-contain"
                              />
                            </div>
                            <p className="mt-2 text-sm font-medium text-foreground text-center">{hoveredItem.name}</p>
                          </div>
                        </div>
                      )
                    })()
                  )}
                </div>
              ) : (
                <div className="border border-dashed border-border rounded-lg p-8 text-center">
                  <Package className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">No hay productos agregados</p>
                  <p className="text-sm text-muted-foreground">Haz clic en "Agregar Producto" para comenzar</p>
                </div>
              )}
            </div>

            <Separator />

            {/* -------------------------------------------------------------- */}
            {/* SECCIÓN: MÉTODO DE PAGO Y TOTALES */}
            {/* -------------------------------------------------------------- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Método de pago */}
              <div className="space-y-4">
                <Label className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-primary" />
                  Método de Pago *
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant={paymentMethod === "efectivo" ? "default" : "outline"}
                    className={`h-16 flex flex-col items-center gap-1 ${
                      paymentMethod === "efectivo" ? "bg-primary text-primary-foreground" : ""
                    }`}
                    onClick={() => setPaymentMethod("efectivo")}
                  >
                    <Banknote className="h-5 w-5" />
                    <span>Efectivo</span>
                  </Button>
                  <Button
                    type="button"
                    variant={paymentMethod === "tarjeta" ? "default" : "outline"}
                    className={`h-16 flex flex-col items-center gap-1 ${
                      paymentMethod === "tarjeta" ? "bg-primary text-primary-foreground" : ""
                    }`}
                    onClick={() => setPaymentMethod("tarjeta")}
                  >
                    <CreditCard className="h-5 w-5" />
                    <span>Tarjeta</span>
                  </Button>
                </div>
              </div>

              {/* Resumen de totales */}
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="text-foreground">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">IVA (12%):</span>
                  <span className="text-foreground">${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-foreground">Total:</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Botón generar factura */}
            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={billingItems.length === 0 || !customer.name || !customer.documentNumber || !paymentMethod}
            >
              <Receipt className="mr-2 h-5 w-5" />
              Generar Factura
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* ------------------------------------------------------------------ */}
      {/* MODAL: SELECTOR DE PRODUCTOS */}
      {/* ------------------------------------------------------------------ */}
      <Dialog open={showProductSelector} onOpenChange={setShowProductSelector}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Seleccionar Producto</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Buscador de productos */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o categoría..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Lista de productos con preview de imagen */}
            <div className="max-h-96 overflow-y-auto space-y-2">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="relative"
                  onMouseEnter={() => setHoveredProductId(product.id + 1000)} // Offset para diferenciar
                  onMouseLeave={() => setHoveredProductId(null)}
                >
                  <div
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                      product.stock > 0
                        ? "border-border hover:bg-primary/10 hover:border-primary"
                        : "border-border/50 opacity-50 cursor-not-allowed"
                    }`}
                    onClick={() => product.stock > 0 && addProduct(product)}
                  >
                    <div className="flex items-center space-x-3">
                      {/* Thumbnail de imagen */}
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        {product.image ? (
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="h-6 w-6 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{product.name}</div>
                        <div className="text-sm text-muted-foreground">{product.category}</div>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="font-medium text-foreground">${product.price.toFixed(2)}</div>
                      <Badge
                        variant={product.stock > 10 ? "default" : product.stock > 0 ? "secondary" : "destructive"}
                        className="text-xs"
                      >
                        Stock: {product.stock}
                      </Badge>
                    </div>
                  </div>

                  {hoveredProductId === product.id + 1000 && product.image && (
                    <div className="absolute left-full top-0 ml-4 z-50 animate-in fade-in-0 zoom-in-95 duration-200">
                      <div className="bg-card border border-border rounded-xl shadow-2xl p-3 w-64">
                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-border">
                          <ImageIcon className="h-4 w-4 text-primary" />
                          <span className="text-xs font-medium text-muted-foreground">Vista previa</span>
                        </div>
                        <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-contain"
                          />
                        </div>
                        <div className="mt-3 space-y-1">
                          <p className="font-semibold text-foreground text-sm">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.category}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                            <Badge variant={product.stock > 10 ? "default" : "secondary"} className="text-xs">
                              {product.stock} unidades
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="absolute left-0 top-6 -ml-2 w-0 h-0 border-t-8 border-b-8 border-r-8 border-transparent border-r-border" />
                    </div>
                  )}
                </div>
              ))}

              {filteredProducts.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No se encontraron productos que coincidan con la búsqueda.
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ------------------------------------------------------------------ */}
      {/* MODAL: FACTURA GENERADA */}
      {/* ------------------------------------------------------------------ */}
      {generatedInvoice && (
        <Dialog open={showInvoiceModal} onOpenChange={setShowInvoiceModal}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-primary">
                <CheckCircle2 className="h-5 w-5" />
                Factura Generada Exitosamente
              </DialogTitle>
            </DialogHeader>

            {/* Vista previa de la factura */}
            <div ref={invoiceRef} className="bg-background rounded-lg p-6 border border-border">
              {/* Encabezado de la factura */}
              <div className="text-center border-b border-border pb-4 mb-4">
                <h2 className="text-2xl font-bold text-primary">LUCKFEER</h2>
                <p className="text-sm text-muted-foreground">Ferretería y Materiales de Construcción</p>
                <p className="text-xs text-muted-foreground">NIT: 123456789-0 | Tel: (555) 123-4567</p>
              </div>

              {/* Información de la factura */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-muted/50 p-3 rounded-lg">
                  <h4 className="text-xs font-semibold text-muted-foreground mb-2">CLIENTE</h4>
                  <p className="text-sm font-medium text-foreground">{generatedInvoice.customer.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {generatedInvoice.customer.documentType.toUpperCase()}: {generatedInvoice.customer.documentNumber}
                  </p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <h4 className="text-xs font-semibold text-muted-foreground mb-2">FACTURA</h4>
                  <p className="text-sm font-medium text-foreground">{generatedInvoice.number}</p>
                  <p className="text-xs text-muted-foreground">{generatedInvoice.date}</p>
                </div>
              </div>

              {/* Detalle de productos */}
              <div className="border border-border rounded-lg overflow-hidden mb-4">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="text-xs">Producto</TableHead>
                      <TableHead className="text-xs text-right">P.U.</TableHead>
                      <TableHead className="text-xs text-center">Cant.</TableHead>
                      <TableHead className="text-xs text-right">Subtotal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {generatedInvoice.items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="text-sm text-foreground">{item.name}</TableCell>
                        <TableCell className="text-sm text-right text-foreground">${item.price.toFixed(2)}</TableCell>
                        <TableCell className="text-sm text-center text-foreground">{item.quantity}</TableCell>
                        <TableCell className="text-sm text-right text-foreground">
                          ${item.subtotal.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Totales */}
              <div className="space-y-2 text-right">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="text-foreground">${generatedInvoice.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">IVA (12%):</span>
                  <span className="text-foreground">${generatedInvoice.tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-foreground">TOTAL:</span>
                  <span className="text-primary">${generatedInvoice.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Pie de factura */}
              <div className="text-center mt-4 pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">¡Gracias por su compra!</p>
                <p className="text-xs text-muted-foreground">LuckFeer - Su ferretería de confianza</p>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <Button variant="outline" onClick={downloadPDF} className="flex items-center gap-2 bg-transparent">
                <FileText className="h-4 w-4" />
                PDF
              </Button>
              <Button variant="outline" onClick={downloadExcel} className="flex items-center gap-2 bg-transparent">
                <FileSpreadsheet className="h-4 w-4" />
                Excel
              </Button>
              <Button variant="outline" onClick={printInvoice} className="flex items-center gap-2 bg-transparent">
                <Printer className="h-4 w-4" />
                Imprimir
              </Button>
            </div>

            {/* Botón nueva factura */}
            <Button onClick={resetForm} className="w-full mt-2 bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Nueva Factura
            </Button>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
