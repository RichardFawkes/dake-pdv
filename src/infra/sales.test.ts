import { Sale } from '../domain/sale/Sale'

import { createDb } from './database'
import { saveSale } from './sales'

describe('Persistência: sales', () => {
  it('salva venda no SQLite', () => {
    const db = createDb(':memory:')
    const sale = new Sale('S1')

    sale.addItem({ price: 10, quantity: 2 })

    saveSale(sale, db)

    const row = db.prepare('SELECT id, total FROM sales WHERE id = ?').get('S1') as {
      id: string
      total: number
    }

    expect(row).toEqual({ id: 'S1', total: 20 })
  })
})
