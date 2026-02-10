import { DashboardLayout } from "@/components/dashboard-layout"
import { UsersTable } from "@/components/users-table"
import { UsersHeader } from "@/components/users-header"

export default function UsersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <UsersHeader />
        <UsersTable />
      </div>
    </DashboardLayout>
  )
}
