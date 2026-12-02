import { useMemo } from "react"
import { useApp } from "../context/useApp"
import { formatMonth, getMonthKey } from "../utils/formatDate"

export function useMonthlySummary(monthCount = 6) {
  const { expenses } = useApp()

  return useMemo(() => {
    const now = new Date()
    return Array.from({ length: monthCount }, (_, index) => {
      const monthDate = new Date(
        now.getFullYear(),
        now.getMonth() - (monthCount - index - 1),
        1,
      )
      const monthKey = getMonthKey(monthDate)
      const amountInCents = expenses
        .filter((expense) => expense.date.startsWith(monthKey))
        .reduce((total, expense) => total + expense.amountInCents, 0)

      return {
        monthKey,
        monthLabel: formatMonth(monthKey),
        amountInCents,
      }
    })
  }, [expenses, monthCount])
}
