import { budgetReducer, INITIAL_BUDGET_STATE, type BudgetActions, type BudgetState } from '@/reducers/budget.reducer';
import { createContext, useEffect, useReducer, type ActionDispatch, type PropsWithChildren } from 'react';

type BudgetContextProps = {
  state: BudgetState
  dispatch: ActionDispatch<[action: BudgetActions]>
  totalExpenses: number
  remainingBudget: number
};

export const BudgetContext = createContext({} as BudgetContextProps);

export const BudgetProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(budgetReducer, INITIAL_BUDGET_STATE)
  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(state.budget))
  }, [state.budget]);
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(state.expenses))
  }, [state.expenses]);
  const totalExpenses = state.expenses.reduce(
    (accu, expense) => accu + expense.price, 0
  )
  const remainingBudget = state.budget - totalExpenses

  const value = {
    state,
    dispatch,
    totalExpenses,
    remainingBudget
  }
  return (
    <BudgetContext value={value}>
      {children}
    </BudgetContext>
  );
};