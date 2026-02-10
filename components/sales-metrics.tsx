import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package } from "lucide-react"

const metrics = [
  {
    name: "Ventas Totales",
    value: "$12,847",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    name: "Transacciones",
    value: "156",
    change: "+8.2%",
    changeType: "positive" as const,
    icon: ShoppingCart,
  },
  {
    name: "Clientes Activos",
    value: "89",
    change: "+15.3%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    name: "Productos Vendidos",
    value: "342",
    change: "-2.1%",
    changeType: "negative" as const,
    icon: Package,
  },
]

export function SalesMetrics() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.name} className="bg-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.name}</CardTitle>
            <metric.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metric.value}</div>
            <p className="text-xs text-muted-foreground flex items-center space-x-1">
              {metric.changeType === "positive" ? (
                <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-600 dark:text-red-400" />
              )}
              <span
                className={
                  metric.changeType === "positive"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }
              >
                {metric.change}
              </span>
              <span>vs mes anterior</span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
