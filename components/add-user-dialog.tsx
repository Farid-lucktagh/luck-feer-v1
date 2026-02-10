"use client"

// ============================================================================
// COMPONENTE: AddUserDialog
// DESCRIPCIÓN: Diálogo modal para agregar nuevos usuarios al sistema LuckFeer
// FUNCIONALIDAD: Formulario con validaciones completas para crear usuarios
// AUTOR: Sistema LuckFeer
// ============================================================================

import type React from "react"
import { useState } from "react"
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
import { AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react"

// ============================================================================
// INTERFACES Y TIPOS
// ============================================================================

/**
 * Props del componente AddUserDialog
 * @property open - Estado de visibilidad del diálogo
 * @property onOpenChange - Función para cambiar el estado de visibilidad
 */
interface AddUserDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Interface para los errores de validación del formulario
 * Cada campo puede tener un mensaje de error asociado
 */
interface ValidationErrors {
  name?: string
  username?: string
  email?: string
  password?: string
  confirmPassword?: string
  role?: string
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export function AddUserDialog({ open, onOpenChange }: AddUserDialogProps) {
  // ==========================================================================
  // ESTADOS DEL COMPONENTE
  // ==========================================================================

  /**
   * Estado para almacenar los datos del formulario
   * Contiene todos los campos necesarios para crear un usuario
   */
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  })

  /**
   * Estado para almacenar los errores de validación
   * Se actualiza en tiempo real mientras el usuario escribe
   */
  const [errors, setErrors] = useState<ValidationErrors>({})

  /**
   * Estado para controlar la visibilidad de la contraseña
   * Permite al usuario ver/ocultar lo que escribe
   */
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  /**
   * Estado para indicar si el formulario ha sido tocado
   * Usado para mostrar validaciones solo después de interactuar
   */
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  // ==========================================================================
  // FUNCIONES DE VALIDACIÓN
  // ==========================================================================

  /**
   * Valida el nombre completo del usuario
   * @param name - Nombre a validar
   * @returns Mensaje de error o undefined si es válido
   *
   * REGLAS:
   * - Mínimo 3 caracteres
   * - Máximo 50 caracteres
   * - Solo letras y espacios permitidos
   */
  const validateName = (name: string): string | undefined => {
    // Verificar longitud mínima
    if (name.length < 3) {
      return "El nombre debe tener al menos 3 caracteres"
    }
    // Verificar longitud máxima
    if (name.length > 50) {
      return "El nombre no puede exceder 50 caracteres"
    }
    // Verificar caracteres válidos (solo letras y espacios)
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name)) {
      return "El nombre solo puede contener letras y espacios"
    }
    return undefined
  }

  /**
   * Valida el nombre de usuario
   * @param username - Username a validar
   * @returns Mensaje de error o undefined si es válido
   *
   * REGLAS:
   * - Mínimo 4 caracteres
   * - Máximo 20 caracteres
   * - Solo letras, números, puntos y guiones bajos
   * - Debe comenzar con una letra
   */
  const validateUsername = (username: string): string | undefined => {
    // Verificar longitud mínima
    if (username.length < 4) {
      return "El usuario debe tener al menos 4 caracteres"
    }
    // Verificar longitud máxima
    if (username.length > 20) {
      return "El usuario no puede exceder 20 caracteres"
    }
    // Verificar que comience con letra
    if (!/^[a-zA-Z]/.test(username)) {
      return "El usuario debe comenzar con una letra"
    }
    // Verificar caracteres válidos
    if (!/^[a-zA-Z][a-zA-Z0-9._]+$/.test(username)) {
      return "Solo letras, números, puntos y guiones bajos"
    }
    return undefined
  }

  /**
   * Valida el formato del email
   * @param email - Email a validar
   * @returns Mensaje de error o undefined si es válido
   *
   * REGLAS:
   * - Formato de email válido (usuario@dominio.ext)
   * - Debe contener @ y dominio válido
   */
  const validateEmail = (email: string): string | undefined => {
    // Expresión regular para validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return "Ingresa un email válido (ej: usuario@dominio.com)"
    }
    return undefined
  }

  /**
   * Valida la fortaleza de la contraseña
   * @param password - Contraseña a validar
   * @returns Mensaje de error o undefined si es válido
   *
   * REGLAS:
   * - Mínimo 8 caracteres
   * - Al menos una letra mayúscula
   * - Al menos una letra minúscula
   * - Al menos un número
   * - Al menos un carácter especial (@$!%*?&)
   */
  const validatePassword = (password: string): string | undefined => {
    // Verificar longitud mínima
    if (password.length < 8) {
      return "La contraseña debe tener al menos 8 caracteres"
    }
    // Verificar mayúscula
    if (!/[A-Z]/.test(password)) {
      return "Debe contener al menos una letra mayúscula"
    }
    // Verificar minúscula
    if (!/[a-z]/.test(password)) {
      return "Debe contener al menos una letra minúscula"
    }
    // Verificar número
    if (!/[0-9]/.test(password)) {
      return "Debe contener al menos un número"
    }
    // Verificar carácter especial
    if (!/[@$!%*?&]/.test(password)) {
      return "Debe contener al menos un carácter especial (@$!%*?&)"
    }
    return undefined
  }

  /**
   * Valida que las contraseñas coincidan
   * @param confirmPassword - Confirmación de contraseña
   * @returns Mensaje de error o undefined si coinciden
   */
  const validateConfirmPassword = (confirmPassword: string): string | undefined => {
    if (confirmPassword !== formData.password) {
      return "Las contraseñas no coinciden"
    }
    return undefined
  }

  /**
   * Valida que se haya seleccionado un rol
   * @param role - Rol seleccionado
   * @returns Mensaje de error o undefined si es válido
   */
  const validateRole = (role: string): string | undefined => {
    if (!role) {
      return "Debes seleccionar un rol"
    }
    return undefined
  }

  // ==========================================================================
  // MANEJADORES DE EVENTOS
  // ==========================================================================

  /**
   * Maneja los cambios en los campos del formulario
   * Actualiza el estado y ejecuta validaciones en tiempo real
   * @param field - Nombre del campo que cambió
   * @param value - Nuevo valor del campo
   */
  const handleFieldChange = (field: string, value: string) => {
    // Actualizar el valor del campo en el estado
    setFormData({ ...formData, [field]: value })

    // Ejecutar validación correspondiente según el campo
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
      case "password":
        error = validatePassword(value)
        // Re-validar confirmación si ya tiene valor
        if (formData.confirmPassword) {
          const confirmError = value !== formData.confirmPassword ? "Las contraseñas no coinciden" : undefined
          setErrors((prev) => ({ ...prev, confirmPassword: confirmError }))
        }
        break
      case "confirmPassword":
        error = validateConfirmPassword(value)
        break
      case "role":
        error = validateRole(value)
        break
    }

    // Actualizar errores solo si el campo ha sido tocado
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: error }))
    }
  }

  /**
   * Maneja cuando un campo pierde el foco (blur)
   * Marca el campo como tocado y muestra errores si existen
   * @param field - Nombre del campo que perdió el foco
   */
  const handleBlur = (field: string) => {
    // Marcar campo como tocado
    setTouched((prev) => ({ ...prev, [field]: true }))

    // Ejecutar validación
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
      case "password":
        error = validatePassword(formData.password)
        break
      case "confirmPassword":
        error = validateConfirmPassword(formData.confirmPassword)
        break
      case "role":
        error = validateRole(formData.role)
        break
    }

    // Actualizar estado de errores
    setErrors((prev) => ({ ...prev, [field]: error }))
  }

  /**
   * Verifica si el formulario es válido para enviar
   * @returns true si todos los campos son válidos
   */
  const isFormValid = (): boolean => {
    // Verificar que todos los campos requeridos tengan valor
    const hasAllFields =
      formData.name &&
      formData.username &&
      formData.email &&
      formData.password &&
      formData.confirmPassword &&
      formData.role

    // Verificar que no haya errores
    const hasNoErrors =
      !validateName(formData.name) &&
      !validateUsername(formData.username) &&
      !validateEmail(formData.email) &&
      !validatePassword(formData.password) &&
      !validateConfirmPassword(formData.confirmPassword) &&
      !validateRole(formData.role)

    return Boolean(hasAllFields && hasNoErrors)
  }

  /**
   * Maneja el envío del formulario
   * Valida todos los campos antes de enviar
   * @param e - Evento del formulario
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Marcar todos los campos como tocados para mostrar errores
    setTouched({
      name: true,
      username: true,
      email: true,
      password: true,
      confirmPassword: true,
      role: true,
    })

    // Validar todos los campos
    const newErrors: ValidationErrors = {
      name: validateName(formData.name),
      username: validateUsername(formData.username),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.confirmPassword),
      role: validateRole(formData.role),
    }

    setErrors(newErrors)

    // Verificar si hay errores
    const hasErrors = Object.values(newErrors).some((error) => error !== undefined)
    if (hasErrors) {
      return // No enviar si hay errores
    }

    // TODO: Aquí se enviaría el usuario al backend
    console.log("Usuario válido, enviando:", formData)

    // Cerrar diálogo y resetear formulario
    onOpenChange(false)
    resetForm()
  }

  /**
   * Resetea el formulario a su estado inicial
   * Limpia todos los campos, errores y estados de touched
   */
  const resetForm = () => {
    setFormData({
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
    })
    setErrors({})
    setTouched({})
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  /**
   * Calcula la fortaleza de la contraseña para el indicador visual
   * @returns Porcentaje de fortaleza (0-100)
   */
  const getPasswordStrength = (): number => {
    let strength = 0
    const password = formData.password

    if (password.length >= 8) strength += 20
    if (/[A-Z]/.test(password)) strength += 20
    if (/[a-z]/.test(password)) strength += 20
    if (/[0-9]/.test(password)) strength += 20
    if (/[@$!%*?&]/.test(password)) strength += 20

    return strength
  }

  /**
   * Obtiene el color del indicador de fortaleza
   * @returns Clase de color de Tailwind
   */
  const getStrengthColor = (): string => {
    const strength = getPasswordStrength()
    if (strength <= 20) return "bg-red-500"
    if (strength <= 40) return "bg-orange-500"
    if (strength <= 60) return "bg-yellow-500"
    if (strength <= 80) return "bg-blue-500"
    return "bg-green-500"
  }

  /**
   * Obtiene el texto del indicador de fortaleza
   * @returns Texto descriptivo de la fortaleza
   */
  const getStrengthText = (): string => {
    const strength = getPasswordStrength()
    if (strength <= 20) return "Muy débil"
    if (strength <= 40) return "Débil"
    if (strength <= 60) return "Regular"
    if (strength <= 80) return "Fuerte"
    return "Muy fuerte"
  }

  // ==========================================================================
  // RENDERIZADO DEL COMPONENTE
  // ==========================================================================

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) resetForm() // Resetear al cerrar
        onOpenChange(isOpen)
      }}
    >
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        {/* Encabezado del diálogo */}
        <DialogHeader>
          <DialogTitle>Agregar Nuevo Usuario</DialogTitle>
          <DialogDescription>
            Crea un nuevo usuario del sistema con sus credenciales y permisos. Los campos marcados con * son
            obligatorios.
          </DialogDescription>
        </DialogHeader>

        {/* Formulario principal */}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* ============================================================ */}
            {/* CAMPO: Nombre Completo */}
            {/* ============================================================ */}
            <div className="grid gap-2">
              <Label htmlFor="name" className="flex items-center gap-1">
                Nombre Completo <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  placeholder="Ej: Juan Carlos Pérez"
                  className={errors.name && touched.name ? "border-red-500 pr-10" : ""}
                />
                {/* Indicador de estado del campo */}
                {touched.name && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {errors.name ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      formData.name && <CheckCircle2 className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                )}
              </div>
              {/* Mensaje de error */}
              {errors.name && touched.name && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* ============================================================ */}
            {/* CAMPO: Nombre de Usuario */}
            {/* ============================================================ */}
            <div className="grid gap-2">
              <Label htmlFor="username" className="flex items-center gap-1">
                Nombre de Usuario <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="username"
                  value={formData.username}
                  onChange={(e) => handleFieldChange("username", e.target.value.toLowerCase())}
                  onBlur={() => handleBlur("username")}
                  placeholder="Ej: juan.perez"
                  className={errors.username && touched.username ? "border-red-500 pr-10" : ""}
                />
                {touched.username && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {errors.username ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      formData.username && <CheckCircle2 className="h-4 w-4 text-green-500" />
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

            {/* ============================================================ */}
            {/* CAMPO: Email */}
            {/* ============================================================ */}
            <div className="grid gap-2">
              <Label htmlFor="email" className="flex items-center gap-1">
                Email <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  placeholder="usuario@luckfeer.com"
                  className={errors.email && touched.email ? "border-red-500 pr-10" : ""}
                />
                {touched.email && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {errors.email ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      formData.email && <CheckCircle2 className="h-4 w-4 text-green-500" />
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

            {/* ============================================================ */}
            {/* CAMPO: Rol */}
            {/* ============================================================ */}
            <div className="grid gap-2">
              <Label htmlFor="role" className="flex items-center gap-1">
                Rol <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.role}
                onValueChange={(value) => {
                  handleFieldChange("role", value)
                  setTouched((prev) => ({ ...prev, role: true }))
                }}
              >
                <SelectTrigger className={errors.role && touched.role ? "border-red-500" : ""}>
                  <SelectValue placeholder="Selecciona un rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Administrador</SelectItem>
                  <SelectItem value="Vendedor">Vendedor</SelectItem>
                  <SelectItem value="Cajero">Cajero</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && touched.role && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.role}
                </p>
              )}
            </div>

            {/* ============================================================ */}
            {/* CAMPO: Contraseña */}
            {/* ============================================================ */}
            <div className="grid gap-2">
              <Label htmlFor="password" className="flex items-center gap-1">
                Contraseña <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => handleFieldChange("password", e.target.value)}
                  onBlur={() => handleBlur("password")}
                  placeholder="Contraseña segura"
                  className={errors.password && touched.password ? "border-red-500 pr-20" : "pr-20"}
                />
                {/* Botón para mostrar/ocultar contraseña */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {/* Indicador de fortaleza de contraseña */}
              {formData.password && (
                <div className="space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((segment) => (
                      <div
                        key={segment}
                        className={`h-1 flex-1 rounded-full ${
                          getPasswordStrength() >= segment * 20 ? getStrengthColor() : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Fortaleza:{" "}
                    <span className={`font-medium ${getStrengthColor().replace("bg-", "text-")}`}>
                      {getStrengthText()}
                    </span>
                  </p>
                </div>
              )}

              {errors.password && touched.password && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* ============================================================ */}
            {/* CAMPO: Confirmar Contraseña */}
            {/* ============================================================ */}
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword" className="flex items-center gap-1">
                Confirmar Contraseña <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => handleFieldChange("confirmPassword", e.target.value)}
                  onBlur={() => handleBlur("confirmPassword")}
                  placeholder="Repite la contraseña"
                  className={errors.confirmPassword && touched.confirmPassword ? "border-red-500 pr-20" : "pr-20"}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && touched.confirmPassword && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.confirmPassword}
                </p>
              )}
              {/* Indicador de coincidencia */}
              {formData.confirmPassword && !errors.confirmPassword && touched.confirmPassword && (
                <p className="text-sm text-green-500 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  Las contraseñas coinciden
                </p>
              )}
            </div>
          </div>

          {/* ============================================================ */}
          {/* BOTONES DE ACCIÓN */}
          {/* ============================================================ */}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={!isFormValid()}>
              Crear Usuario
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
