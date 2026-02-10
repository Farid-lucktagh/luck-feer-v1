"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Edit, Trash2, FolderOpen } from "lucide-react"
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
import { EditCategoryDialog } from "@/components/edit-category-dialog"

interface Category {
  id: number
  name: string
  description: string
  productsCount: number
  color: string
  status: "active" | "inactive"
}

const mockCategories: Category[] = [
  {
    id: 1,
    name: "Herramientas Manuales",
    description: "Martillos, destornilladores, llaves",
    productsCount: 45,
    color: "#ff6b35",
    status: "active",
  },
  {
    id: 2,
    name: "Herramientas Eléctricas",
    description: "Taladros, sierras, lijadoras",
    productsCount: 32,
    color: "#4ecdc4",
    status: "active",
  },
  {
    id: 3,
    name: "Materiales de Construcción",
    description: "Cemento, arena, ladrillos",
    productsCount: 28,
    color: "#95e1d3",
    status: "active",
  },
  {
    id: 4,
    name: "Fontanería",
    description: "Tuberías, grifos, accesorios",
    productsCount: 38,
    color: "#f38181",
    status: "active",
  },
  {
    id: 5,
    name: "Electricidad",
    description: "Cables, enchufes, interruptores",
    productsCount: 52,
    color: "#aa96da",
    status: "active",
  },
  {
    id: 6,
    name: "Pinturas",
    description: "Pinturas, brochas, rodillos",
    productsCount: 41,
    color: "#fcbad3",
    status: "active",
  },
  {
    id: 7,
    name: "Ferretería",
    description: "Tornillos, clavos, tuercas",
    productsCount: 67,
    color: "#a8d8ea",
    status: "active",
  },
  {
    id: 8,
    name: "Jardinería",
    description: "Herramientas de jardín, semillas",
    productsCount: 15,
    color: "#90ee90",
    status: "inactive",
  },
]

export function CategoriesTable() {
  const [categories, setCategories] = useState<Category[]>(mockCategories)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)

  const getStatusBadge = (status: string) => {
    if (status === "active") {
      return (
        <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
          Activo
        </Badge>
      )
    }
    return (
      <Badge variant="secondary" className="bg-muted">
        Inactivo
      </Badge>
    )
  }

  const handleDeleteCategory = (id: number) => {
    setCategories(categories.filter((category) => category.id !== id))
  }

  return (
    <Card className="bg-card border-border/50">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-foreground font-semibold">Color</TableHead>
                <TableHead className="text-foreground font-semibold">Nombre</TableHead>
                <TableHead className="text-foreground font-semibold">Descripción</TableHead>
                <TableHead className="text-foreground font-semibold">Productos</TableHead>
                <TableHead className="text-foreground font-semibold">Estado</TableHead>
                <TableHead className="text-foreground font-semibold">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id} className="border-border hover:bg-muted/50">
                  <TableCell>
                    <div className="h-8 w-8 rounded-md shadow-sm" style={{ backgroundColor: category.color }} />
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center space-x-2">
                      <div className="p-1 bg-muted rounded">
                        <FolderOpen className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <span>{category.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{category.description}</TableCell>
                  <TableCell className="text-foreground font-medium">{category.productsCount}</TableCell>
                  <TableCell>{getStatusBadge(category.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingCategory(category)}
                        className="h-8 w-8"
                      >
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Editar categoría</span>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Eliminar categoría</span>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>¿Eliminar categoría?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Esta acción no se puede deshacer. La categoría "{category.name}" será eliminada
                              permanentemente del sistema.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteCategory(category.id)}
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

      {editingCategory && (
        <EditCategoryDialog
          category={editingCategory}
          open={!!editingCategory}
          onOpenChange={(open) => !open && setEditingCategory(null)}
          onSave={(updatedCategory) => {
            setCategories(categories.map((c) => (c.id === updatedCategory.id ? updatedCategory : c)))
            setEditingCategory(null)
          }}
        />
      )}
    </Card>
  )
}
