"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Package, DollarSign } from "lucide-react"
import { Progress } from "@/components/ui/progress"

const topProductsData = [
  {
    name: "Martillo 16oz",
    sales: 45,
    revenue: 1170,
    trend: 12,
    percentage: 100,
    category: "Herramientas",
  },
  {
    name: "Pintura Blanca",
    sales: 38,
    revenue: 703,
    trend: 8,
    percentage: 84,
    category: "Pinturas",
  },
  {
    name: 'Tornillos 1/4"',
    sales: 156,
    revenue: 234,
    trend: -3,
    percentage: 78,
    category: "Ferretería",
  },
  {
    name: "Cable 12AWG",
    sales: 28,
    revenue: 770,
    trend: 15,
    percentage: 62,
    category: "Eléctricos",
  },
  {
    name: "Llave Inglesa",
    sales: 22,
    revenue: 704,
    trend: 5,
    percentage: 49,
    category: "Herramientas",
  },
  {
    name: "Tubo PVC",
    sales: 34,
    revenue: 145,
    trend: -2,
    percentage: 42,
    category: "Plomería",
  },
]

export function TopProductsChart() {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Productos Más Vendidos</CardTitle>
        <CardDescription className="text-muted-foreground">
          Top 6 productos por unidades vendidas este mes
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topProductsData.map((product, index) => (
            <div
              key={product.name}
              className="group relative overflow-hidden rounded-lg border border-border/50 bg-muted/30 p-4 transition-all hover:bg-muted/50 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                {/* Product Info */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground leading-none mb-1">{product.name}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {product.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <Progress value={product.percentage} className="h-2" />

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Package className="h-4 w-4" />
                      <span className="font-medium text-foreground">{product.sales}</span>
                      <span>unidades</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <DollarSign className="h-4 w-4" />
                      <span className="font-medium text-foreground">${product.revenue}</span>
                    </div>
                  </div>
                </div>

                {/* Trend Indicator */}
                <div
                  className={`flex items-center gap-1 text-sm font-semibold ${
                    product.trend > 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  <TrendingUp className={`h-4 w-4 ${product.trend < 0 ? "rotate-180" : ""}`} />
                  {Math.abs(product.trend)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
