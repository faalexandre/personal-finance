const LOCALE = "pt-AO"

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat(LOCALE, {
    dateStyle: "medium",
  }).format(new Date(`${date}T00:00:00`))
}

export function getMonthKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  return `${date.getFullYear()}-${month}`
}

export function formatMonth(monthKey: string): string {
  return new Intl.DateTimeFormat(LOCALE, {
    month: "short",
    year: "numeric",
  }).format(new Date(`${monthKey}-01T00:00:00`))
}
