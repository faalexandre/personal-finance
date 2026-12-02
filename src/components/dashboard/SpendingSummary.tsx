import type { CSSProperties } from "react"
import { formatCurrency } from "../../utils/formatCurrency"

interface SpendingSummaryProps {
  totalSpentInCents: number
  monthlyBudgetInCents: number
}

export function SpendingSummary({
  totalSpentInCents,
  monthlyBudgetInCents,
}: SpendingSummaryProps) {
  const remainingInCents = monthlyBudgetInCents - totalSpentInCents
  const remainingPercentage =
    monthlyBudgetInCents > 0
      ? Math.max(
          0,
          Math.min((remainingInCents / monthlyBudgetInCents) * 100, 100),
        )
      : 0
  const remainingProgressScale = remainingPercentage / 100
  const remainingProgressStyle = {
    "--progress-scale": remainingProgressScale,
    transform: `scaleX(${remainingProgressScale})`,
  } as CSSProperties

  return (
    <section className="dashboard-panel bg-vermilion-50 p-5 text-slate-900 sm:p-6">
      <h2 className="text-xl font-semibold tracking-tight">
        Resumo de despesas
      </h2>
      <p className="mt-5 text-sm text-slate-600">Total gasto este mês</p>
      <p className="mt-1 text-4xl font-bold tracking-tight tabular-nums">
        {formatCurrency(totalSpentInCents)}
      </p>
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-slate-600">
          Orçamento restante
        </span>
        <span
          className={`text-lg font-semibold tabular-nums ${
            remainingInCents < 0 ? "text-rose-600" : "text-vermilion-800"
          }`}
        >
          {formatCurrency(remainingInCents)}
        </span>
      </div>
      <div
        className="mt-3 h-2.5 overflow-hidden rounded-full bg-vermilion-100"
        role="progressbar"
        aria-label="Percentagem do orçamento ainda disponível"
        aria-valuenow={Math.round(remainingPercentage)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span
          key={remainingProgressScale}
          className="dashboard-progress-fill block h-full origin-left rounded-full bg-vermilion-600"
          style={remainingProgressStyle}
        />
      </div>
    </section>
  )
}
