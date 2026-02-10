import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Package, UserPlus } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "sale",
    description: "Venta realizada a Juan Pérez",
    amount: "$156.50",
    time: "Hace 5 minutos",
    icon: ShoppingCart,
  },
  {
    id: 2,
    type: "product",
    description: "Producto agregado: Martillo 16oz",
    amount: "Stock: 25",
    time: "Hace 15 minutos",
    icon: Package,
  },
  {
    id: 3,
    type: "customer",
    description: "Nuevo cliente registrado: María García",
    amount: "",
    time: "Hace 1 hora",
    icon: UserPlus,
  },
  {
    id: 4,
    type: "sale",
    description: "Venta realizada a Carlos López",
    amount: "$89.25",
    time: "Hace 2 horas",
    icon: ShoppingCart,
  },
]

export function RecentActivity() {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Actividad Reciente</CardTitle>
        <CardDescription className="text-muted-foreground">Últimas actividades del sistema</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4">
              <div className="p-2 bg-muted rounded-full">
                <activity.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
              {activity.amount && (
                <Badge variant="secondary" className="text-xs">
                  {activity.amount}
                </Badge>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
