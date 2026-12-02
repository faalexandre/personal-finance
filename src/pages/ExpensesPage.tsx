import { ExpenseForm } from "../components/expenses/ExpenseForm"
import { ExpenseList } from "../components/expenses/ExpenseList"

export function ExpensesPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Despesas
        </h1>
        <p className="mt-2 text-slate-600">
          Registe e consulte as suas despesas.
        </p>
      </header>
      <ExpenseForm />
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Todas as despesas
        </h2>
        <ExpenseList />
      </section>
    </div>
  )
}
