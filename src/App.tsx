import { BudgetForm } from "@/components/BudgetForm";
import { BudgetTracker } from "@/components/BudgetTracker";
import { ExpenseList } from "@/components/ExpenseList";
import ExpenseModal from "@/components/ExpenseModal";
import { FilterExpense } from "@/components/FilterExpense";
import { useBudgetContext } from "@/hooks/useBudgetContext";

export function App() {
  const { state: { budget } } = useBudgetContext()
  const isValidBudget = budget > 0
  return (
    <>
      <header className="bg-blue-600 py-10 px-5">
        <h1 className="text-center font-bold text-white text-4xl">Control de gastos</h1>
      </header>
      <div className="mt-10 max-w-4xl mx-10 md:mx-auto py-10 px-5 bg-white shadow rounded-md">
        {isValidBudget ? <BudgetTracker /> : <BudgetForm />}
      </div>
      {isValidBudget && (
        <main className="max-w-4xl mx-auto px-5">
          <ExpenseModal />
          <FilterExpense />
          <ExpenseList />
        </main>
      )}
    </>
  )
}
