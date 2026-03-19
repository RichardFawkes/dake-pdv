import { memo } from 'react'
import { Box, IconButton, Typography } from '@mui/material'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded'

import type { CartEntry } from '../store/useSaleStore'

type Props = {
  entry: CartEntry
  onDec: () => void
  onInc: () => void
  onRemove: () => void
  formatMoney: (value: number) => string
}

function CartItem({ entry, onDec, onInc, onRemove, formatMoney }: Props) {
  const subtotal = entry.product.price * entry.quantity

  return (
    <Box display="flex" gap={1.5} alignItems="center">
      <Box flexGrow={1} minWidth={0}>
        <Box display="flex" justifyContent="space-between" gap={1}>
          <Typography variant="body1" sx={{ fontWeight: 650 }} noWrap>
            {entry.product.name}
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 800 }}>
            {formatMoney(subtotal)}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" noWrap>
          {formatMoney(entry.product.price)} · {entry.product.id}
        </Typography>
      </Box>

      <Box display="flex" alignItems="center" gap={0.5}>
        <IconButton aria-label="Diminuir" onClick={onDec} size="small">
          <RemoveRoundedIcon fontSize="small" />
        </IconButton>
        <Typography
          variant="body1"
          sx={{ fontWeight: 800, minWidth: '2.5ch', textAlign: 'center' }}
        >
          {entry.quantity}
        </Typography>
        <IconButton aria-label="Aumentar" onClick={onInc} size="small">
          <AddRoundedIcon fontSize="small" />
        </IconButton>
        <IconButton aria-label="Remover item" onClick={onRemove} size="small">
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  )
}

export default memo(CartItem)
