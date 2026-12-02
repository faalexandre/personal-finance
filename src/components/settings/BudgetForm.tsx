import { useState, type FormEvent } from "react"
import { useApp } from "../../context/useApp"
import { formatCurrency } from "../../utils/formatCurrency"
import { parseAmountToCents } from "../../utils/parseAmountToCents"

export function BudgetForm() {
  const { budget, setBudget } = useApp()
  const [amount, setAmount] = useState(
    (budget.monthlyBudgetInCents / 100).toFixed(2),
  )
  const [amountError, setAmountError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const amountInCents = parseAmountToCents(amount)
    if (amountInCents === null) {
      setAmountError("Informe um orçamento válido que possa ser guardado em cêntimos.")
      return
    }

    setBudget({ monthlyBudgetInCents: amountInCents })
    setAmountError(null)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label
          htmlFor="monthly-budget"
          className="block text-sm font-medium text-slate-700"
        >
          Orçamento mensal (AOA)
        </label>
        <input
          id="monthly-budget"
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 shadow-sm focus:border-vermilion-700 focus:outline-none focus:ring-2 focus:ring-vermilion-700 focus:ring-offset-1"
          type="number"
          min="0"
          step="0.01"
          value={amount}
          aria-invalid={amountError !== null}
          aria-describedby={amountError ? "monthly-budget-error" : undefined}
          onChange={(event) => {
            setAmount(event.target.value)
            setAmountError(null)
          }}
          required
        />
        <p className="mt-2 text-sm text-slate-500">
          Orçamento atual: {formatCurrency(budget.monthlyBudgetInCents)}
        </p>
        {amountError && (
          <p
            id="monthly-budget-error"
            className="mt-2 text-sm text-rose-700"
            role="alert"
          >
            {amountError}
          </p>
        )}
      </div>
      <button
        className="min-h-11 rounded-xl bg-vermilion-600 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-vermilion-500 active:bg-vermilion-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion-700 focus-visible:ring-offset-2"
        type="submit"
      >
        Guardar orçamento
      </button>
    </form>
  )
}
