import type { ExpenseDraft, Expenses } from "@/types"

export type BudgetActions = 
  | { type: "ADD_BUDGET", payload: { budget: number }}
  | { type: "SHOW_MODAL" }
  | { type: "CLOSE_MODAL" }
  | { type: "SAVE_EXPENSE", payload: { expense: ExpenseDraft } }
  | { type: "SET_EDITING_ID", payload: { id: Expenses["id"] } }

export type BudgetState = {
  budget: number
  modal: boolean
  expenses: Expenses[]
  editingId: string
}

function getLocaStorageBudget() {
  const budgetLS = localStorage.getItem("budget")
  return budgetLS ? JSON.parse(budgetLS) : 0
}

function getLocaStorageExpenses() {
  const expensesLS = localStorage.getItem("expenses")
  return expensesLS ? JSON.parse(expensesLS) : []
}

export const INITIAL_BUDGET_STATE: BudgetState = {
  budget: getLocaStorageBudget(),
  modal: false,
  expenses: getLocaStorageExpenses(),
  editingId: ""
}

export function budgetReducer(
  state: BudgetState = INITIAL_BUDGET_STATE,
  action: BudgetActions
) {
  if (action.type === "ADD_BUDGET") {
    return {
      ...state,
      budget: action.payload.budget
    }
  }
  if (action.type === "SHOW_MODAL") {
    return {
      ...state,
      modal: true
    }
  }
  if (action.type === "CLOSE_MODAL") {
    return {
      ...state,
      modal: false
    }
  }
  if (action.type === "SAVE_EXPENSE") {
    let updatedExpenses: Expenses[]
    const newExpense = {
      ...action.payload.expense,
      id: crypto.randomUUID()
    }
    updatedExpenses = [...state.expenses, newExpense]
    return {
      ...state,
      modal: false,
      expenses: updatedExpenses
    }
  }
  if (action.type ==="SET_EDITING_ID") {
    return {
      ...state,
      editing: action.payload.id
    }
  }
  return state
}