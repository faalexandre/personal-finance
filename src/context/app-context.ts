import { createContext } from "react"
import type { BudgetSettings, NewExpense } from "../types/index"
import type { FinanceData } from "../utils/storage"

export interface AppContextValue extends FinanceData {
  persistenceEnabled: boolean
  storageError: string | null
  addExpense: (expense: NewExpense) => void
  deleteExpense: (id: string) => void
  setBudget: (budget: BudgetSettings) => void
}

export const AppContext = createContext<AppContextValue | null>(null)
