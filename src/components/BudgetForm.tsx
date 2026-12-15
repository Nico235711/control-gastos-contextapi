import { useBudgetContext } from "@/hooks/useBudgetContext"
import { useState, type SubmitEvent } from "react"

export function BudgetForm() {
  const [budget, setBudget] = useState(0)
  const { dispatch } = useBudgetContext()
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    dispatch({ type: "ADD_BUDGET", payload: { budget }})
  }
  const isValidBudget = budget > 0
  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-5">
        <label htmlFor="budget" className="text-lg font-bold text-center"> Definir Presupuesto</label>
        <input
          type="number"
          name="budget"
          id="budget"
          className="w-full border border-slate-300 p-1 rounded-md text-center text-lg"
          value={budget}
          onChange={e => setBudget(+e.target.value)} 
        />
      </div>
      <button
        type="submit"
        className="w-full text-white py-2 bg-blue-800 text-lg uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!isValidBudget}
      >Guardar</button>
    </form>
  )
}
