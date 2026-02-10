"use client"

/**
 * ============================================================================
 * CONTEXTO DE AUTENTICACIÓN - LuckFeer
 * ============================================================================
 * Este archivo maneja el estado global de autenticación del sistema.
 * Proporciona información del usuario logueado y su rol a toda la aplicación.
 * ============================================================================
 */

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

// ----------------------------------------------------------------------------
// TIPOS Y INTERFACES
// ----------------------------------------------------------------------------

/**
 * Roles disponibles en el sistema:
 * - admin: Acceso completo a todas las funcionalidades
 * - vendedor: Acceso a ventas, productos y clientes
 * - cajero: Acceso limitado solo a ventas
 */
export type UserRole = "admin" | "vendedor" | "cajero"

/**
 * Interface que define la estructura del usuario autenticado
 */
export interface User {
  id: string // Identificador único del usuario
  name: string // Nombre completo
  email: string // Correo electrónico
  username: string // Nombre de usuario para login
  role: UserRole // Rol del usuario en el sistema
  avatar?: string // URL del avatar (opcional)
}

/**
 * Interface que define las propiedades del contexto de autenticación
 */
interface AuthContextType {
  user: User | null // Usuario actual o null si no está logueado
  isLoading: boolean // Estado de carga durante verificación
  login: (username: string, password: string) => Promise<boolean> // Función de login
  logout: () => void // Función para cerrar sesión
  isAdmin: boolean // Helper: ¿es administrador?
  isEmployee: boolean // Helper: ¿es empleado (vendedor/cajero)?
}

// ----------------------------------------------------------------------------
// DATOS DE USUARIOS DE PRUEBA
// ----------------------------------------------------------------------------

/**
 * Usuarios mock para demostración del sistema
 * En producción, esto se reemplazaría por llamadas a la API/base de datos
 */
const MOCK_USERS: (User & { password: string })[] = [
  {
    id: "1",
    name: "Administrador General",
    email: "admin@luckfeer.com",
    username: "admin",
    password: "admin123",
    role: "admin",
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    email: "carlos@luckfeer.com",
    username: "vendedor",
    password: "vendedor123",
    role: "vendedor",
  },
  {
    id: "3",
    name: "María García",
    email: "maria@luckfeer.com",
    username: "cajero",
    password: "cajero123",
    role: "cajero",
  },
]

// ----------------------------------------------------------------------------
// CREACIÓN DEL CONTEXTO
// ----------------------------------------------------------------------------

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// ----------------------------------------------------------------------------
// PROVEEDOR DE AUTENTICACIÓN
// ----------------------------------------------------------------------------

/**
 * Componente proveedor que envuelve la aplicación y proporciona
 * el estado de autenticación a todos los componentes hijos
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Estado del usuario actual
  const [user, setUser] = useState<User | null>(null)

  // Estado de carga mientras se verifica la sesión
  const [isLoading, setIsLoading] = useState(true)

  /**
   * Efecto para verificar si hay una sesión guardada al cargar la aplicación
   * Simula la verificación de token/sesión con el servidor
   */
  useEffect(() => {
    const savedUser = localStorage.getItem("luckfeer_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        // Si hay error al parsear, limpiar el storage
        localStorage.removeItem("luckfeer_user")
      }
    }
    setIsLoading(false)
  }, [])

  /**
   * Función de login que verifica las credenciales
   * @param username - Nombre de usuario
   * @param password - Contraseña
   * @returns Promise<boolean> - true si el login fue exitoso
   */
  const login = async (username: string, password: string): Promise<boolean> => {
    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Buscar usuario en la lista mock
    const foundUser = MOCK_USERS.find((u) => u.username === username && u.password === password)

    if (foundUser) {
      // Crear objeto de usuario sin la contraseña
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)

      // Guardar en localStorage para persistencia
      localStorage.setItem("luckfeer_user", JSON.stringify(userWithoutPassword))
      return true
    }

    return false
  }

  /**
   * Función para cerrar sesión
   * Limpia el estado y el almacenamiento local
   */
  const logout = () => {
    setUser(null)
    localStorage.removeItem("luckfeer_user")
  }

  // Helpers para verificar roles fácilmente
  const isAdmin = user?.role === "admin"
  const isEmployee = user?.role === "vendedor" || user?.role === "cajero"

  // Valor del contexto que se proporciona a los consumidores
  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    isAdmin,
    isEmployee,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// ----------------------------------------------------------------------------
// HOOK PERSONALIZADO
// ----------------------------------------------------------------------------

/**
 * Hook personalizado para acceder al contexto de autenticación
 * Lanza error si se usa fuera del AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider")
  }
  return context
}
