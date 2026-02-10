import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Package } from "lucide-react"

const lowStockItems = [
  {
    id: 1,
    name: 'Tornillos 1/4"',
    category: "Ferretería",
    currentStock: 5,
    minStock: 20,
    status: "critical",
  },
  {
    id: 2,
    name: "Pintura Blanca 1L",
    category: "Pinturas",
    currentStock: 8,
    minStock: 15,
    status: "low",
  },
  {
    id: 3,
    name: "Cable Eléctrico 12AWG",
    category: "Eléctricos",
    currentStock: 12,
    minStock: 25,
    status: "low",
  },
  {
    id: 4,
    name: "Lija Grano 120",
    category: "Herramientas",
    currentStock: 3,
    minStock: 10,
    status: "critical",
  },
]

export function LowStockAlert() {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          <span>Alerta de Stock Bajo</span>
        </CardTitle>
        <CardDescription className="text-muted-foreground">Productos que requieren reposición</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {lowStockItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-muted rounded-full">
                  <Package className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.category}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={item.status === "critical" ? "destructive" : "secondary"} className="text-xs">
                  {item.currentStock} / {item.minStock}
                </Badge>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <Button variant="outline" className="w-full bg-transparent" size="sm">
            Ver todos los productos con stock bajo
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
