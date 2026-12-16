import { budgetReducer, INITIAL_BUDGET_STATE, type BudgetActions, type BudgetState } from '@/reducers/budget.reducer';
import { createContext, useEffect, useReducer, type ActionDispatch, type PropsWithChildren } from 'react';

type BudgetContextProps = {
  state: BudgetState
  dispatch: ActionDispatch<[action: BudgetActions]>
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

  const value = {
    state,
    dispatch
  }
  return (
    <BudgetContext value={value}>
      {children}
    </BudgetContext>
  );
};