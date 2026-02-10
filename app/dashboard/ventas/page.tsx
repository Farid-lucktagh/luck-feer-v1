import { DashboardLayout } from "@/components/dashboard-layout"
import { SalesForm } from "@/components/sales-form"
import { RecentSales } from "@/components/recent-sales"

export default function SalesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Módulo de Ventas</h1>
          <p className="text-muted-foreground">Registra nuevas ventas y consulta el historial de transacciones</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SalesForm />
          </div>
          <div className="lg:col-span-1">
            <RecentSales />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
