import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, User, Calendar } from "lucide-react"

const recentSales = [
  {
    id: 1,
    customer: "Juan Pérez",
    total: 156.5,
    items: 3,
    date: "2024-01-15 14:30",
    status: "completed",
  },
  {
    id: 2,
    customer: "María García",
    total: 89.25,
    items: 2,
    date: "2024-01-15 13:15",
    status: "completed",
  },
  {
    id: 3,
    customer: "Carlos López",
    total: 234.75,
    items: 5,
    date: "2024-01-15 11:45",
    status: "completed",
  },
  {
    id: 4,
    customer: "Ana Rodríguez",
    total: 67.8,
    items: 1,
    date: "2024-01-15 10:20",
    status: "completed",
  },
  {
    id: 5,
    customer: "Roberto Silva",
    total: 145.3,
    items: 4,
    date: "2024-01-15 09:15",
    status: "completed",
  },
]

export function RecentSales() {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center space-x-2">
          <ShoppingCart className="h-5 w-5" />
          <span>Ventas Recientes</span>
        </CardTitle>
        <CardDescription className="text-muted-foreground">Últimas transacciones realizadas</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentSales.map((sale) => (
            <div
              key={sale.id}
              className="flex items-center justify-between space-x-4 p-3 border border-border rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-muted rounded-full">
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">{sale.customer}</p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{sale.date}</span>
                  </div>
                </div>
              </div>
              <div className="text-right space-y-1">
                <p className="text-sm font-medium text-foreground">${sale.total.toFixed(2)}</p>
                <Badge variant="secondary" className="text-xs">
                  {sale.items} items
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
