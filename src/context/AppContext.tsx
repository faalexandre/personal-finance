import { useEffect, useMemo, useReducer, type ReactNode } from "react"
import type { BudgetSettings, Expense } from "../types/index"
import { loadFinanceData, saveFinanceData, type FinanceData } from "../utils/storage"
import { AppContext, type AppContextValue } from "./app-context"

interface AppState extends FinanceData {
  persistenceEnabled: boolean
  storageError: string | null
}

type AppAction =
  | { type: "expense/add"; expense: Expense }
  | { type: "expense/delete"; id: string }
  | { type: "budget/set"; budget: BudgetSettings }
  | { type: "storage/error"; error: string | null }

function createInitialState(): AppState {
  return loadFinanceData()
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "expense/add":
      return { ...state, expenses: [...state.expenses, action.expense] }
    case "expense/delete":
      return {
        ...state,
        expenses: state.expenses.filter((expense) => expense.id !== action.id),
      }
    case "budget/set":
      return { ...state, budget: action.budget }
    case "storage/error":
      return state.storageError === action.error
        ? state
        : { ...state, storageError: action.error }
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    appReducer,
    undefined,
    createInitialState,
  )

  useEffect(() => {
    if (!state.persistenceEnabled) return

    const error = saveFinanceData({
      expenses: state.expenses,
      budget: state.budget,
    })
    dispatch({ type: "storage/error", error })
  }, [state.budget, state.expenses, state.persistenceEnabled])

  const value = useMemo<AppContextValue>(
    () => ({
      expenses: state.expenses,
      budget: state.budget,
      persistenceEnabled: state.persistenceEnabled,
      storageError: state.storageError,
      addExpense: (expense) =>
        dispatch({
          type: "expense/add",
          expense: { ...expense, id: crypto.randomUUID() },
        }),
      deleteExpense: (id) => dispatch({ type: "expense/delete", id }),
      setBudget: (budget) => dispatch({ type: "budget/set", budget }),
    }),
    [
      state.budget,
      state.expenses,
      state.persistenceEnabled,
      state.storageError,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
