import type { BudgetSettings, Expense } from "../types"
import { EXPENSE_CATEGORIES } from "../types"

const STORAGE_KEY = "personal-finance-dashboard-v1"

export interface FinanceData {
  expenses: Expense[]
  budget: BudgetSettings
}

export interface FinanceLoadResult extends FinanceData {
  persistenceEnabled: boolean
  storageError: string | null
}

const EMPTY_FINANCE_DATA: FinanceData = {
  expenses: [],
  budget: { monthlyBudgetInCents: 200_000 },
}

function isExpense(value: unknown): value is Expense {
  if (typeof value !== "object" || value === null) return false

  const expense = value as Record<string, unknown>
  const date =
    typeof expense.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(expense.date)
      ? new Date(`${expense.date}T00:00:00.000Z`)
      : null

  return (
    typeof expense.id === "string" &&
    typeof expense.amountInCents === "number" &&
    Number.isSafeInteger(expense.amountInCents) &&
    expense.amountInCents > 0 &&
    EXPENSE_CATEGORIES.some((category) => category === expense.category) &&
    date !== null &&
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === expense.date &&
    typeof expense.description === "string"
  )
}

function isFinanceData(value: unknown): value is FinanceData {
  if (typeof value !== "object" || value === null) return false

  const data = value as Record<string, unknown>
  if (!Array.isArray(data.expenses) || !data.expenses.every(isExpense)) {
    return false
  }
  if (typeof data.budget !== "object" || data.budget === null) return false

  const budget = data.budget as Record<string, unknown>
  return (
    typeof budget.monthlyBudgetInCents === "number" &&
    Number.isSafeInteger(budget.monthlyBudgetInCents) &&
    budget.monthlyBudgetInCents >= 0
  )
}

export function loadFinanceData(): FinanceLoadResult {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) {
      return {
        ...EMPTY_FINANCE_DATA,
        persistenceEnabled: true,
        storageError: null,
      }
    }

    const parsed: unknown = JSON.parse(stored)
    if (!isFinanceData(parsed)) {
      throw new Error("Os dados financeiros guardados têm um formato inválido.")
    }

    return { ...parsed, persistenceEnabled: true, storageError: null }
  } catch (error) {
    console.error("Não foi possível carregar os dados financeiros guardados.", error)
    return {
      ...EMPTY_FINANCE_DATA,
      persistenceEnabled: false,
      storageError:
        "Não foi possível carregar os dados financeiros guardados. As alterações poderão não ser guardadas.",
    }
  }
}

export function saveFinanceData(data: FinanceData): string | null {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return null
  } catch (error) {
    console.error("Não foi possível guardar os dados financeiros.", error)
    return "Não foi possível guardar as alterações neste navegador."
  }
}

export function readStoredFinanceBackup(): string | null {
  return window.localStorage.getItem(STORAGE_KEY)
}

export function clearStoredFinanceData(): string | null {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    return null
  } catch (error) {
    console.error("Não foi possível limpar os dados financeiros guardados.", error)
    return "Não foi possível repor os dados guardados neste navegador."
  }
}
