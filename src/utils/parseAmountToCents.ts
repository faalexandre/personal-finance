export function parseAmountToCents(value: string): number | null {
  const match = /^(\d+)(?:\.(\d+))?$/.exec(value.trim())
  if (!match) return null

  const fraction = (match[2] ?? "").padEnd(3, "0")
  const cents = Number(`${match[1]}${fraction.slice(0, 2)}`)
  if (!Number.isSafeInteger(cents)) return null

  const roundedCents = cents + Number(fraction[2] >= "5")
  return Number.isSafeInteger(roundedCents) ? roundedCents : null
}
