import { useBudgetContext } from "@/hooks/useBudgetContext"
import { formatCurrency } from "@/utils"

function BudgetDisplay({ text, value }: { text: string, value: number }) {
  return (
    <p className="text-lg font-bold mt-3 flex gap-5">
      <span className="text-blue-600 basis-32">{text}:</span> 
      <span className="font-normal">{formatCurrency(value)}</span>
    </p>
  )
}

export function BudgetTracker() {
  const { state } = useBudgetContext()
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex justify-center">
        <img src="/grafico.jpg" alt="Grafica de gastos" />
      </div>
      <div className="flex flex-col items-center">
        <button type="button" className="bg-pink-600 text-lg text-white py-2 rounded-md w-full">
          Resetear App
        </button>
        <div className="w-full">
          <BudgetDisplay text="Presupuesto" value={state.budget} />
          <BudgetDisplay text="Disponible" value={0} />
          <BudgetDisplay text="Gastado" value={0} />
        </div>
      </div>
    </div>
  )
}
