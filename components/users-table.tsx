"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Edit, Trash2, User, Shield, Calendar } from "lucide-react"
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
import { EditUserDialog } from "@/components/edit-user-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock data for users
const mockUsers = [
  {
    id: 1,
    name: "Administrador Principal",
    username: "admin",
    email: "admin@luckfeer.com",
    role: "Admin",
    status: "active",
    lastLogin: "2024-01-15 14:30",
    createdAt: "2024-01-01",
  },
  {
    id: 2,
    name: "Carlos Vendedor",
    username: "carlos.v",
    email: "carlos@luckfeer.com",
    role: "Empleado",
    status: "active",
    lastLogin: "2024-01-15 13:45",
    createdAt: "2024-01-05",
  },
  {
    id: 3,
    name: "María Cajera",
    username: "maria.c",
    email: "maria@luckfeer.com",
    role: "Empleado",
    status: "active",
    lastLogin: "2024-01-15 12:20",
    createdAt: "2024-01-10",
  },
  {
    id: 4,
    name: "Roberto Supervisor",
    username: "roberto.s",
    email: "roberto@luckfeer.com",
    role: "Admin",
    status: "active",
    lastLogin: "2024-01-14 16:15",
    createdAt: "2024-01-03",
  },
  {
    id: 5,
    name: "Ana Temporal",
    username: "ana.t",
    email: "ana@luckfeer.com",
    role: "Empleado",
    status: "inactive",
    lastLogin: "2024-01-10 09:30",
    createdAt: "2023-12-15",
  },
]

export function UsersTable() {
  const [users, setUsers] = useState(mockUsers)
  const [editingUser, setEditingUser] = useState<(typeof mockUsers)[0] | null>(null)

  const getRoleBadge = (role: string) => {
    if (role === "Admin") {
      return <Badge className="bg-primary text-primary-foreground">Administrador</Badge>
    }
    return <Badge variant="secondary">Empleado</Badge>
  }

  const getStatusBadge = (status: string) => {
    if (status === "active") {
      return (
        <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
          Activo
        </Badge>
      )
    }
    return <Badge variant="secondary">Inactivo</Badge>
  }

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter((user) => user.id !== id))
  }

  const handleRoleChange = (userId: number, newRole: string) => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, role: newRole } : user)))
  }

  const handleStatusChange = (userId: number, newStatus: string) => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, status: newStatus } : user)))
  }

  return (
    <Card className="bg-card border-border/50">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-foreground font-semibold">Usuario</TableHead>
                <TableHead className="text-foreground font-semibold">Nombre de Usuario</TableHead>
                <TableHead className="text-foreground font-semibold">Rol</TableHead>
                <TableHead className="text-foreground font-semibold">Estado</TableHead>
                <TableHead className="text-foreground font-semibold">Último Acceso</TableHead>
                <TableHead className="text-foreground font-semibold">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} className="border-border hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-muted rounded-full">
                        {user.role === "Admin" ? (
                          <Shield className="h-4 w-4 text-primary" />
                        ) : (
                          <User className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.username}</TableCell>
                  <TableCell>
                    <Select
                      value={user.role}
                      onValueChange={(value) => handleRoleChange(user.id, value)}
                      disabled={user.id === 1} // Prevent changing main admin role
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Admin">Admin</SelectItem>
                        <SelectItem value="Empleado">Empleado</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={user.status}
                      onValueChange={(value) => handleStatusChange(user.id, value)}
                      disabled={user.id === 1} // Prevent deactivating main admin
                    >
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Activo</SelectItem>
                        <SelectItem value="inactive">Inactivo</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{user.lastLogin}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="icon" onClick={() => setEditingUser(user)} className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Editar usuario</span>
                      </Button>
                      {user.id !== 1 && ( // Prevent deleting main admin
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Eliminar usuario</span>
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>¿Eliminar usuario?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Esta acción no se puede deshacer. El usuario "{user.name}" será eliminado
                                permanentemente del sistema y perderá acceso a todas las funcionalidades.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteUser(user.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Eliminar Usuario
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      {editingUser && (
        <EditUserDialog
          user={editingUser}
          open={!!editingUser}
          onOpenChange={(open) => !open && setEditingUser(null)}
          onSave={(updatedUser) => {
            setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)))
            setEditingUser(null)
          }}
        />
      )}
    </Card>
  )
}
