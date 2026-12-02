export const EXPENSE_CATEGORIES = [
  "Housing",
  "Food",
  "Transport",
  "Utilities",
  "Health",
  "Shopping",
  "Entertainment",
  "Other",
] as const

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number]

export interface Expense {
  id: string
  amountInCents: number
  category: ExpenseCategory
  date: string
  description: string
}

export type NewExpense = Omit<Expense, "id">
