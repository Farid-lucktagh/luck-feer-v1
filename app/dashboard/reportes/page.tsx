import { DashboardLayout } from "@/components/dashboard-layout"
import { SalesChart } from "@/components/sales-chart"
import { TopProductsChart } from "@/components/top-products-chart"
import { LowStockReport } from "@/components/low-stock-report"
import { ReportsHeader } from "@/components/reports-header"
import { SalesMetrics } from "@/components/sales-metrics"

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <ReportsHeader />
        <SalesMetrics />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SalesChart />
          <TopProductsChart />
        </div>

        <LowStockReport />
      </div>
    </DashboardLayout>
  )
}
