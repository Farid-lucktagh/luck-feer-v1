"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Edit, Trash2, Package } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { EditProductDialog } from "@/components/edit-product-dialog"

// Mock data for products
const mockProducts = [
  {
    id: 1,
    name: "Martillo de Garra 16oz",
    category: "Herramientas",
    price: 25.99,
    stock: 45,
    supplier: "Herramientas SA",
    status: "active",
  },
  {
    id: 2,
    name: 'Tornillos Autorroscantes 1/4"',
    category: "Ferretería",
    price: 0.15,
    stock: 5,
    supplier: "Ferretería Central",
    status: "low_stock",
  },
  {
    id: 3,
    name: "Pintura Látex Blanca 1L",
    category: "Pinturas",
    price: 18.5,
    stock: 28,
    supplier: "Pinturas del Norte",
    status: "active",
  },
  {
    id: 4,
    name: "Cable Eléctrico 12AWG",
    category: "Eléctricos",
    price: 2.75,
    stock: 12,
    supplier: "Eléctricos Modernos",
    status: "low_stock",
  },
  {
    id: 5,
    name: 'Llave Inglesa 10"',
    category: "Herramientas",
    price: 32.0,
    supplier: "Herramientas SA",
    stock: 0,
    status: "out_of_stock",
  },
  {
    id: 6,
    name: 'Tubo PVC 1/2"',
    category: "Plomería",
    price: 4.25,
    stock: 67,
    supplier: "Plomería Total",
    status: "active",
  },
]

export function ProductsTable() {
  const [products, setProducts] = useState(mockProducts)
  const [editingProduct, setEditingProduct] = useState<(typeof mockProducts)[0] | null>(null)

  const getStatusBadge = (status: string, stock: number) => {
    if (stock === 0) {
      return <Badge variant="destructive">Sin Stock</Badge>
    }
    if (stock <= 10) {
      return (
        <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
          Stock Bajo
        </Badge>
      )
    }
    return (
      <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
        Disponible
      </Badge>
    )
  }

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter((product) => product.id !== id))
  }

  return (
    <Card className="bg-card border-border/50">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-foreground font-semibold">Nombre</TableHead>
                <TableHead className="text-foreground font-semibold">Categoría</TableHead>
                <TableHead className="text-foreground font-semibold">Precio</TableHead>
                <TableHead className="text-foreground font-semibold">Stock</TableHead>
                <TableHead className="text-foreground font-semibold">Proveedor</TableHead>
                <TableHead className="text-foreground font-semibold">Estado</TableHead>
                <TableHead className="text-foreground font-semibold">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id} className="border-border hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center space-x-2">
                      <div className="p-1 bg-muted rounded">
                        <Package className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <span>{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{product.category}</TableCell>
                  <TableCell className="text-foreground font-medium">${product.price.toFixed(2)}</TableCell>
                  <TableCell className="text-foreground">{product.stock}</TableCell>
                  <TableCell className="text-muted-foreground">{product.supplier}</TableCell>
                  <TableCell>{getStatusBadge(product.status, product.stock)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingProduct(product)}
                        className="h-8 w-8"
                      >
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Editar producto</span>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Eliminar producto</span>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Esta acción no se puede deshacer. El producto "{product.name}" será eliminado
                              permanentemente del sistema.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteProduct(product.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Eliminar
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      {editingProduct && (
        <EditProductDialog
          product={editingProduct}
          open={!!editingProduct}
          onOpenChange={(open) => !open && setEditingProduct(null)}
          onSave={(updatedProduct) => {
            setProducts(products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)))
            setEditingProduct(null)
          }}
        />
      )}
    </Card>
  )
}
