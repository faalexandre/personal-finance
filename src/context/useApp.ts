import { useContext } from "react"
import { AppContext } from "./app-context"

export function useApp() {
  const context = useContext(AppContext)
  if (context === null) {
    throw new Error("useApp tem de ser utilizado dentro de um AppProvider.")
  }
  return context
}
