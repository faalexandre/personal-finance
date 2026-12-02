export const CURRENCY = "AOA"
const LOCALE = "pt-AO"

export function formatCurrency(amountInCents: number): string {
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
  }).format(amountInCents / 100)
}
