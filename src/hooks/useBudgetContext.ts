import { BudgetContext } from "@/context/budgetContext"
import { useContext } from "react"

export const useBudgetContext = () => {
  const context = useContext(BudgetContext)
  if (!context) {
    throw new Error("App must be used within a BudgetContext");
  }
  return context
}
