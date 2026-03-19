import { Sale } from './Sale'

describe('Sale', () => {
  it('calcula total corretamente', () => {
    const sale = new Sale()

    sale.addItem({ price: 10, quantity: 2 })

    expect(sale.total).toBe(20)
  })
})
