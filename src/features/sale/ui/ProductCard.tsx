import { memo } from 'react'
import { Box, Card, CardActionArea, Typography } from '@mui/material'

import type { Product } from '../store/useSaleStore'

type Props = {
  product: Product
  onAdd: (product: Product) => void
  formatMoney: (value: number) => string
}

function ProductCard({ product, onAdd, formatMoney }: Props) {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 4,
        overflow: 'hidden',
        bgcolor: 'background.paper',
        borderColor: 'divider',
        transition: 'transform 120ms ease, box-shadow 120ms ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
        },
        '&:active': {
          transform: 'translateY(0px) scale(0.99)',
        },
      }}
    >
      <CardActionArea
        onClick={() => onAdd(product)}
        sx={{ p: 2, height: '100%' }}
      >
        <Typography variant="overline" color="text.secondary">
          {product.id}
        </Typography>
        <Typography variant="h6" lineHeight={1.2} sx={{ mt: 0.5 }}>
          {product.name}
        </Typography>
        <Box mt={1}>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 800, letterSpacing: -0.2 }}
          >
            {formatMoney(product.price)}
          </Typography>
        </Box>
      </CardActionArea>
    </Card>
  )
}

export default memo(ProductCard)
