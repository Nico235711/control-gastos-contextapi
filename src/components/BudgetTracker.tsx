import { useBudgetContext } from "@/hooks/useBudgetContext"
import { formatCurrency } from "@/utils"
import { CircularProgressbar } from "react-circular-progressbar"
import 'react-circular-progressbar/dist/styles.css';

function BudgetDisplay({ text, value }: { text: string, value: number }) {
  return (
    <p className="text-lg font-bold mt-3 flex gap-5">
      <span className="text-blue-600 basis-32">{text}:</span> 
      <span className="font-normal">{formatCurrency(value)}</span>
    </p>
  )
}

export function BudgetTracker() {
  const { state, dispatch, totalExpenses, remainingBudget } = useBudgetContext()
  const percentage = ((totalExpenses * 100) / state.budget).toFixed(2)
  const resetAppAction = () => dispatch({ type: "RESET_APP" })
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex justify-center">
        <CircularProgressbar
          value={Number(percentage)}
          text={`${percentage}%`}
          className="size-80" 
        />
      </div>
      <div className="flex flex-col items-center">
        <button
          type="button"
          className="bg-pink-600 text-lg text-white py-2 rounded-md w-full disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={state.expenses.length === 0}
          onClick={resetAppAction}
        >
          Resetear App
        </button>
        <div className="w-full">
          <BudgetDisplay text="Presupuesto" value={state.budget} />
          <BudgetDisplay text="Disponible" value={remainingBudget} />
          <BudgetDisplay text="Gastado" value={totalExpenses} />
        </div>
      </div>
    </div>
  )
}
