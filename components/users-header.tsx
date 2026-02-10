"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Shield } from "lucide-react"
import { AddUserDialog } from "@/components/add-user-dialog"
import { Badge } from "@/components/ui/badge"

export function UsersHeader() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddDialog, setShowAddDialog] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center space-x-2">
            <Shield className="h-8 w-8 text-primary" />
            <span>Gestión de Usuarios</span>
          </h1>
          <p className="text-muted-foreground">Administra los usuarios del sistema y sus permisos (Solo Admin)</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Agregar Usuario
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <Badge variant="secondary" className="text-xs">
          Acceso restringido a administradores
        </Badge>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar usuarios por nombre o usuario..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <AddUserDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
    </div>
  )
}
