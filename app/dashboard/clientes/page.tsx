import { DashboardLayout } from "@/components/dashboard-layout"
import { CustomersTable } from "@/components/customers-table"
import { CustomersHeader } from "@/components/customers-header"

export default function CustomersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <CustomersHeader />
        <CustomersTable />
      </div>
    </DashboardLayout>
  )
}
