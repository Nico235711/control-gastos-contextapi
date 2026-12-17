import { categories } from "@/data/db";
import { useBudgetContext } from "@/hooks/useBudgetContext";
import type { ChangeEvent } from "react";

export function FilterExpense() {
  const { dispatch } = useBudgetContext()
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    dispatch({ type: "SET_SELECTED_CATEGORY" , payload: { id: e.target.value } })
  }
  return (
    <select
      name="filter-expense"
      id="filter-expense"
      className="w-full border border-slate-300 p-2 rounded-md mt-3 bg-white"
      onChange={handleChange}
    >
      <option value="">Seleccione una opción</option>
      {categories.map(category => (
        <option value={category.id} key={category.id}>{category.name}</option>
      ))}
    </select>
  )
}
