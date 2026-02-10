"use client"

/**
 * ============================================================================
 * FORMULARIO DE LOGIN - LuckFeer
 * ============================================================================
 * Componente principal para la autenticación de usuarios.
 * Soporta login por rol (admin, vendedor, cajero) con validaciones.
 * ============================================================================
 */

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Lock, User, AlertCircle, Shield, ShoppingCart, Calculator } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Alert, AlertDescription } from "@/components/ui/alert"

// ----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------------

export function LoginForm() {
  // Estados del formulario
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // Hooks de navegación y autenticación
  const router = useRouter()
  const { login } = useAuth()

  /**
   * Manejador del envío del formulario
   * Valida credenciales y redirige según el rol del usuario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Intentar login con las credenciales proporcionadas
      const success = await login(username, password)

      if (success) {
        // Redirigir al dashboard correspondiente
        router.push("/dashboard")
      } else {
        // Mostrar error si las credenciales son incorrectas
        setError("Usuario o contraseña incorrectos")
      }
    } catch (err) {
      setError("Error al iniciar sesión. Intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full shadow-2xl border-border/50 bg-card/95 backdrop-blur-sm">
      {/* ------------------------------------------------------------------ */}
      {/* HEADER DEL CARD */}
      {/* ------------------------------------------------------------------ */}
      <CardHeader className="text-center space-y-4">
        {/* Logo y título */}
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="p-3 bg-primary rounded-lg">
            <Wrench className="h-8 w-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">LuckFeer</h1>
            <p className="text-sm text-muted-foreground">Sistema de Ferretería</p>
          </div>
        </div>
        <CardTitle className="text-2xl font-semibold text-foreground">Iniciar Sesión</CardTitle>
        <CardDescription className="text-muted-foreground">
          Ingresa tus credenciales para acceder al sistema
        </CardDescription>
      </CardHeader>

      {/* ------------------------------------------------------------------ */}
      {/* CONTENIDO DEL FORMULARIO */}
      {/* ------------------------------------------------------------------ */}
      <CardContent className="space-y-6">
        {/* Alerta de error */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Formulario de login */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campo de usuario */}
          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm font-medium text-foreground">
              Usuario
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="username"
                type="text"
                placeholder="Ingresa tu usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 h-12 bg-background border-border focus:border-primary focus:ring-primary"
                required
              />
            </div>
          </div>

          {/* Campo de contraseña */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-foreground">
              Contraseña
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-12 bg-background border-border focus:border-primary focus:ring-primary"
                required
              />
            </div>
          </div>

          {/* Botón de submit */}
          <Button
            type="submit"
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                <span>Iniciando sesión...</span>
              </div>
            ) : (
              "Iniciar Sesión"
            )}
          </Button>
        </form>

        {/* ---------------------------------------------------------------- */}
        {/* CREDENCIALES DE PRUEBA */}
        {/* ---------------------------------------------------------------- */}
        <div className="border-t border-border pt-6">
          <p className="text-sm text-muted-foreground text-center mb-4">Credenciales de prueba:</p>
          <div className="grid gap-3">
            {/* Credencial Admin */}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20">
              <Shield className="h-5 w-5 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Administrador</p>
                <p className="text-xs text-muted-foreground">admin / admin123</p>
              </div>
              <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">Acceso total</span>
            </div>

            {/* Credencial Vendedor */}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <ShoppingCart className="h-5 w-5 text-blue-500" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Vendedor</p>
                <p className="text-xs text-muted-foreground">vendedor / vendedor123</p>
              </div>
              <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">Ventas</span>
            </div>

            {/* Credencial Cajero */}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
              <Calculator className="h-5 w-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Cajero</p>
                <p className="text-xs text-muted-foreground">cajero / cajero123</p>
              </div>
              <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">Caja</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
