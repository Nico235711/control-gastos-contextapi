import { categories } from "@/data/db"
import { useBudgetContext } from "@/hooks/useBudgetContext"
import type { Category } from "@/types"
import { capitalizeText, formatCurrency, formatDate } from "@/utils"
import { TrashIcon } from "@heroicons/react/24/solid"
import { PencilSquareIcon } from "@heroicons/react/24/solid"

export function ExpenseList() {
  const { state, dispatch } = useBudgetContext()
  const categoryIcon = (id: Category["id"]) => categories.filter(category => 
    category.id === id
  )[0]
  const filteredExpenses = state.selectedCategory
    ? state.expenses.filter(expense => expense.category === state.selectedCategory)
    : state.expenses
  return (
    <>
      <h2 className="py-5 text-center text-2xl font-bold">Mis Gastos</h2>
      {filteredExpenses.length > 0 ? (
        <div className="max-h-150 overflow-y-auto">
          {filteredExpenses.map(expense => {
            const editExpenseAction = () => dispatch({ 
              type: "SET_EDITING_ID", payload: { id: expense.id }
            })
            const removeExpenseAction = () => dispatch({ 
              type: "REMOVE_EXPENSE", payload: { id: expense.id }
            })
            const icon = categoryIcon(expense.category)
            return (
              <div
                key={expense.id}
                className="mb-5 bg-white shadow rounded-md p-5 flex gap-5 items-center justify-between"
              >
                <div className="flex items-center gap-5">
                  <div className="size-16">
                    <img src={`/icono_${icon.icon}.svg`} alt={`Icono del gasto`} />
                  </div>
                  <div>
                    <p className="text-lg font-bold">{capitalizeText(expense.name)}</p>
                    <p className="text-lg">{formatCurrency(expense.price)}</p>
                    <p className="text-slate-400">{formatDate(expense.date)}</p>
                  </div>
                </div>
                <div>
                  <button type="button"  onClick={editExpenseAction}>
                    <PencilSquareIcon className="size-8 text-green-600 hover:text-green-700 transition-all" />
                  </button>
                  <button type="button" onClick={removeExpenseAction}>
                    <TrashIcon className="size-8 text-red-600 hover:text-red-700 transition-all" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <p className="text-center text-lg mb-5">No hay gastos</p>
      )}
    </>
  )
}
