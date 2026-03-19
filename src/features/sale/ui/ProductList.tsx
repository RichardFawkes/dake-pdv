import { useMemo } from 'react'
import { Box } from '@mui/material'

import type { Product } from '../store/useSaleStore'
import { useSaleActions, useSaleQuery } from '../store/useSaleStore'
import ProductCard from './ProductCard'

type Props = {
  products: readonly Product[]
  formatMoney: (value: number) => string
}

export default function ProductList({ products, formatMoney }: Props) {
  const query = useSaleQuery()
  const { addProduct } = useSaleActions()

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return products

    return products.filter((p) =>
      `${p.id} ${p.name}`.toLowerCase().includes(normalized),
    )
  }, [products, query])

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
          xl: 'repeat(5, 1fr)',
        },
        gap: 2,
        alignContent: 'start',
      }}
    >
      {filtered.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={addProduct}
          formatMoney={formatMoney}
        />
      ))}
    </Box>
  )
}
