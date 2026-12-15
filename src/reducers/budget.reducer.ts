export type BudgetActions = 
  | { type: "ADD_BUDGET", payload: { budget: number }}

export type BudgetState = {
  budget: number
}

function getLocaStorageBudget() {
  const budgetLS = localStorage.getItem("budget")
  return budgetLS ? JSON.parse(budgetLS) : 0
}

export const INITIAL_BUDGET_STATE: BudgetState = {
  budget: getLocaStorageBudget()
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
  return state
}