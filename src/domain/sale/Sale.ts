export type SaleItem = {
  price: number
  quantity: number
}

export class Sale {
  readonly id: string
  items: SaleItem[] = []

  constructor(id?: string) {
    this.id = id ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`
  }

  addItem(item: SaleItem): void {
    this.items.push({ ...item })
  }

  get total(): number {
    return this.items.reduce((t, i) => t + i.price * i.quantity, 0)
  }
}
