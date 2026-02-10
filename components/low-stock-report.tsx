import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AlertTriangle, Package, TrendingDown } from "lucide-react"

const lowStockProducts = [
  {
    id: 1,
    name: 'Tornillos Autorroscantes 1/4"',
    category: "Ferretería",
    currentStock: 5,
    minStock: 20,
    lastSale: "2024-01-15",
    status: "critical",
    trend: "down",
  },
  {
    id: 2,
    name: "Cable Eléctrico 12AWG",
    category: "Eléctricos",
    currentStock: 12,
    minStock: 25,
    lastSale: "2024-01-14",
    status: "low",
    trend: "down",
  },
  {
    id: 3,
    name: "Lija Grano 120",
    category: "Herramientas",
    currentStock: 3,
    minStock: 10,
    lastSale: "2024-01-13",
    status: "critical",
    trend: "down",
  },
  {
    id: 4,
    name: "Pintura Látex Azul 1L",
    category: "Pinturas",
    currentStock: 8,
    minStock: 15,
    lastSale: "2024-01-12",
    status: "low",
    trend: "stable",
  },
  {
    id: 5,
    name: "Cinta Aislante",
    category: "Eléctricos",
    currentStock: 6,
    minStock: 12,
    lastSale: "2024-01-11",
    status: "low",
    trend: "down",
  },
]

export function LowStockReport() {
  const criticalCount = lowStockProducts.filter((p) => p.status === "critical").length
  const lowCount = lowStockProducts.filter((p) => p.status === "low").length

  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-foreground flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <span>Reporte de Stock Bajo</span>
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Productos que requieren reposición urgente
            </CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="destructive" className="text-xs">
              {criticalCount} Críticos
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {lowCount} Bajos
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-foreground font-semibold">Producto</TableHead>
                <TableHead className="text-foreground font-semibold">Categoría</TableHead>
                <TableHead className="text-foreground font-semibold">Stock Actual</TableHead>
                <TableHead className="text-foreground font-semibold">Stock Mínimo</TableHead>
                <TableHead className="text-foreground font-semibold">Última Venta</TableHead>
                <TableHead className="text-foreground font-semibold">Estado</TableHead>
                <TableHead className="text-foreground font-semibold">Tendencia</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lowStockProducts.map((product) => (
                <TableRow key={product.id} className="border-border hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span>{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{product.category}</TableCell>
                  <TableCell className="text-foreground font-medium">{product.currentStock}</TableCell>
                  <TableCell className="text-muted-foreground">{product.minStock}</TableCell>
                  <TableCell className="text-muted-foreground">{product.lastSale}</TableCell>
                  <TableCell>
                    <Badge variant={product.status === "critical" ? "destructive" : "secondary"} className="text-xs">
                      {product.status === "critical" ? "Crítico" : "Bajo"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <TrendingDown className="h-3 w-3 text-red-500" />
                      <span className="text-xs text-muted-foreground">
                        {product.trend === "down" ? "Bajando" : "Estable"}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90">Generar Orden de Compra</Button>
        </div>
      </CardContent>
    </Card>
  )
}
