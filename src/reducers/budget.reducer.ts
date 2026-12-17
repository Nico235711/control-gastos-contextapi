import type { Category, ExpenseDraft, Expenses } from "@/types"

export type BudgetActions = 
  | { type: "ADD_BUDGET", payload: { budget: number }}
  | { type: "SHOW_MODAL" }
  | { type: "CLOSE_MODAL" }
  | { type: "SAVE_EXPENSE", payload: { expense: ExpenseDraft } }
  | { type: "SET_EDITING_ID", payload: { id: Expenses["id"] } }
  | { type: "REMOVE_EXPENSE", payload: { id: Expenses["id"] } }
  | { type: "RESET_APP" }
  | { type: "SET_SELECTED_CATEGORY", payload: { id: Category["id"] } }

export type BudgetState = {
  budget: number
  modal: boolean
  expenses: Expenses[]
  editingId: string
  selectedCategory: string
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
  editingId: "",
  selectedCategory: ""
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
      modal: false,
      editingId: ""
    }
  }
  if (action.type === "SAVE_EXPENSE") {
    let updatedExpenses: Expenses[]
    if (state.editingId) {
      updatedExpenses = state.expenses.map(expense => (
        expense.id === state.editingId
        ? {...expense, ...action.payload.expense}
        : expense
      ))
    } else {
      const newExpense = {
        ...action.payload.expense,
        id: crypto.randomUUID()
      }
      updatedExpenses = [...state.expenses, newExpense]
    }
    return {
      ...state,
      modal: false,
      expenses: updatedExpenses,
      editingId: ""
    }
  }
  if (action.type === "SET_EDITING_ID") {
    return {
      ...state,
      editingId: action.payload.id,
      modal: true
    }
  }
  if (action.type === "REMOVE_EXPENSE") {
    return {
      ...state,
      expenses: state.expenses.filter(expense =>
        expense.id !== action.payload.id
      )
    }
  }
  if (action.type === "RESET_APP") {
    return {
      ...state,
      expenses: [],
      budget: 0,
      selectedCategory: ""
    }
  }
  if (action.type === "SET_SELECTED_CATEGORY") {
    return {
      ...state,
      selectedCategory: action.payload.id
    }
  }
  return state
}