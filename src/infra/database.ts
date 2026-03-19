import * as BetterSqlite3 from 'better-sqlite3'

export type Db = {
  prepare: (
    sql: string,
  ) => {
    run: (...args: unknown[]) => unknown
    get: (...args: unknown[]) => unknown
  }
}

export function createDb(filename: string): Db {
  const Database =
    (BetterSqlite3 as unknown as { default?: new (filename: string) => Db })
      .default ?? (BetterSqlite3 as unknown as new (filename: string) => Db)

  const db = new Database(filename)

  db.prepare(
    `
      CREATE TABLE IF NOT EXISTS sales (
        id TEXT PRIMARY KEY,
        total REAL NOT NULL
      )
    `,
  ).run()

  return db
}

export const db = createDb('pdv.db')
