"use client"

/**
 * ============================================================================
 * DASHBOARD DEL EMPLEADO (VENDEDOR) - LuckFeer
 * ============================================================================
 * Vista personalizada para empleados con rol de vendedor.
 * Muestra información relevante para realizar ventas y atender clientes.
 * ============================================================================
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  Clock,
  Target,
  DollarSign,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

// ----------------------------------------------------------------------------
// DATOS MOCK PARA EL DASHBOARD DEL VENDEDOR
// ----------------------------------------------------------------------------

/**
 * Estadísticas del día para el vendedor
 */
const todayStats = {
  ventasRealizadas: 8,
  metaDiaria: 15,
  totalVendido: 1250.0,
  clientesAtendidos: 12,
}

/**
 * Ventas recientes del vendedor
 */
const recentSales = [
  { id: 1, cliente: "Juan Pérez", total: 150.0, hora: "10:30", productos: 3 },
  { id: 2, cliente: "María García", total: 85.5, hora: "11:15", productos: 2 },
  { id: 3, cliente: "Carlos López", total: 320.0, hora: "12:00", productos: 5 },
  { id: 4, cliente: "Ana Martínez", total: 45.0, hora: "14:30", productos: 1 },
]

/**
 * Productos populares del día
 */
const popularProducts = [
  { nombre: "Martillo Stanley", vendidos: 12, stock: 25 },
  { nombre: "Cinta Métrica 5m", vendidos: 8, stock: 15 },
  { nombre: "Destornillador Phillips", vendidos: 6, stock: 30 },
  { nombre: 'Llave Inglesa 10"', vendidos: 5, stock: 8 },
]

// ----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------------

export function EmployeeDashboard() {
  const { user } = useAuth()

  // Calcular porcentaje de meta cumplida
  const metaPercentage = Math.round((todayStats.ventasRealizadas / todayStats.metaDiaria) * 100)

  return (
    <div className="space-y-6">
      {/* ------------------------------------------------------------------ */}
      {/* HEADER CON SALUDO PERSONALIZADO */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">¡Hola, {user?.name.split(" ")[0]}!</h1>
          <p className="text-muted-foreground">
            Panel de vendedor -{" "}
            {new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>
        {/* Botón de acción rápida */}
        <Link href="/dashboard/ventas">
          <Button className="bg-primary hover:bg-primary/90">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Nueva Venta
          </Button>
        </Link>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* ESTADÍSTICAS DEL DÍA */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Ventas del día */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <ShoppingCart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{todayStats.ventasRealizadas}</p>
                <p className="text-xs text-muted-foreground">Ventas hoy</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total vendido */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <DollarSign className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">${todayStats.totalVendido.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Total vendido</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Clientes atendidos */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Users className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{todayStats.clientesAtendidos}</p>
                <p className="text-xs text-muted-foreground">Clientes atendidos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meta diaria */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{metaPercentage}%</p>
                <p className="text-xs text-muted-foreground">Meta cumplida</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* PROGRESO DE META Y ACCIONES RÁPIDAS */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progreso de meta diaria */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Progreso de Meta Diaria
            </CardTitle>
            <CardDescription>
              {todayStats.ventasRealizadas} de {todayStats.metaDiaria} ventas completadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Barra de progreso */}
            <div className="space-y-3">
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(metaPercentage, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {metaPercentage >= 100 ? (
                    <span className="flex items-center gap-1 text-green-500">
                      <CheckCircle2 className="h-4 w-4" />
                      ¡Meta cumplida!
                    </span>
                  ) : (
                    `Faltan ${todayStats.metaDiaria - todayStats.ventasRealizadas} ventas`
                  )}
                </span>
                <span className="font-medium text-foreground">{metaPercentage}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Acciones rápidas */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard/ventas" className="block">
              <Button variant="outline" className="w-full justify-between bg-transparent">
                <span className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Nueva Venta
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard/productos" className="block">
              <Button variant="outline" className="w-full justify-between bg-transparent">
                <span className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Ver Productos
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard/clientes" className="block">
              <Button variant="outline" className="w-full justify-between bg-transparent">
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Ver Clientes
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* VENTAS RECIENTES Y PRODUCTOS POPULARES */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mis ventas recientes */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Mis Ventas de Hoy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentSales.map((sale) => (
                <div key={sale.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{sale.cliente}</p>
                    <p className="text-xs text-muted-foreground">
                      {sale.productos} productos • {sale.hora}
                    </p>
                  </div>
                  <span className="font-bold text-green-500">${sale.total.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Productos más vendidos hoy */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Productos Más Vendidos Hoy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {popularProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-6 h-6 bg-primary/10 text-primary text-xs font-bold rounded-full">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{product.nombre}</p>
                      <p className="text-xs text-muted-foreground">{product.vendidos} vendidos</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${product.stock < 10 ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"}`}
                  >
                    Stock: {product.stock}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
