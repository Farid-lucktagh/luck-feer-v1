import { DashboardLayout } from "@/components/dashboard-layout"
import { CategoriesHeader } from "@/components/categories-header"
import { CategoriesTable } from "@/components/categories-table"

export default function CategoriasPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <CategoriesHeader />
        <CategoriesTable />
      </div>
    </DashboardLayout>
  )
}
