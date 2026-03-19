import { useMemo } from 'react'
import { Box, Divider, List, ListItem, Paper, Typography } from '@mui/material'

import {
  useCartItemsByProductId,
  useCartSummary,
  useSaleActions,
} from '../store/useSaleStore'
import CartItem from './CartItem'
import CheckoutButton from './CheckoutButton'

type Props = {
  formatMoney: (value: number) => string
  onCheckout: () => void
}

export default function Cart({ formatMoney, onCheckout }: Props) {
  const itemsByProductId = useCartItemsByProductId()
  const lines = useMemo(
    () =>
      Object.values(itemsByProductId).sort((a, b) =>
        a.product.name.localeCompare(b.product.name),
      ),
    [itemsByProductId],
  )
  const { total } = useCartSummary()
  const { dec, inc, remove } = useSaleActions()

  return (
    <Paper
      elevation={0}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 4,
      }}
    >
      <Box px={2} py={2}>
        <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: -0.4 }}>
          Carrinho
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Toque ou clique para ajustar quantidades
        </Typography>
      </Box>

      <Divider />

      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        <List disablePadding>
          {lines.length === 0 ? (
            <ListItem>
              <Typography color="text.secondary">
                Nenhum item no carrinho
              </Typography>
            </ListItem>
          ) : (
            lines.map((entry) => (
              <Box key={entry.product.id}>
                <ListItem>
                  <CartItem
                    entry={entry}
                    onDec={() => dec(entry.product.id)}
                    onInc={() => inc(entry.product.id)}
                    onRemove={() => remove(entry.product.id)}
                    formatMoney={formatMoney}
                  />
                </ListItem>
                <Divider />
              </Box>
            ))
          )}
        </List>
      </Box>

      <Box px={2} py={2} display="flex" flexDirection="column" gap={1.5}>
        <Box display="flex" justifyContent="space-between" alignItems="baseline">
          <Typography variant="body2" color="text.secondary">
            Total
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 950, letterSpacing: -0.8 }}>
            {formatMoney(total)}
          </Typography>
        </Box>

        <CheckoutButton disabled={lines.length === 0} onCheckout={onCheckout} />
      </Box>
    </Paper>
  )
}
