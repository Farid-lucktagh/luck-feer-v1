import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, DollarSign, Users, AlertTriangle } from "lucide-react"

const stats = [
  {
    name: "Total Productos",
    value: "1,247",
    change: "+12%",
    changeType: "positive" as const,
    icon: Package,
  },
  {
    name: "Ventas del Día",
    value: "$2,847",
    change: "+8%",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    name: "Clientes Registrados",
    value: "342",
    change: "+5%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    name: "Stock Bajo",
    value: "23",
    change: "-2",
    changeType: "negative" as const,
    icon: AlertTriangle,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.name} className="bg-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.name}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              <span
                className={
                  stat.changeType === "positive"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }
              >
                {stat.change}
              </span>{" "}
              desde el mes pasado
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
