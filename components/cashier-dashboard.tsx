"use client"

/**
 * ============================================================================
 * DASHBOARD DEL CAJERO - LuckFeer
 * ============================================================================
 * Vista simplificada para empleados con rol de cajero.
 * Enfocado únicamente en operaciones de caja y ventas.
 * ============================================================================
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Receipt, Calculator, Clock, ArrowRight, CreditCard, Banknote, TrendingUp } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

// ----------------------------------------------------------------------------
// DATOS MOCK PARA EL DASHBOARD DEL CAJERO
// ----------------------------------------------------------------------------

/**
 * Estadísticas de caja del día
 */
const cashierStats = {
  ventasHoy: 24,
  totalEfectivo: 1850.0,
  totalTarjeta: 980.0,
  ticketPromedio: 117.92,
}

/**
 * Últimas transacciones
 */
const lastTransactions = [
  { id: 1, tipo: "efectivo", monto: 85.0, hora: "14:45", cambio: 15.0 },
  { id: 2, tipo: "tarjeta", monto: 250.0, hora: "14:30", cambio: 0 },
  { id: 3, tipo: "efectivo", monto: 45.5, hora: "14:15", cambio: 4.5 },
  { id: 4, tipo: "efectivo", monto: 120.0, hora: "14:00", cambio: 30.0 },
  { id: 5, tipo: "tarjeta", monto: 180.0, hora: "13:45", cambio: 0 },
]

/**
 * Resumen de formas de pago
 */
const paymentSummary = {
  efectivo: { cantidad: 15, total: 1850.0 },
  tarjeta: { cantidad: 9, total: 980.0 },
}

// ----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------------

export function CashierDashboard() {
  const { user } = useAuth()

  // Calcular total del día
  const totalDia = cashierStats.totalEfectivo + cashierStats.totalTarjeta

  return (
    <div className="space-y-6">
      {/* ------------------------------------------------------------------ */}
      {/* HEADER CON SALUDO */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Panel de Caja</h1>
          <p className="text-muted-foreground">
            Bienvenido, {user?.name.split(" ")[0]} •{" "}
            {new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>
        {/* Botón principal de acción */}
        <Link href="/dashboard/facturacion">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            <Receipt className="h-5 w-5 mr-2" />
            Nueva Factura
          </Button>
        </Link>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* RESUMEN DE CAJA DEL DÍA */}
      {/* ------------------------------------------------------------------ */}
      <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-primary rounded-xl">
                <Calculator className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total en Caja Hoy</p>
                <p className="text-4xl font-bold text-foreground">${totalDia.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center p-3 bg-background/50 rounded-lg">
                <Banknote className="h-5 w-5 text-green-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-foreground">${cashierStats.totalEfectivo.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Efectivo</p>
              </div>
              <div className="text-center p-3 bg-background/50 rounded-lg">
                <CreditCard className="h-5 w-5 text-blue-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-foreground">${cashierStats.totalTarjeta.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Tarjeta</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ------------------------------------------------------------------ */}
      {/* ESTADÍSTICAS RÁPIDAS */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Ventas procesadas */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Receipt className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{cashierStats.ventasHoy}</p>
                <p className="text-xs text-muted-foreground">Ventas hoy</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pagos en efectivo */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <Banknote className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{paymentSummary.efectivo.cantidad}</p>
                <p className="text-xs text-muted-foreground">En efectivo</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pagos con tarjeta */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <CreditCard className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{paymentSummary.tarjeta.cantidad}</p>
                <p className="text-xs text-muted-foreground">Con tarjeta</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ticket promedio */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">${cashierStats.ticketPromedio.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Ticket promedio</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* ÚLTIMAS TRANSACCIONES Y ACCIONES */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Últimas transacciones */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Últimas Transacciones
            </CardTitle>
            <CardDescription>Historial de ventas procesadas hoy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lastTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    {transaction.tipo === "efectivo" ? (
                      <div className="p-2 bg-green-500/10 rounded-lg">
                        <Banknote className="h-4 w-4 text-green-500" />
                      </div>
                    ) : (
                      <div className="p-2 bg-blue-500/10 rounded-lg">
                        <CreditCard className="h-4 w-4 text-blue-500" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-foreground capitalize">{transaction.tipo}</p>
                      <p className="text-xs text-muted-foreground">{transaction.hora}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">${transaction.monto.toFixed(2)}</p>
                    {transaction.cambio > 0 && (
                      <p className="text-xs text-muted-foreground">Cambio: ${transaction.cambio.toFixed(2)}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Panel de acciones */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Acciones de Caja</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Acción principal: Nueva factura */}
            <Link href="/dashboard/facturacion" className="block">
              <Button className="w-full justify-between bg-primary hover:bg-primary/90">
                <span className="flex items-center gap-2">
                  <Receipt className="h-4 w-4" />
                  Nueva Factura
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>

            {/* Información de turno */}
            <Card className="bg-muted/50 border-0">
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Tu turno inició a las</p>
                  <p className="text-xl font-bold text-foreground">08:00 AM</p>
                  <p className="text-xs text-muted-foreground mt-2">Tiempo activo: 6h 45min</p>
                </div>
              </CardContent>
            </Card>

            {/* Resumen rápido */}
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
              <p className="text-sm font-medium text-foreground mb-2">Resumen de tu turno:</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Ventas:</span>
                  <span className="font-medium text-foreground">{cashierStats.ventasHoy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total:</span>
                  <span className="font-medium text-green-500">${totalDia.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
