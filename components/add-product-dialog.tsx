"use client"

// ============================================================================
// COMPONENTE: AddProductDialog
// DESCRIPCIÓN: Diálogo modal para agregar nuevos productos al inventario
// FUNCIONALIDAD: Formulario con validaciones y carga de imágenes
// AUTOR: Sistema LuckFeer
// ============================================================================

import type React from "react"
import { useState, useRef } from "react"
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
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, CheckCircle2, Upload, X, ImageIcon } from "lucide-react"

// ============================================================================
// INTERFACES Y TIPOS
// ============================================================================

interface AddProductDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface ValidationErrors {
  name?: string
  category?: string
  price?: string
  stock?: string
  supplier?: string
  image?: string
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export function AddProductDialog({ open, onOpenChange }: AddProductDialogProps) {
  // ==========================================================================
  // ESTADOS DEL COMPONENTE
  // ==========================================================================

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    supplier: "",
    description: "",
  })

  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // ==========================================================================
  // FUNCIONES DE VALIDACIÓN
  // ==========================================================================

  /**
   * Valida el nombre del producto
   * Ahora no permite números en el nombre
   * REGLAS:
   * - Mínimo 3 caracteres
   * - Máximo 100 caracteres
   * - NO permite números
   */
  const validateName = (name: string): string | undefined => {
    // Verificar si contiene números
    if (/\d/.test(name)) {
      return "El nombre del producto no puede contener números"
    }
    if (name.length < 3) {
      return "El nombre debe tener al menos 3 caracteres"
    }
    if (name.length > 100) {
      return "El nombre no puede exceder 100 caracteres"
    }
    // Solo permitir letras, espacios y algunos caracteres especiales
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s\-./]+$/.test(name)) {
      return "El nombre solo puede contener letras y espacios"
    }
    return undefined
  }

  const validateCategory = (category: string): string | undefined => {
    if (!category) {
      return "Debes seleccionar una categoría"
    }
    return undefined
  }

  const validatePrice = (price: string): string | undefined => {
    const priceNum = Number.parseFloat(price)
    if (isNaN(priceNum)) {
      return "Ingresa un precio válido"
    }
    if (priceNum <= 0) {
      return "El precio debe ser mayor a 0"
    }
    if (priceNum > 999999.99) {
      return "El precio no puede exceder $999,999.99"
    }
    return undefined
  }

  const validateStock = (stock: string): string | undefined => {
    const stockNum = Number.parseInt(stock)
    if (isNaN(stockNum)) {
      return "Ingresa una cantidad válida"
    }
    if (stockNum < 0) {
      return "El stock no puede ser negativo"
    }
    if (stockNum > 99999) {
      return "El stock no puede exceder 99,999 unidades"
    }
    return undefined
  }

  const validateSupplier = (supplier: string): string | undefined => {
    if (supplier.length < 2) {
      return "El proveedor debe tener al menos 2 caracteres"
    }
    if (supplier.length > 50) {
      return "El proveedor no puede exceder 50 caracteres"
    }
    return undefined
  }

  const validateImage = (file: File): string | undefined => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"]
    if (!allowedTypes.includes(file.type)) {
      return "Solo se permiten imágenes JPG, PNG, WebP o GIF"
    }
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      return "La imagen no puede exceder 5MB"
    }
    return undefined
  }

  // ==========================================================================
  // MANEJADORES DE IMAGEN
  // ==========================================================================

  const handleImageFile = (file: File) => {
    const error = validateImage(file)
    if (error) {
      setErrors((prev) => ({ ...prev, image: error }))
      return
    }
    setErrors((prev) => ({ ...prev, image: undefined }))
    setImageFile(file)

    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleImageFile(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleImageFile(file)
    }
  }

  const removeImage = () => {
    setImagePreview(null)
    setImageFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // ==========================================================================
  // MANEJADORES DE FORMULARIO
  // ==========================================================================

  /**
   * Maneja cambios en los campos del formulario
   * Para el campo nombre, filtra automáticamente los números
   */
  const handleFieldChange = (field: string, value: string) => {
    // Si es el campo nombre, remover números automáticamente
    let processedValue = value
    if (field === "name") {
      processedValue = value.replace(/[0-9]/g, "")
    }

    setFormData({ ...formData, [field]: processedValue })

    if (touched[field]) {
      let error: string | undefined
      switch (field) {
        case "name":
          error = validateName(processedValue)
          break
        case "category":
          error = validateCategory(processedValue)
          break
        case "price":
          error = validatePrice(processedValue)
          break
        case "stock":
          error = validateStock(processedValue)
          break
        case "supplier":
          error = validateSupplier(processedValue)
          break
      }
      setErrors((prev) => ({ ...prev, [field]: error }))
    }
  }

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))

    let error: string | undefined
    switch (field) {
      case "name":
        error = validateName(formData.name)
        break
      case "category":
        error = validateCategory(formData.category)
        break
      case "price":
        error = validatePrice(formData.price)
        break
      case "stock":
        error = validateStock(formData.stock)
        break
      case "supplier":
        error = validateSupplier(formData.supplier)
        break
    }
    setErrors((prev) => ({ ...prev, [field]: error }))
  }

  const isFormValid = (): boolean => {
    return (
      formData.name.length > 0 &&
      formData.category.length > 0 &&
      formData.price.length > 0 &&
      formData.stock.length > 0 &&
      formData.supplier.length > 0 &&
      !validateName(formData.name) &&
      !validateCategory(formData.category) &&
      !validatePrice(formData.price) &&
      !validateStock(formData.stock) &&
      !validateSupplier(formData.supplier) &&
      !errors.image
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    setTouched({
      name: true,
      category: true,
      price: true,
      stock: true,
      supplier: true,
    })

    const newErrors: ValidationErrors = {
      name: validateName(formData.name),
      category: validateCategory(formData.category),
      price: validatePrice(formData.price),
      stock: validateStock(formData.stock),
      supplier: validateSupplier(formData.supplier),
    }

    setErrors(newErrors)

    if (Object.values(newErrors).some((error) => error !== undefined)) {
      return
    }

    const productData = {
      ...formData,
      price: Number.parseFloat(formData.price),
      stock: Number.parseInt(formData.stock),
      image: imageFile,
      imagePath: imageFile ? `/images/products/${Date.now()}-${imageFile.name}` : null,
    }
    console.log("Producto válido, enviando:", productData)

    onOpenChange(false)
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
      supplier: "",
      description: "",
    })
    setImagePreview(null)
    setImageFile(null)
    setErrors({})
    setTouched({})
  }

  // ==========================================================================
  // RENDERIZADO
  // ==========================================================================

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) resetForm()
        onOpenChange(isOpen)
      }}
    >
      <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Agregar Nuevo Producto</DialogTitle>
          <DialogDescription>
            Completa la información del nuevo producto. Los campos con * son obligatorios.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* SECCIÓN: Imagen del Producto */}
            <div className="grid gap-2">
              <Label>Imagen del Producto</Label>

              {!imagePreview ? (
                <div
                  className={`
                    relative border-2 border-dashed rounded-lg p-6 
                    transition-colors cursor-pointer
                    ${isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"}
                    ${errors.image ? "border-red-500" : ""}
                  `}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  <div className="flex flex-col items-center gap-2 text-center">
                    <div className="p-3 rounded-full bg-muted">
                      <Upload className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Arrastra una imagen aquí</p>
                      <p className="text-xs text-muted-foreground">o haz clic para seleccionar</p>
                    </div>
                    <p className="text-xs text-muted-foreground">JPG, PNG, WebP o GIF (máx. 5MB)</p>
                  </div>
                </div>
              ) : (
                <div className="relative rounded-lg overflow-hidden border">
                  <img
                    src={imagePreview || "/placeholder.svg"}
                    alt="Preview del producto"
                    className="w-full h-48 object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-1 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2 flex items-center gap-2">
                    <ImageIcon className="h-3 w-3" />
                    <span className="truncate">{imageFile?.name}</span>
                    <span className="ml-auto">{imageFile && (imageFile.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                </div>
              )}

              {errors.image && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.image}
                </p>
              )}
            </div>

            {/* CAMPO: Nombre del Producto */}
            <div className="grid gap-2">
              <Label htmlFor="name" className="flex items-center gap-1">
                Nombre del Producto <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  placeholder="Ej: Martillo de Garra"
                  className={errors.name && touched.name ? "border-red-500 pr-10" : ""}
                />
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
              <p className="text-xs text-muted-foreground">Solo letras, sin números</p>
              {errors.name && touched.name && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* CAMPO: Categoría */}
            <div className="grid gap-2">
              <Label htmlFor="category" className="flex items-center gap-1">
                Categoría <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) => {
                  handleFieldChange("category", value)
                  setTouched((prev) => ({ ...prev, category: true }))
                }}
              >
                <SelectTrigger className={errors.category && touched.category ? "border-red-500" : ""}>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Herramientas">Herramientas</SelectItem>
                  <SelectItem value="Ferretería">Ferretería</SelectItem>
                  <SelectItem value="Pinturas">Pinturas</SelectItem>
                  <SelectItem value="Eléctricos">Eléctricos</SelectItem>
                  <SelectItem value="Plomería">Plomería</SelectItem>
                  <SelectItem value="Jardinería">Jardinería</SelectItem>
                  <SelectItem value="Seguridad">Seguridad</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && touched.category && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.category}
                </p>
              )}
            </div>

            {/* CAMPOS: Precio y Stock */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price" className="flex items-center gap-1">
                  Precio ($) <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={(e) => handleFieldChange("price", e.target.value)}
                    onBlur={() => handleBlur("price")}
                    placeholder="0.00"
                    className={errors.price && touched.price ? "border-red-500 pr-10" : ""}
                  />
                  {touched.price && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {errors.price ? (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      ) : (
                        formData.price && <CheckCircle2 className="h-4 w-4 text-green-500" />
                      )}
                    </div>
                  )}
                </div>
                {errors.price && touched.price && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.price}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="stock" className="flex items-center gap-1">
                  Stock <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="stock"
                    type="number"
                    min="0"
                    value={formData.stock}
                    onChange={(e) => handleFieldChange("stock", e.target.value)}
                    onBlur={() => handleBlur("stock")}
                    placeholder="0"
                    className={errors.stock && touched.stock ? "border-red-500 pr-10" : ""}
                  />
                  {touched.stock && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {errors.stock ? (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      ) : (
                        formData.stock && <CheckCircle2 className="h-4 w-4 text-green-500" />
                      )}
                    </div>
                  )}
                </div>
                {errors.stock && touched.stock && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.stock}
                  </p>
                )}
              </div>
            </div>

            {/* CAMPO: Proveedor */}
            <div className="grid gap-2">
              <Label htmlFor="supplier" className="flex items-center gap-1">
                Proveedor <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="supplier"
                  value={formData.supplier}
                  onChange={(e) => handleFieldChange("supplier", e.target.value)}
                  onBlur={() => handleBlur("supplier")}
                  placeholder="Nombre del proveedor"
                  className={errors.supplier && touched.supplier ? "border-red-500 pr-10" : ""}
                />
                {touched.supplier && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {errors.supplier ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      formData.supplier && <CheckCircle2 className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                )}
              </div>
              {errors.supplier && touched.supplier && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.supplier}
                </p>
              )}
            </div>

            {/* CAMPO: Descripción */}
            <div className="grid gap-2">
              <Label htmlFor="description">Descripción (opcional)</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleFieldChange("description", e.target.value)}
                placeholder="Descripción detallada del producto..."
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetForm()
                onOpenChange(false)
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={!isFormValid()}>
              Guardar Producto
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
