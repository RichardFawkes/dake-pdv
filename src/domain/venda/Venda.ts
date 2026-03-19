export type ItemVenda = {
  produtoId: string
  quantidade: number
  precoUnitario: number
}

export class Venda {
  private readonly itens: ItemVenda[] = []

  adicionarItem(item: ItemVenda): void {
    this.itens.push({ ...item })
  }

  getItens(): readonly ItemVenda[] {
    return this.itens
  }

  getTotal(): number {
    return this.itens.reduce(
      (total, item) => total + item.quantidade * item.precoUnitario,
      0,
    )
  }
}
