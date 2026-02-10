"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Edit, Trash2, User, Phone, Mail } from "lucide-react"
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
import { EditCustomerDialog } from "@/components/edit-customer-dialog"

// Mock data for customers
const mockCustomers = [
  {
    id: 1,
    name: "Juan Carlos Pérez",
    document: "12345678-9",
    phone: "+56 9 8765 4321",
    email: "juan.perez@email.com",
    address: "Av. Principal 123, Santiago",
    registrationDate: "2024-01-15",
    totalPurchases: 15,
    totalSpent: 1250.75,
    status: "active",
  },
  {
    id: 2,
    name: "María Elena García",
    document: "98765432-1",
    phone: "+56 9 1234 5678",
    email: "maria.garcia@email.com",
    address: "Calle Secundaria 456, Valparaíso",
    registrationDate: "2024-02-20",
    totalPurchases: 8,
    totalSpent: 680.5,
    status: "active",
  },
  {
    id: 3,
    name: "Carlos Alberto López",
    document: "11223344-5",
    phone: "+56 9 5555 6666",
    email: "carlos.lopez@email.com",
    address: "Pasaje Los Robles 789, Concepción",
    registrationDate: "2024-03-10",
    totalPurchases: 3,
    totalSpent: 125.25,
    status: "active",
  },
  {
    id: 4,
    name: "Ana Sofía Rodríguez",
    document: "55667788-9",
    phone: "+56 9 7777 8888",
    email: "ana.rodriguez@email.com",
    address: "Av. Los Pinos 321, La Serena",
    registrationDate: "2024-01-05",
    totalPurchases: 22,
    totalSpent: 2150.0,
    status: "vip",
  },
  {
    id: 5,
    name: "Roberto Silva Muñoz",
    document: "33445566-7",
    phone: "+56 9 9999 0000",
    email: "roberto.silva@email.com",
    address: "Calle Nueva 654, Temuco",
    registrationDate: "2023-12-01",
    totalPurchases: 1,
    totalSpent: 45.0,
    status: "inactive",
  },
]

export function CustomersTable() {
  const [customers, setCustomers] = useState(mockCustomers)
  const [editingCustomer, setEditingCustomer] = useState<(typeof mockCustomers)[0] | null>(null)

  const getStatusBadge = (status: string, totalPurchases: number) => {
    if (status === "vip" || totalPurchases >= 20) {
      return <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">VIP</Badge>
    }
    if (status === "inactive" || totalPurchases === 0) {
      return <Badge variant="secondary">Inactivo</Badge>
    }
    return (
      <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
        Activo
      </Badge>
    )
  }

  const handleDeleteCustomer = (id: number) => {
    setCustomers(customers.filter((customer) => customer.id !== id))
  }

  return (
    <Card className="bg-card border-border/50">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-foreground font-semibold">Cliente</TableHead>
                <TableHead className="text-foreground font-semibold">Documento</TableHead>
                <TableHead className="text-foreground font-semibold">Contacto</TableHead>
                <TableHead className="text-foreground font-semibold">Compras</TableHead>
                <TableHead className="text-foreground font-semibold">Total Gastado</TableHead>
                <TableHead className="text-foreground font-semibold">Estado</TableHead>
                <TableHead className="text-foreground font-semibold">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id} className="border-border hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-muted rounded-full">
                        <User className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium">{customer.name}</div>
                        <div className="text-sm text-muted-foreground">{customer.address}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{customer.document}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{customer.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{customer.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-foreground">{customer.totalPurchases}</TableCell>
                  <TableCell className="text-foreground font-medium">${customer.totalSpent.toFixed(2)}</TableCell>
                  <TableCell>{getStatusBadge(customer.status, customer.totalPurchases)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingCustomer(customer)}
                        className="h-8 w-8"
                      >
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Editar cliente</span>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Eliminar cliente</span>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>¿Eliminar cliente?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Esta acción no se puede deshacer. El cliente "{customer.name}" será eliminado
                              permanentemente del sistema.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteCustomer(customer.id)}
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

      {editingCustomer && (
        <EditCustomerDialog
          customer={editingCustomer}
          open={!!editingCustomer}
          onOpenChange={(open) => !open && setEditingCustomer(null)}
          onSave={(updatedCustomer) => {
            setCustomers(customers.map((c) => (c.id === updatedCustomer.id ? updatedCustomer : c)))
            setEditingCustomer(null)
          }}
        />
      )}
    </Card>
  )
}
