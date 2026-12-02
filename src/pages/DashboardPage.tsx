import { lazy, Suspense } from "react"
import { useApp } from "../context/useApp"
import { formatCategory } from "../utils/formatCategory"
import { useExpenseTotals } from "../hooks/useExpenseTotals"

import { BudgetProgress } from "../components/dashboard/BudgetProgress"
import { SpendingSummary } from "../components/dashboard/SpendingSummary"

const CategoryBreakdown = lazy(
  () => import("../components/dashboard/CategoryBreakdown"),
)

export function DashboardPage() {
  const { budget } = useApp()
  const { monthLabel, totalInCents, byCategory } = useExpenseTotals()
  const categorySpending = byCategory.map(({ category, amountInCents }) => ({
    category: formatCategory(category),
    amountInCents,
  }))

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Painel
        </h1>
        <p className="mt-2 text-slate-600">
          Resumo das suas despesas de {monthLabel}.
        </p>
      </header>

      <section
        className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"
        aria-label="Resumo mensal das despesas"
      >
        <SpendingSummary
          totalSpentInCents={totalInCents}
          monthlyBudgetInCents={budget.monthlyBudgetInCents}
        />
        <BudgetProgress
          totalSpentInCents={totalInCents}
          monthlyBudgetInCents={budget.monthlyBudgetInCents}
        />
      </section>

      <Suspense
        fallback={
          <p className="dashboard-panel bg-white p-5 text-sm text-slate-500">
            A carregar o gráfico de despesas…
          </p>
        }
      >
        <CategoryBreakdown
          data={categorySpending}
          hasSpending={totalInCents > 0}
        />
      </Suspense>
    </div>
  )
}
