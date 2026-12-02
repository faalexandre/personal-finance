import { useApp } from "../../context/useApp"
import type { Expense } from "../../types"
import { formatCurrency } from "../../utils/formatCurrency"
import { formatDate } from "../../utils/formatDate"
import { formatCategory } from "../../utils/formatCategory"

export function ExpenseRow({ expense }: { expense: Expense }) {
  const { deleteExpense } = useApp()

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="break-words font-medium text-slate-900">
          {expense.description}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-vermilion-50 px-3 py-1 text-xs font-medium text-vermilion-800">
            {formatCategory(expense.category)}
          </span>
          <span className="text-sm text-slate-500">
            {formatDate(expense.date)}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <p className="font-semibold tabular-nums text-slate-900">
          {formatCurrency(expense.amountInCents)}
        </p>
        <button
          className="min-h-11 rounded-lg px-3 py-2 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2"
          type="button"
          aria-label={`Eliminar ${expense.description}`}
          onClick={() => deleteExpense(expense.id)}
        >
          Eliminar
        </button>
      </div>
    </li>
  )
}
