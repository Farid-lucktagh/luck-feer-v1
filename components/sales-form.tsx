"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2, Plus, ShoppingCart } from "lucide-react"
import { ProductSelector } from "@/components/product-selector"

interface SaleItem {
  id: number
  name: string
  price: number
  quantity: number
  subtotal: number
}

interface Customer {
  id: number
  name: string
  document: string
}

// Mock data
const mockCustomers: Customer[] = [
  { id: 1, name: "Juan Carlos Pérez", document: "12345678-9" },
  { id: 2, name: "María Elena García", document: "98765432-1" },
  { id: 3, name: "Carlos Alberto López", document: "11223344-5" },
  { id: 4, name: "Ana Sofía Rodríguez", document: "55667788-9" },
]

export function SalesForm() {
  const [selectedCustomer, setSelectedCustomer] = useState<string>("")
  const [saleItems, setSaleItems] = useState<SaleItem[]>([])
  const [showProductSelector, setShowProductSelector] = useState(false)

  const addProduct = (product: { id: number; name: string; price: number }) => {
    const existingItem = saleItems.find((item) => item.id === product.id)

    if (existingItem) {
      setSaleItems(
        saleItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
            : item,
        ),
      )
    } else {
      setSaleItems([
        ...saleItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          subtotal: product.price,
        },
      ])
    }
    setShowProductSelector(false)
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }

    setSaleItems(
      saleItems.map((item) => (item.id === id ? { ...item, quantity, subtotal: quantity * item.price } : item)),
    )
  }

  const removeItem = (id: number) => {
    setSaleItems(saleItems.filter((item) => item.id !== id))
  }

  const subtotal = saleItems.reduce((sum, item) => sum + item.subtotal, 0)
  const tax = subtotal * 0.19 // 19% IVA
  const total = subtotal + tax

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCustomer || saleItems.length === 0) {
      alert("Por favor selecciona un cliente y agrega productos")
      return
    }

    // Here you would typically save the sale to your backend
    console.log("Registering sale:", {
      customer: selectedCustomer,
      items: saleItems,
      subtotal,
      tax,
      total,
    })

    // Reset form
    setSelectedCustomer("")
    setSaleItems([])
    alert("Venta registrada exitosamente")
  }

  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center space-x-2">
          <ShoppingCart className="h-5 w-5" />
          <span>Nueva Venta</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Selection */}
          <div className="space-y-2">
            <Label htmlFor="customer">Cliente</Label>
            <Select value={selectedCustomer} onValueChange={setSelectedCustomer} required>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un cliente" />
              </SelectTrigger>
              <SelectContent>
                {mockCustomers.map((customer) => (
                  <SelectItem key={customer.id} value={customer.id.toString()}>
                    {customer.name} - {customer.document}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Products Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Productos</Label>
              <Button type="button" variant="outline" size="sm" onClick={() => setShowProductSelector(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Agregar Producto
              </Button>
            </div>

            {saleItems.length > 0 ? (
              <div className="border border-border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="text-foreground">Producto</TableHead>
                      <TableHead className="text-foreground">Precio</TableHead>
                      <TableHead className="text-foreground">Cantidad</TableHead>
                      <TableHead className="text-foreground">Subtotal</TableHead>
                      <TableHead className="text-foreground">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {saleItems.map((item) => (
                      <TableRow key={item.id} className="border-border">
                        <TableCell className="font-medium text-foreground">{item.name}</TableCell>
                        <TableCell className="text-muted-foreground">${item.price.toFixed(2)}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, Number.parseInt(e.target.value) || 0)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell className="font-medium text-foreground">${item.subtotal.toFixed(2)}</TableCell>
                        <TableCell>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(item.id)}
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No hay productos agregados. Haz clic en "Agregar Producto" para comenzar.
              </div>
            )}
          </div>

          {/* Totals */}
          {saleItems.length > 0 && (
            <div className="space-y-2 pt-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="text-foreground">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">IVA (19%):</span>
                <span className="text-foreground">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border">
                <span className="text-foreground">Total:</span>
                <span className="text-foreground">${total.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90"
            disabled={!selectedCustomer || saleItems.length === 0}
          >
            Registrar Venta
          </Button>
        </form>

        <ProductSelector
          open={showProductSelector}
          onOpenChange={setShowProductSelector}
          onSelectProduct={addProduct}
        />
      </CardContent>
    </Card>
  )
}
