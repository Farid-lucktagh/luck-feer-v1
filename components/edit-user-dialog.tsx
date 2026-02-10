"use client"

// ============================================================================
// COMPONENTE: EditUserDialog
// DESCRIPCIÓN: Diálogo modal para editar usuarios existentes del sistema
// FUNCIONALIDAD: Formulario con validaciones para modificar datos de usuarios
// AUTOR: Sistema LuckFeer
// ============================================================================

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, CheckCircle2 } from "lucide-react"

// ============================================================================
// INTERFACES Y TIPOS
// ============================================================================

/**
 * Interface que define la estructura de un usuario
 * Contiene todos los datos necesarios para mostrar y editar
 */
interface User {
  id: number
  name: string
  username: string
  email: string
  role: string
  status: string
  lastLogin: string
  createdAt: string
}

/**
 * Props del componente EditUserDialog
 * @property user - Usuario a editar
 * @property open - Estado de visibilidad del diálogo
 * @property onOpenChange - Función para cambiar visibilidad
 * @property onSave - Callback al guardar cambios
 */
interface EditUserDialogProps {
  user: User
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (user: User) => void
}

/**
 * Interface para errores de validación
 */
interface ValidationErrors {
  name?: string
  username?: string
  email?: string
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export function EditUserDialog({ user, open, onOpenChange, onSave }: EditUserDialogProps) {
  // ==========================================================================
  // ESTADOS DEL COMPONENTE
  // ==========================================================================

  /**
   * Estado para los datos del formulario
   * Se inicializa con los datos del usuario a editar
   */
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    role: "",
  })

  /**
   * Estado para errores de validación
   */
  const [errors, setErrors] = useState<ValidationErrors>({})

  /**
   * Estado para campos tocados
   */
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  // ==========================================================================
  // EFECTOS
  // ==========================================================================

  /**
   * Efecto para cargar los datos del usuario cuando se abre el diálogo
   * Se ejecuta cada vez que cambia el usuario o se abre el diálogo
   */
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
      })
      // Resetear estados al cargar nuevo usuario
      setErrors({})
      setTouched({})
    }
  }, [user])

  // ==========================================================================
  // FUNCIONES DE VALIDACIÓN
  // ==========================================================================

  /**
   * Valida el nombre completo
   * @param name - Nombre a validar
   * @returns Mensaje de error o undefined
   */
  const validateName = (name: string): string | undefined => {
    if (name.length < 3) {
      return "El nombre debe tener al menos 3 caracteres"
    }
    if (name.length > 50) {
      return "El nombre no puede exceder 50 caracteres"
    }
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name)) {
      return "El nombre solo puede contener letras y espacios"
    }
    return undefined
  }

  /**
   * Valida el nombre de usuario
   * @param username - Username a validar
   * @returns Mensaje de error o undefined
   */
  const validateUsername = (username: string): string | undefined => {
    if (username.length < 4) {
      return "El usuario debe tener al menos 4 caracteres"
    }
    if (username.length > 20) {
      return "El usuario no puede exceder 20 caracteres"
    }
    if (!/^[a-zA-Z]/.test(username)) {
      return "El usuario debe comenzar con una letra"
    }
    if (!/^[a-zA-Z][a-zA-Z0-9._]+$/.test(username)) {
      return "Solo letras, números, puntos y guiones bajos"
    }
    return undefined
  }

  /**
   * Valida el formato del email
   * @param email - Email a validar
   * @returns Mensaje de error o undefined
   */
  const validateEmail = (email: string): string | undefined => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return "Ingresa un email válido"
    }
    return undefined
  }

  // ==========================================================================
  // MANEJADORES DE EVENTOS
  // ==========================================================================

  /**
   * Maneja cambios en los campos del formulario
   * @param field - Campo que cambió
   * @param value - Nuevo valor
   */
  const handleFieldChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })

    // Validar en tiempo real si el campo fue tocado
    if (touched[field]) {
      let error: string | undefined
      switch (field) {
        case "name":
          error = validateName(value)
          break
        case "username":
          error = validateUsername(value)
          break
        case "email":
          error = validateEmail(value)
          break
      }
      setErrors((prev) => ({ ...prev, [field]: error }))
    }
  }

  /**
   * Maneja cuando un campo pierde el foco
   * @param field - Campo que perdió foco
   */
  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))

    let error: string | undefined
    switch (field) {
      case "name":
        error = validateName(formData.name)
        break
      case "username":
        error = validateUsername(formData.username)
        break
      case "email":
        error = validateEmail(formData.email)
        break
    }
    setErrors((prev) => ({ ...prev, [field]: error }))
  }

  /**
   * Verifica si el formulario es válido
   * @returns true si es válido
   */
  const isFormValid = (): boolean => {
    return (
      formData.name.length > 0 &&
      formData.username.length > 0 &&
      formData.email.length > 0 &&
      formData.role.length > 0 &&
      !validateName(formData.name) &&
      !validateUsername(formData.username) &&
      !validateEmail(formData.email)
    )
  }

  /**
   * Maneja el envío del formulario
   * @param e - Evento del formulario
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validar todos los campos
    const newErrors: ValidationErrors = {
      name: validateName(formData.name),
      username: validateUsername(formData.username),
      email: validateEmail(formData.email),
    }

    setErrors(newErrors)
    setTouched({ name: true, username: true, email: true })

    // Verificar errores
    if (Object.values(newErrors).some((error) => error !== undefined)) {
      return
    }

    // Crear usuario actualizado y guardar
    const updatedUser = {
      ...user,
      name: formData.name,
      username: formData.username,
      email: formData.email,
      role: formData.role,
    }
    onSave(updatedUser)
  }

  // ==========================================================================
  // RENDERIZADO
  // ==========================================================================

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        {/* Encabezado */}
        <DialogHeader>
          <DialogTitle>Editar Usuario</DialogTitle>
          <DialogDescription>
            Modifica la información del usuario del sistema. Los campos marcados con * son obligatorios.
          </DialogDescription>
        </DialogHeader>

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* Campo: Nombre */}
            <div className="grid gap-2">
              <Label htmlFor="edit-name" className="flex items-center gap-1">
                Nombre Completo <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  className={errors.name && touched.name ? "border-red-500 pr-10" : ""}
                />
                {touched.name && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {errors.name ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                )}
              </div>
              {errors.name && touched.name && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Campo: Username */}
            <div className="grid gap-2">
              <Label htmlFor="edit-username" className="flex items-center gap-1">
                Nombre de Usuario <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="edit-username"
                  value={formData.username}
                  onChange={(e) => handleFieldChange("username", e.target.value.toLowerCase())}
                  onBlur={() => handleBlur("username")}
                  className={errors.username && touched.username ? "border-red-500 pr-10" : ""}
                />
                {touched.username && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {errors.username ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                )}
              </div>
              {errors.username && touched.username && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.username}
                </p>
              )}
            </div>

            {/* Campo: Email */}
            <div className="grid gap-2">
              <Label htmlFor="edit-email" className="flex items-center gap-1">
                Email <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="edit-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  className={errors.email && touched.email ? "border-red-500 pr-10" : ""}
                />
                {touched.email && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {errors.email ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                )}
              </div>
              {errors.email && touched.email && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Campo: Rol */}
            <div className="grid gap-2">
              <Label htmlFor="edit-role" className="flex items-center gap-1">
                Rol <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.role}
                onValueChange={(value) => setFormData({ ...formData, role: value })}
                disabled={user.id === 1} // No permitir cambiar rol del admin principal
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Administrador</SelectItem>
                  <SelectItem value="Vendedor">Vendedor</SelectItem>
                  <SelectItem value="Cajero">Cajero</SelectItem>
                </SelectContent>
              </Select>
              {user.id === 1 && (
                <p className="text-sm text-muted-foreground">No se puede cambiar el rol del administrador principal</p>
              )}
            </div>
          </div>

          {/* Botones de acción */}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={!isFormValid()}>
              Guardar Cambios
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
