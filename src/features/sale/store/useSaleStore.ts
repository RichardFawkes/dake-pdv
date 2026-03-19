import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

export type Product = {
  id: string
  name: string
  price: number
}

export type CartEntry = {
  product: Product
  quantity: number
}

type SaleState = {
  query: string
  itemsByProductId: Record<string, CartEntry>
  setQuery: (value: string) => void
  addProduct: (product: Product) => void
  inc: (productId: string) => void
  dec: (productId: string) => void
  remove: (productId: string) => void
  clear: () => void
}

export const useSaleStore = create<SaleState>((set) => ({
  query: '',
  itemsByProductId: {},
  setQuery: (value) => set({ query: value }),
  addProduct: (product) =>
    set((state) => {
      const existing = state.itemsByProductId[product.id]
      const next: Record<string, CartEntry> = { ...state.itemsByProductId }

      next[product.id] = existing
        ? { ...existing, quantity: existing.quantity + 1 }
        : { product, quantity: 1 }

      return { itemsByProductId: next }
    }),
  inc: (productId) =>
    set((state) => {
      const existing = state.itemsByProductId[productId]
      if (!existing) return state

      return {
        itemsByProductId: {
          ...state.itemsByProductId,
          [productId]: { ...existing, quantity: existing.quantity + 1 },
        },
      }
    }),
  dec: (productId) =>
    set((state) => {
      const existing = state.itemsByProductId[productId]
      if (!existing) return state

      if (existing.quantity <= 1) {
        const next: Record<string, CartEntry> = { ...state.itemsByProductId }
        delete next[productId]
        return { itemsByProductId: next }
      }

      return {
        itemsByProductId: {
          ...state.itemsByProductId,
          [productId]: { ...existing, quantity: existing.quantity - 1 },
        },
      }
    }),
  remove: (productId) =>
    set((state) => {
      if (!state.itemsByProductId[productId]) return state
      const next: Record<string, CartEntry> = { ...state.itemsByProductId }
      delete next[productId]
      return { itemsByProductId: next }
    }),
  clear: () => set({ itemsByProductId: {} }),
}))

export const useSaleQuery = () => useSaleStore((s) => s.query)

export const useSaleActions = () =>
  useSaleStore(
    useShallow((s) => ({
      setQuery: s.setQuery,
      addProduct: s.addProduct,
      inc: s.inc,
      dec: s.dec,
      remove: s.remove,
      clear: s.clear,
    })),
  )

export const useCartItemsByProductId = () =>
  useSaleStore((s) => s.itemsByProductId)

export const useCartSummary = () =>
  useSaleStore(
    useShallow((s) => {
      const lines = Object.values(s.itemsByProductId)
      const itemsCount = lines.reduce((sum, line) => sum + line.quantity, 0)
      const total = lines.reduce(
        (sum, line) => sum + line.product.price * line.quantity,
        0,
      )

      return { itemsCount, total }
    }),
  )
