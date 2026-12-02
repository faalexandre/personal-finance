import { useMemo } from "react"
import { useApp } from "../context/useApp"
import { EXPENSE_CATEGORIES, type ExpenseCategory } from "../types"
import { formatMonth, getMonthKey } from "../utils/formatDate"

export function useExpenseTotals() {
  const { expenses } = useApp()
  const monthKey = getMonthKey(new Date())

  return useMemo(() => {
    let totalInCents = 0
    const categoryTotals = new Map<ExpenseCategory, number>(
      EXPENSE_CATEGORIES.map((category) => [category, 0]),
    )

    for (const expense of expenses) {
      if (!expense.date.startsWith(monthKey)) continue
      totalInCents += expense.amountInCents
      categoryTotals.set(
        expense.category,
        (categoryTotals.get(expense.category) ?? 0) + expense.amountInCents,
      )
    }

    return {
      monthKey,
      monthLabel: formatMonth(monthKey),
      totalInCents,
      byCategory: EXPENSE_CATEGORIES.map((category) => ({
        category,
        amountInCents: categoryTotals.get(category) ?? 0,
      })),
    }
  }, [expenses, monthKey])
}
