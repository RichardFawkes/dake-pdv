import { Venda } from './Venda'

describe('Venda', () => {
  it('deve adicionar item', () => {
    const venda = new Venda()

    venda.adicionarItem({ produtoId: 'P1', quantidade: 1, precoUnitario: 10 })

    expect(venda.getItens()).toHaveLength(1)
    expect(venda.getItens()[0]).toEqual({
      produtoId: 'P1',
      quantidade: 1,
      precoUnitario: 10,
    })
  })

  it('deve calcular total', () => {
    const venda = new Venda()

    venda.adicionarItem({ produtoId: 'P1', quantidade: 2, precoUnitario: 10 })

    expect(venda.getTotal()).toBe(20)
  })

  it('deve permitir múltiplos itens', () => {
    const venda = new Venda()

    venda.adicionarItem({ produtoId: 'P1', quantidade: 2, precoUnitario: 10 })
    venda.adicionarItem({ produtoId: 'P2', quantidade: 1, precoUnitario: 7 })

    expect(venda.getItens()).toHaveLength(2)
    expect(venda.getTotal()).toBe(27)
  })
})
