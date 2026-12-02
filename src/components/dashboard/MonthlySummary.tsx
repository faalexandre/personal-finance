import { useMonthlySummary } from "../../hooks/useMonthlySummary"
import { formatCurrency } from "../../utils/formatCurrency"

export function MonthlySummary() {
  const months = useMonthlySummary()

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Resumo mensal
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Despesas dos últimos seis meses
      </p>
      <ul className="mt-4 divide-y divide-slate-100">
        {months.map((month) => (
          <li
            key={month.monthKey}
            className="flex items-center justify-between gap-4 py-3 text-sm"
          >
            <span className="text-slate-600">{month.monthLabel}</span>
            <span className="font-medium tabular-nums text-slate-900">
              {formatCurrency(month.amountInCents)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
