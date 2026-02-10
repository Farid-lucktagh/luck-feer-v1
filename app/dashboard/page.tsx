"use client"

/**
 * ============================================================================
 * PÁGINA PRINCIPAL DEL DASHBOARD - LuckFeer
 * ============================================================================
 * Muestra contenido diferente según el rol del usuario:
 * - Admin: Dashboard completo con todas las estadísticas
 * - Vendedor: Dashboard enfocado en ventas y productos
 * - Cajero: Dashboard simplificado enfocado en caja
 * ============================================================================
 */

import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardStats } from "@/components/dashboard-stats"
import { RecentActivity } from "@/components/recent-activity"
import { LowStockAlert } from "@/components/low-stock-alert"
import { useAuth } from "@/contexts/auth-context"
import { EmployeeDashboard } from "@/components/employee-dashboard"
import { CashierDashboard } from "@/components/cashier-dashboard"

export default function DashboardPage() {
  // Obtener información del usuario autenticado
  const { user } = useAuth()

  /**
   * Renderiza el dashboard según el rol del usuario
   */
  const renderDashboardContent = () => {
    switch (user?.role) {
      // Dashboard completo para administradores
      case "admin":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard Administrativo</h1>
              <p className="text-muted-foreground">Resumen general del sistema de ferretería</p>
            </div>
            <DashboardStats />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentActivity />
              <LowStockAlert />
            </div>
          </div>
        )

      // Dashboard para vendedores
      case "vendedor":
        return <EmployeeDashboard />

      // Dashboard para cajeros
      case "cajero":
        return <CashierDashboard />

      // Fallback
      default:
        return (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Cargando...</p>
          </div>
        )
    }
  }

  return <DashboardLayout>{renderDashboardContent()}</DashboardLayout>
}
