import { useApp } from "../../context/useApp"
import { ExpenseRow } from "./ExpenseRow"

export function ExpenseList() {
  const { expenses } = useApp()
  const sortedExpenses = [...expenses].sort(
    (first, second) =>
      second.date.localeCompare(first.date) ||
      second.id.localeCompare(first.id),
  )

  if (sortedExpenses.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
        Ainda não existem despesas. Adicione a primeira acima.
      </p>
    )
  }

  return (
    <ul className="space-y-3" aria-label="Despesas">
      {sortedExpenses.map((expense) => (
        <ExpenseRow key={expense.id} expense={expense} />
      ))}
    </ul>
  )
}
