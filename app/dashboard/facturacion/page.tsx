/**
 * ============================================================================
 * PÁGINA DE FACTURACIÓN RÁPIDA - LuckFeer
 * ============================================================================
 * Esta página está diseñada específicamente para el rol de cajero.
 * Permite crear facturas sin necesidad de clientes registrados.
 * ============================================================================
 */

import { DashboardLayout } from "@/components/dashboard-layout"
import { CashierBilling } from "@/components/cashier-billing"

export default function FacturacionPage() {
  return (
    <DashboardLayout>
      <CashierBilling />
    </DashboardLayout>
  )
}
