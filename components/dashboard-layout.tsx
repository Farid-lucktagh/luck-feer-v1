"use client"

/**
 * ============================================================================
 * LAYOUT DEL DASHBOARD - LuckFeer
 * ============================================================================
 * Componente wrapper que proporciona la estructura base del dashboard.
 * Incluye sidebar, header con notificaciones y menú de usuario.
 * ============================================================================
 */

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { Sidebar } from "@/components/sidebar"
import { Menu, Bell, User, LogOut, Shield, ShoppingCart, Calculator } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

// ----------------------------------------------------------------------------
// TIPOS
// ----------------------------------------------------------------------------

interface DashboardLayoutProps {
  children: React.ReactNode
}

// ----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------------

export function DashboardLayout({ children }: DashboardLayoutProps) {
  // Estado para el sidebar móvil
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Hooks de autenticación y navegación
  const { user, logout, isLoading } = useAuth()
  const router = useRouter()

  /**
   * Efecto para redirigir si no hay usuario autenticado
   */
  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  /**
   * Manejador para cerrar sesión
   */
  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  /**
   * Obtiene el nombre del rol en español
   */
  const getRoleName = () => {
    switch (user?.role) {
      case "admin":
        return "Administrador"
      case "vendedor":
        return "Vendedor"
      case "cajero":
        return "Cajero"
      default:
        return "Usuario"
    }
  }

  /**
   * Obtiene el ícono correspondiente al rol
   */
  const getRoleIcon = () => {
    switch (user?.role) {
      case "admin":
        return <Shield className="h-4 w-4 mr-2" />
      case "vendedor":
        return <ShoppingCart className="h-4 w-4 mr-2" />
      case "cajero":
        return <Calculator className="h-4 w-4 mr-2" />
      default:
        return null
    }
  }

  // Mostrar loading mientras se verifica la autenticación
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  // No renderizar si no hay usuario (se redirigirá al login)
  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ------------------------------------------------------------------ */}
      {/* SIDEBAR DESKTOP - Fijo en la izquierda */}
      {/* ------------------------------------------------------------------ */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <Sidebar />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* SIDEBAR MÓVIL - Se muestra como Sheet */}
      {/* ------------------------------------------------------------------ */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="p-0 w-72">
          <Sidebar />
        </SheetContent>
      </Sheet>

      {/* ------------------------------------------------------------------ */}
      {/* CONTENIDO PRINCIPAL */}
      {/* ------------------------------------------------------------------ */}
      <div className="lg:pl-72">
        {/* Header superior */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          {/* Botón menú móvil */}
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
            <span className="sr-only">Abrir menú</span>
          </Button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1"></div>

            {/* Acciones del header */}
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              {/* Botón de notificaciones */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  3
                </span>
                <span className="sr-only">Ver notificaciones</span>
              </Button>

              {/* Separador */}
              <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-border" />

              {/* Menú de usuario */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user?.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user?.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                      <div className="flex items-center pt-1">
                        {getRoleIcon()}
                        <span className="text-xs text-muted-foreground">{getRoleName()}</span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Perfil</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Cerrar sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Contenido de la página */}
        <main className="py-8 px-4 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  )
}
