export type Category = {
  id: string;
  name: string;
  icon: string;
}

export type ExpenseDraft = {
  name: string
  category: Category["id"]
  price: number
  date: string
}

export type Expenses = ExpenseDraft & {
  id: string
}