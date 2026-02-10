"use client"

// ============================================================================
// COMPONENTE: EditProductDialog
// DESCRIPCIÓN: Diálogo modal para editar productos existentes del inventario
// FUNCIONALIDAD: Formulario con validaciones y gestión de imágenes
// AUTOR: Sistema LuckFeer
// ============================================================================

import type React from "react"
import { useState, useEffect, useRef } from "react"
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
import { AlertCircle, CheckCircle2, Upload, X, ImageIcon } from "lucide-react"

// ============================================================================
// INTERFACES Y TIPOS
// ============================================================================

/**
 * Interface que define la estructura de un producto
 */
interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  supplier: string
  status: string
  image?: string // URL de la imagen existente
}

/**
 * Props del componente EditProductDialog
 */
interface EditProductDialogProps {
  product: Product
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (product: Product) => void
}

/**
 * Interface para errores de validación
 */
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

export function EditProductDialog({ product, open, onOpenChange, onSave }: EditProductDialogProps) {
  // ==========================================================================
  // ESTADOS
  // ==========================================================================

  /**
   * Estado para los datos del formulario
   */
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    supplier: "",
  })

  /**
   * Estados para manejo de imagen
   */
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  /**
   * Estados de validación
   */
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  /**
   * Referencia al input de archivo
   */
  const fileInputRef = useRef<HTMLInputElement>(null)

  // ==========================================================================
  // EFECTOS
  // ==========================================================================

  /**
   * Cargar datos del producto al abrir el diálogo
   */
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        stock: product.stock.toString(),
        supplier: product.supplier,
      })
      // Cargar imagen existente si hay
      setImagePreview(product.image || null)
      setImageFile(null)
      setErrors({})
      setTouched({})
    }
  }, [product])

  // ==========================================================================
  // FUNCIONES DE VALIDACIÓN
  // ==========================================================================

  /**
   * Valida el nombre del producto
   */
  const validateName = (name: string): string | undefined => {
    if (name.length < 3) return "El nombre debe tener al menos 3 caracteres"
    if (name.length > 100) return "El nombre no puede exceder 100 caracteres"
    return undefined
  }

  /**
   * Valida la categoría
   */
  const validateCategory = (category: string): string | undefined => {
    if (!category) return "Debes seleccionar una categoría"
    return undefined
  }

  /**
   * Valida el precio
   */
  const validatePrice = (price: string): string | undefined => {
    const priceNum = Number.parseFloat(price)
    if (isNaN(priceNum)) return "Ingresa un precio válido"
    if (priceNum <= 0) return "El precio debe ser mayor a 0"
    if (priceNum > 999999.99) return "El precio no puede exceder $999,999.99"
    return undefined
  }

  /**
   * Valida el stock
   */
  const validateStock = (stock: string): string | undefined => {
    const stockNum = Number.parseInt(stock)
    if (isNaN(stockNum)) return "Ingresa una cantidad válida"
    if (stockNum < 0) return "El stock no puede ser negativo"
    if (stockNum > 99999) return "El stock no puede exceder 99,999 unidades"
    return undefined
  }

  /**
   * Valida el proveedor
   */
  const validateSupplier = (supplier: string): string | undefined => {
    if (supplier.length < 2) return "El proveedor debe tener al menos 2 caracteres"
    if (supplier.length > 50) return "El proveedor no puede exceder 50 caracteres"
    return undefined
  }

  /**
   * Valida el archivo de imagen
   */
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

  /**
   * Procesa archivo de imagen
   */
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

  /**
   * Maneja cambio en input de archivo
   */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleImageFile(file)
  }

  /**
   * Manejadores de drag & drop
   */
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
    if (file) handleImageFile(file)
  }

  /**
   * Elimina la imagen
   */
  const removeImage = () => {
    setImagePreview(null)
    setImageFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  // ==========================================================================
  // MANEJADORES DE FORMULARIO
  // ==========================================================================

  /**
   * Maneja cambios en campos
   */
  const handleFieldChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })

    if (touched[field]) {
      let error: string | undefined
      switch (field) {
        case "name":
          error = validateName(value)
          break
        case "category":
          error = validateCategory(value)
          break
        case "price":
          error = validatePrice(value)
          break
        case "stock":
          error = validateStock(value)
          break
        case "supplier":
          error = validateSupplier(value)
          break
      }
      setErrors((prev) => ({ ...prev, [field]: error }))
    }
  }

  /**
   * Maneja blur en campos
   */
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

  /**
   * Verifica si el formulario es válido
   */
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

  /**
   * Maneja envío del formulario
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: ValidationErrors = {
      name: validateName(formData.name),
      category: validateCategory(formData.category),
      price: validatePrice(formData.price),
      stock: validateStock(formData.stock),
      supplier: validateSupplier(formData.supplier),
    }

    setErrors(newErrors)
    setTouched({
      name: true,
      category: true,
      price: true,
      stock: true,
      supplier: true,
    })

    if (Object.values(newErrors).some((error) => error !== undefined)) {
      return
    }

    // Crear producto actualizado
    const updatedProduct = {
      ...product,
      name: formData.name,
      category: formData.category,
      price: Number.parseFloat(formData.price),
      stock: Number.parseInt(formData.stock),
      supplier: formData.supplier,
      image: imagePreview || undefined,
    }

    onSave(updatedProduct)
  }

  // ==========================================================================
  // RENDERIZADO
  // ==========================================================================

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto">
        {/* Encabezado */}
        <DialogHeader>
          <DialogTitle>Editar Producto</DialogTitle>
          <DialogDescription>
            Modifica la información del producto. Los campos marcados con * son obligatorios.
          </DialogDescription>
        </DialogHeader>

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* Sección de imagen */}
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
                    className="absolute top-2 right-2 p-1 rounded-full bg-red-500 text-white hover:bg-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  {imageFile && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2 flex items-center gap-2">
                      <ImageIcon className="h-3 w-3" />
                      <span className="truncate">{imageFile.name}</span>
                    </div>
                  )}
                </div>
              )}

              {errors.image && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.image}
                </p>
              )}
            </div>

            {/* Campo: Nombre */}
            <div className="grid gap-2">
              <Label htmlFor="edit-name" className="flex items-center gap-1">
                Nombre del Producto <span className="text-red-500">*</span>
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

            {/* Campo: Categoría */}
            <div className="grid gap-2">
              <Label htmlFor="edit-category" className="flex items-center gap-1">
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
                  <SelectValue />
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

            {/* Campos: Precio y Stock */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-price" className="flex items-center gap-1">
                  Precio ($) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="edit-price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => handleFieldChange("price", e.target.value)}
                  onBlur={() => handleBlur("price")}
                  className={errors.price && touched.price ? "border-red-500" : ""}
                />
                {errors.price && touched.price && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.price}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-stock" className="flex items-center gap-1">
                  Stock <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="edit-stock"
                  type="number"
                  min="0"
                  value={formData.stock}
                  onChange={(e) => handleFieldChange("stock", e.target.value)}
                  onBlur={() => handleBlur("stock")}
                  className={errors.stock && touched.stock ? "border-red-500" : ""}
                />
                {errors.stock && touched.stock && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.stock}
                  </p>
                )}
              </div>
            </div>

            {/* Campo: Proveedor */}
            <div className="grid gap-2">
              <Label htmlFor="edit-supplier" className="flex items-center gap-1">
                Proveedor <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="edit-supplier"
                  value={formData.supplier}
                  onChange={(e) => handleFieldChange("supplier", e.target.value)}
                  onBlur={() => handleBlur("supplier")}
                  className={errors.supplier && touched.supplier ? "border-red-500 pr-10" : ""}
                />
                {touched.supplier && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {errors.supplier ? (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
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
          </div>

          {/* Botones */}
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
