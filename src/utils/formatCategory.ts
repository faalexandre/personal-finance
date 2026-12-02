import type { ExpenseCategory } from "../types"

const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  Housing: "Habitação",
  Food: "Alimentação",
  Transport: "Transporte",
  Utilities: "Serviços",
  Health: "Saúde",
  Shopping: "Compras",
  Entertainment: "Lazer",
  Other: "Outros",
}

export function formatCategory(category: ExpenseCategory): string {
  return CATEGORY_LABELS[category]
}
