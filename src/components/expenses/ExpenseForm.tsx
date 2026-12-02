import { useState, type FormEvent } from "react"
import { useApp } from "../../context/useApp"
import { EXPENSE_CATEGORIES, type ExpenseCategory } from "../../types"
import { formatCategory } from "../../utils/formatCategory"
import { parseAmountToCents } from "../../utils/parseAmountToCents"

function getTodayDateValue(): string {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, "0")
  const day = String(today.getDate()).padStart(2, "0")
  return `${today.getFullYear()}-${month}-${day}`
}

export function ExpenseForm() {
  const { addExpense } = useApp()
  const [amount, setAmount] = useState("")
  const [amountError, setAmountError] = useState<string | null>(null)
  const [category, setCategory] = useState<ExpenseCategory>("Food")
  const [date, setDate] = useState(getTodayDateValue)
  const [description, setDescription] = useState("")
  const [descriptionError, setDescriptionError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const amountInCents = parseAmountToCents(amount)
    const trimmedDescription = description.trim()

    if (amountInCents === null || amountInCents <= 0) {
      setAmountError("Informe um valor válido que possa ser guardado em cêntimos.")
      return
    }
    if (!trimmedDescription) {
      setDescriptionError("Informe uma descrição para a despesa.")
      return
    }

    addExpense({
      amountInCents,
      category,
      date,
      description: trimmedDescription,
    })
    setAmount("")
    setAmountError(null)
    setCategory("Food")
    setDate(getTodayDateValue())
    setDescription("")
    setDescriptionError(null)
  }

  const inputClassName =
    "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm focus:border-vermilion-700 focus:outline-none focus:ring-2 focus:ring-vermilion-700 focus:ring-offset-1"

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold">Adicionar uma despesa</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Valor (AOA)
          <input
            id="expense-amount"
            className={inputClassName}
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            aria-invalid={amountError !== null}
            aria-describedby={amountError ? "expense-amount-error" : undefined}
            onChange={(event) => {
              setAmount(event.target.value)
              setAmountError(null)
            }}
            placeholder="0.00"
            required
          />
          {amountError && (
            <span
              id="expense-amount-error"
              className="mt-1 block text-sm text-rose-700"
              role="alert"
            >
              {amountError}
            </span>
          )}
        </label>
        <label className="text-sm font-medium text-slate-700">
          Categoria
          <select
            className={inputClassName}
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as ExpenseCategory)
            }
          >
            {EXPENSE_CATEGORIES.map((expenseCategory) => (
              <option key={expenseCategory} value={expenseCategory}>
                {formatCategory(expenseCategory)}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">
          Data
          <input
            className={inputClassName}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">
          Descrição
          <input
            className={inputClassName}
            type="text"
            value={description}
            aria-invalid={descriptionError !== null}
            aria-describedby={
              descriptionError ? "expense-description-error" : undefined
            }
            onChange={(event) => {
              setDescription(event.target.value)
              setDescriptionError(null)
            }}
            placeholder="Em que consistiu esta despesa?"
            maxLength={120}
            required
          />
          {descriptionError && (
            <span
              id="expense-description-error"
              className="mt-1 block text-sm text-rose-700"
              role="alert"
            >
              {descriptionError}
            </span>
          )}
        </label>
      </div>
      <button
        className="min-h-11 rounded-xl bg-vermilion-600 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-vermilion-500 active:bg-vermilion-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion-700 focus-visible:ring-offset-2"
        type="submit"
      >
        Adicionar despesa
      </button>
    </form>
  )
}
