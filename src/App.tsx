import { BudgetForm } from "@/components/BudgetForm";
import { BudgetTracker } from "@/components/BudgetTracker";
import { useBudgetContext } from "@/hooks/useBudgetContext";

export function App() {
  const { state } = useBudgetContext()
  return (
    <>
      <header className="bg-blue-600 py-10 px-5">
        <h1 className="text-center font-bold text-white text-4xl">Control de gastos</h1>
      </header>
      <div className="mt-10 max-w-4xl mx-auto p-10 bg-white shadow rounded-md">
        {state.budget > 0 ? <BudgetTracker /> : <BudgetForm />}
      </div>
    </>
  )
}
