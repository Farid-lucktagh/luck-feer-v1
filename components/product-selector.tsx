"use client"

/**
 * ============================================================================
 * SELECTOR DE PRODUCTOS CON PREVIEW DE IMAGEN - LuckFeer
 * ============================================================================
 * Componente modal que permite buscar y seleccionar productos para agregarlos
 * a una venta. Incluye preview de imagen al hacer hover sobre un producto.
 * ============================================================================
 */

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Package, ImageIcon } from "lucide-react"

// ----------------------------------------------------------------------------
// INTERFACES - Definición de tipos
// ----------------------------------------------------------------------------

/**
 * Representa un producto disponible para la venta
 */
interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  image?: string // Agregado campo de imagen
}

// ----------------------------------------------------------------------------
// DATOS MOCK - Productos con imágenes
// ----------------------------------------------------------------------------

/**
 * Productos de prueba con imagenes
 * Las imagenes estan en /public/images/productos/
 */
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Martillo de Garra 16oz",
    category: "Herramientas",
    price: 25.99,
    stock: 45,
    image: "/images/productos/martillo-16oz.jpg",
  },
  {
    id: 2,
    name: 'Tornillos Autorroscantes 1/4"',
    category: "Ferretería",
    price: 0.15,
    stock: 5,
    image: "/images/productos/tornillos-autorroscantes.jpg",
  },
  {
    id: 3,
    name: "Pintura Látex Blanca 1L",
    category: "Pinturas",
    price: 18.5,
    stock: 28,
    image: "/images/productos/pintura-latex-blanca.jpg",
  },
  {
    id: 4,
    name: "Cable Eléctrico 12AWG",
    category: "Eléctricos",
    price: 2.75,
    stock: 12,
    image: "/images/productos/cable-electrico-12awg.jpg",
  },
  {
    id: 5,
    name: 'Llave Inglesa 10"',
    category: "Herramientas",
    price: 32.0,
    stock: 15,
    image: "/images/productos/llave-ajustable-10.jpg",
  },
  {
    id: 6,
    name: 'Tubo PVC 1/2"',
    category: "Plomería",
    price: 4.25,
    stock: 67,
    image: "/images/productos/tubo-pvc-blanco.jpg",
  },
]

// ----------------------------------------------------------------------------
// PROPS DEL COMPONENTE
// ----------------------------------------------------------------------------

interface ProductSelectorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectProduct: (product: { id: number; name: string; price: number; image?: string }) => void
}

// ----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------------

export function ProductSelector({ open, onOpenChange, onSelectProduct }: ProductSelectorProps) {
  // Estado para el término de búsqueda
  const [searchTerm, setSearchTerm] = useState("")

  const [hoveredProductId, setHoveredProductId] = useState<number | null>(null)

  // Filtrar productos según búsqueda
  const filteredProducts = mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  /**
   * Maneja la selección de un producto
   * Solo permite seleccionar si hay stock disponible
   */
  const handleSelectProduct = (product: Product) => {
    if (product.stock > 0) {
      onSelectProduct({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      })
      setHoveredProductId(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Seleccionar Producto</DialogTitle>
          <DialogDescription>
            Busca y selecciona un producto para agregar a la venta. Pasa el cursor sobre un producto para ver su imagen.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Campo de búsqueda */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Lista de productos con preview de imagen */}
          <div className="max-h-96 overflow-y-auto space-y-2">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="relative"
                onMouseEnter={() => setHoveredProductId(product.id)}
                onMouseLeave={() => setHoveredProductId(null)}
              >
                {/* Tarjeta del producto */}
                <div
                  className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                    product.stock > 0
                      ? "border-border hover:bg-primary/10 hover:border-primary"
                      : "border-border/50 opacity-50 cursor-not-allowed"
                  }`}
                  onClick={() => handleSelectProduct(product)}
                >
                  <div className="flex items-center space-x-3">
                    {/* Thumbnail de la imagen o icono */}
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                      {product.image ? (
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <Package className="h-6 w-6 text-muted-foreground" />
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

                {hoveredProductId === product.id && product.image && (
                  <div className="absolute left-full top-0 ml-4 z-50 animate-in fade-in-0 zoom-in-95 duration-200">
                    <div className="bg-card border border-border rounded-xl shadow-2xl p-3 w-64">
                      {/* Header del preview */}
                      <div className="flex items-center gap-2 mb-2 pb-2 border-b border-border">
                        <ImageIcon className="h-4 w-4 text-primary" />
                        <span className="text-xs font-medium text-muted-foreground">Vista previa</span>
                      </div>

                      {/* Imagen grande del producto */}
                      <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-contain"
                        />
                      </div>

                      {/* Información del producto */}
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

                    {/* Flecha del tooltip */}
                    <div className="absolute left-0 top-6 -ml-2 w-0 h-0 border-t-8 border-b-8 border-r-8 border-transparent border-r-border" />
                  </div>
                )}
              </div>
            ))}

            {/* Mensaje cuando no hay resultados */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No se encontraron productos que coincidan con la búsqueda.
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
