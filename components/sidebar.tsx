"use client"

import type React from "react"

/**
 * ============================================================================
 * BARRA LATERAL DE NAVEGACIÓN - LuckFeer
 * ============================================================================
 * Componente que muestra el menú de navegación lateral.
 * Las opciones se muestran según el rol del usuario autenticado.
 * El admin tiene acceso a TODAS las funcionalidades del sistema.
 * ============================================================================
 */

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  Tags,
  Users,
  ShoppingCart,
  BarChart3,
  UserCog,
  LogOut,
  Shield,
  Calculator,
  Receipt,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import Image from "next/image"

// ----------------------------------------------------------------------------
// CONFIGURACIÓN DE NAVEGACIÓN POR ROL
// ----------------------------------------------------------------------------

/**
 * Interface para los items de navegación
 */
interface NavItem {
  name: string // Nombre a mostrar
  href: string // Ruta de destino
  icon: React.ComponentType<any> // Icono del item
  roles: ("admin" | "vendedor" | "cajero")[] // Roles que pueden ver este item
}

/**
 * Lista de todas las opciones de navegación con sus permisos
 * - admin: Ve TODAS las opciones (incluyendo facturación rápida)
 * - vendedor: Ve dashboard, productos, clientes, ventas
 * - cajero: Ve dashboard, facturación rápida
 */
const navigation: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "vendedor", "cajero"],
  },
  {
    name: "Productos",
    href: "/dashboard/productos",
    icon: Package,
    roles: ["admin", "vendedor"],
  },
  {
    name: "Categorías",
    href: "/dashboard/categorias",
    icon: Tags,
    roles: ["admin"],
  },
  {
    name: "Clientes",
    href: "/dashboard/clientes",
    icon: Users,
    roles: ["admin", "vendedor"],
  },
  {
    name: "Facturación Rápida",
    href: "/dashboard/facturacion",
    icon: Receipt,
    roles: ["admin", "cajero"], // Admin ahora puede acceder a facturación
  },
  {
    name: "Ventas",
    href: "/dashboard/ventas",
    icon: ShoppingCart,
    roles: ["admin", "vendedor"],
  },
  {
    name: "Reportes",
    href: "/dashboard/reportes",
    icon: BarChart3,
    roles: ["admin"],
  },
  {
    name: "Usuarios",
    href: "/dashboard/usuarios",
    icon: UserCog,
    roles: ["admin"],
  },
]

// ----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------------

export function Sidebar() {
  const pathname = usePathname()
  const { user, logout, isAdmin } = useAuth()
  const router = useRouter()

  /**
   * Filtra las opciones de navegación según el rol del usuario
   */
  const filteredNavigation = navigation.filter((item) => user && item.roles.includes(user.role))

  /**
   * Manejador para cerrar sesión
   */
  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  /**
   * Obtiene el ícono del rol para mostrar en el perfil
   */
  const getRoleIcon = () => {
    switch (user?.role) {
      case "admin":
        return <Shield className="h-4 w-4" />
      case "vendedor":
        return <ShoppingCart className="h-4 w-4" />
      case "cajero":
        return <Calculator className="h-4 w-4" />
      default:
        return null
    }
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
   * Obtiene el color del badge según el rol
   */
  const getRoleColor = () => {
    switch (user?.role) {
      case "admin":
        return "bg-primary text-primary-foreground"
      case "vendedor":
        return "bg-blue-500 text-white"
      case "cajero":
        return "bg-green-500 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-sidebar px-6 pb-4">
      {/* ------------------------------------------------------------------ */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex h-20 shrink-0 items-center justify-center border-b border-sidebar-border pb-4 pt-4">
        <div className="flex flex-col items-center space-y-2">
          {/* Logo de la ferretería */}
          <div className="relative w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg">
            <Image
              src="/images/luckfeer-logo.jpg"
              alt="LuckFeer Logo"
              width={48}
              height={48}
              className="object-contain"
              onError={(e) => {
                // Si no existe la imagen, mostrar icono por defecto
                e.currentTarget.style.display = "none"
              }}
            />
            {/* Icono de respaldo si no hay imagen */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-sidebar-primary-foreground">LF</span>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-lg font-bold text-sidebar-foreground">LuckFeer</h1>
            <p className="text-xs text-sidebar-foreground/70">Ferretería</p>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* NAVEGACIÓN */}
      {/* ------------------------------------------------------------------ */}
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          {/* Items de navegación filtrados por rol */}
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {filteredNavigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      pathname === item.href
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent",
                      "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors",
                    )}
                  >
                    <item.icon
                      className={cn(
                        pathname === item.href
                          ? "text-sidebar-accent-foreground"
                          : "text-sidebar-foreground/70 group-hover:text-sidebar-accent-foreground",
                        "h-5 w-5 shrink-0",
                      )}
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {/* ---------------------------------------------------------------- */}
          {/* PERFIL DEL USUARIO Y LOGOUT */}
          {/* ---------------------------------------------------------------- */}
          <li className="mt-auto">
            {/* Información del usuario */}
            <div className="flex items-center gap-x-3 p-3 rounded-lg bg-sidebar-accent/50 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground font-semibold">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
                <div className="flex items-center gap-1">
                  {getRoleIcon()}
                  <span className={cn("text-xs px-2 py-0.5 rounded-full", getRoleColor())}>{getRoleName()}</span>
                </div>
              </div>
            </div>

            {/* Botón de cerrar sesión */}
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="w-full justify-start gap-x-3 text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
            >
              <LogOut className="h-5 w-5" />
              Cerrar Sesión
            </Button>
          </li>
        </ul>
      </nav>
    </div>
  )
}
