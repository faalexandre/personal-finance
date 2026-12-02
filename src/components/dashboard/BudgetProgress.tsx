import type { CSSProperties } from "react"
import { formatCurrency } from "../../utils/formatCurrency"

interface BudgetProgressProps {
  totalSpentInCents: number
  monthlyBudgetInCents: number
}

export function BudgetProgress({
  totalSpentInCents,
  monthlyBudgetInCents,
}: BudgetProgressProps) {
  if (monthlyBudgetInCents <= 0) {
    return (
      <section className="dashboard-panel bg-white p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Utilização do orçamento
        </h2>
        <p className="mt-4 text-sm text-slate-600">
          Defina um orçamento nas Definições para acompanhar a sua utilização.
        </p>
      </section>
    )
  }

  const percentage = (totalSpentInCents / monthlyBudgetInCents) * 100
  const progressValue = Math.max(0, Math.min(percentage, 100))
  const progressScale = progressValue / 100
  const progressStyle = {
    "--progress-scale": progressScale,
    transform: `scaleX(${progressScale})`,
  } as CSSProperties
  const progressColor =
    percentage < 75
      ? "bg-emerald-500"
      : percentage <= 90
        ? "bg-amber-400"
        : "bg-rose-500"
  const statusColor =
    percentage < 75
      ? "text-emerald-700"
      : percentage <= 90
        ? "text-amber-700"
        : "text-rose-700"

  return (
    <section className="dashboard-panel bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Utilização do orçamento
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {formatCurrency(totalSpentInCents)} de{" "}
            {formatCurrency(monthlyBudgetInCents)}
          </p>
        </div>
        <span className="text-xl font-bold tabular-nums text-slate-900">
          {Math.round(percentage)}%
        </span>
      </div>
      <div
        className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label="Percentagem do orçamento utilizado"
        aria-valuenow={Math.round(progressValue)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span
          key={progressScale}
          className={`dashboard-progress-fill block h-full origin-left rounded-full ${progressColor}`}
          style={progressStyle}
        />
      </div>
      <p className={`mt-2 text-sm font-medium ${statusColor}`}>
        {percentage > 90
          ? "Mais de 90% do orçamento utilizado"
          : percentage >= 75
            ? "Entre 75% e 90% do orçamento utilizado"
            : "Menos de 75% do orçamento utilizado"}
      </p>
    </section>
  )
}
