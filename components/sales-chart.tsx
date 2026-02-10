"use client"

/**
 * Componente SalesChart - Grafico de Ventas por Dia
 * Muestra la evolucion de ventas con un grafico de area
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { TrendingUp } from "lucide-react"

/** Datos de ventas de los ultimos 15 dias */
const salesData = [
  { date: "01 Ene", sales: 1200, orders: 12 },
  { date: "02 Ene", sales: 1800, orders: 18 },
  { date: "03 Ene", sales: 1500, orders: 15 },
  { date: "04 Ene", sales: 2200, orders: 22 },
  { date: "05 Ene", sales: 1900, orders: 19 },
  { date: "06 Ene", sales: 2800, orders: 28 },
  { date: "07 Ene", sales: 2400, orders: 24 },
  { date: "08 Ene", sales: 3200, orders: 32 },
  { date: "09 Ene", sales: 2900, orders: 29 },
  { date: "10 Ene", sales: 3500, orders: 35 },
  { date: "11 Ene", sales: 3100, orders: 31 },
  { date: "12 Ene", sales: 3800, orders: 38 },
  { date: "13 Ene", sales: 3400, orders: 34 },
  { date: "14 Ene", sales: 4200, orders: 42 },
  { date: "15 Ene", sales: 3900, orders: 39 },
]

/** Tooltip personalizado para el grafico */
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border/50 bg-background p-3 shadow-xl">
        <p className="font-medium text-foreground mb-1">{label}</p>
        <p className="text-sm text-muted-foreground">
          Ventas: <span className="font-semibold text-[#ff6b35]">${payload[0].value.toLocaleString()}</span>
        </p>
      </div>
    )
  }
  return null
}

export function SalesChart() {
  /** Calcula el total y promedio de ventas */
  const totalSales = salesData.reduce((sum, day) => sum + day.sales, 0)
  const avgSales = Math.round(totalSales / salesData.length)

  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-foreground">Ventas por Día</CardTitle>
            <CardDescription className="text-muted-foreground">
              Evolución de las ventas en los últimos 15 días
            </CardDescription>
          </div>
          {/* Indicador de tendencia */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span className="text-sm font-semibold text-green-500">+12.5%</span>
          </div>
        </div>
        {/* Metricas totales */}
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-[#ff6b35]">${totalSales.toLocaleString()}</span>
          <span className="text-sm text-muted-foreground">Promedio: ${avgSales.toLocaleString()}/día</span>
        </div>
      </CardHeader>
      <CardContent>
        {/* Contenedor del grafico */}
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              {/* Degradado para el area */}
              <defs>
                <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ff6b35" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              {/* Lineas de la cuadricula */}
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              {/* Eje X - Fechas */}
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                dy={10}
              />
              {/* Eje Y - Valores en dolares */}
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
                dx={-10}
              />
              {/* Tooltip personalizado */}
              <Tooltip
                cursor={{ stroke: "#ff6b35", strokeWidth: 2, strokeDasharray: "5 5" }}
                content={<CustomTooltip />}
              />
              {/* Area del grafico */}
              <Area
                dataKey="sales"
                type="monotone"
                fill="url(#fillSales)"
                fillOpacity={1}
                stroke="#ff6b35"
                strokeWidth={3}
                dot={{
                  fill: "#ff6b35",
                  strokeWidth: 2,
                  r: 4,
                  stroke: "#fff",
                }}
                activeDot={{
                  r: 6,
                  fill: "#ff6b35",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
