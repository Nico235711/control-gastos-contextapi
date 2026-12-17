import { Fragment, useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { useBudgetContext } from "@/hooks/useBudgetContext";
import { categories } from "@/data/db";
import type { ExpenseDraft } from "@/types";
import { AlertMessage } from "@/components/AlertMessage";

const INITIAL_EXPENSE: ExpenseDraft = {
  name: "",
  category: "",
  price: 0,
  date: ""
}

function ExpenseForm() {
  const { state, dispatch, remainingBudget } = useBudgetContext()
  const [error, setError] = useState("")
  const [expense, setExpense] = useState(INITIAL_EXPENSE)
  useEffect(() => {
    if (state.editingId) {
      const selectedExpense = state.expenses.find(expense => expense.id === state.editingId)
      console.log({selectedExpense});
      if (selectedExpense) setExpense(selectedExpense)
    }
  }, [state.editingId]);
  const handleChange = (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const isNumberField = ["price"].includes(e.target.id)
    setExpense({
      ...expense,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value
    })
  }
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (Object.values(expense).includes("")) {
      setError("Todos los campos son obligatorios")
      setTimeout(() => {
        setError("")
      }, 1500);
      return
    }
    const originalExpense = state.expenses.find(expense =>
      expense.id === state.editingId
    )
    const availableBudget = remainingBudget + (originalExpense?.price ?? 0)
    if (availableBudget < expense.price) {
      setError("Fondo insuficientes para realizar este gasto")
      setTimeout(() => {
        setError("")
      }, 1500);
      return
    }
    dispatch({ type: "SAVE_EXPENSE", payload: { expense }})
  }
  const disabledPreviuosDate = () => {
    const date = new Date()
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    return `${year}-${month}-${day}`
  }
  const textLegend = `${state.editingId ? "Editar" : "Nuevo"} Gasto`
  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <legend className="font-bold uppercase text-3xl text-center border-b-4 border-b-blue-600 pb-2">{textLegend}</legend>
      {error && <AlertMessage>{error}</AlertMessage>}
      <div className="flex flex-col gap-2">
        <label className="font-bold text-lg" htmlFor="name">Nombre</label>
        <input
          className="w-full border border-slate-300 p-2 rounded-md"
          type="text"
          name="name"
          id="name" 
          placeholder="Ej: Comida, Ocio, etc."
          value={expense.name}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-bold text-lg" htmlFor="category">Categoría</label>
        <select
          name="category"
          id="category"
          className="w-full border border-slate-300 p-2 rounded-md"
          value={expense.category}
          onChange={handleChange}
        >
          <option value="">Seleccione una opción</option>
          {categories.map(category => (
            <option value={category.id} key={category.id}>{category.name}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-bold text-lg" htmlFor="price">Precio</label>
        <input
          className="w-full border border-slate-300 p-2 rounded-md"
          type="number"
          name="price"
          id="price" 
          value={expense.price}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-bold text-lg" htmlFor="date">Fecha</label>
        <input
          className="w-full border border-slate-300 p-2 rounded-md"
          type="date"
          name="date"
          id="date" 
          value={expense.date}
          onChange={handleChange}
          min={disabledPreviuosDate()}
        />
      </div>
      <button type="submit" className="w-full uppercase text-white text-lg py-2 bg-blue-600 hover:bg-blue-700 transition-all cursor-pointer">Guardar</button>
    </form>
  )
}

export default function ExpenseModal() {
  const { state: { modal }, dispatch } = useBudgetContext()
  const showModalAction = () => dispatch({ type: "SHOW_MODAL" })
  const closeModalAction = () => dispatch({ type: "CLOSE_MODAL" })
  return (
    <>
      <div className="fixed right-5 bottom-5 flex items-center justify-center">
        <button type="button" onClick={showModalAction} className="cursor-pointer">
          <PlusCircleIcon className="w-16 h-16 text-blue-600 rounded-full" />
        </button>
      </div>

      <Transition appear show={modal} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModalAction}>
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" />
          </TransitionChild>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <TransitionChild
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <DialogPanel className="w-full max-w-3xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <ExpenseForm />
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
