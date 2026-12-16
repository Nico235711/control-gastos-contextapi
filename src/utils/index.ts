export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("es-US", {
    style: "currency",
    currency: "USD"
  }).format(amount)
}

export function capitalizeText(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number)
  const newDate = new Date(year, month - 1, day)
  return newDate.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  })
}