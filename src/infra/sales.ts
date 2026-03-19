import type { Sale } from '../domain/sale/Sale'

import { db as defaultDb } from './database'
import type { Db } from './database'

export function saveSale(sale: Pick<Sale, 'id' | 'total'>, db: Db = defaultDb): void {
  db.prepare('INSERT INTO sales (id, total) VALUES (?, ?)').run(sale.id, sale.total)
}
