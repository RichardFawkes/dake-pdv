import { useCallback, useEffect, useMemo, useState } from 'react'
import { Alert, Box, Snackbar, Typography } from '@mui/material'

import { productsSeed } from '../data/products'
import { useCartSummary, useSaleActions, useSaleQuery } from '../store/useSaleStore'
import Cart from './Cart'
import Header from './Header'
import ProductList from './ProductList'

export default function SaleScreen() {
  const query = useSaleQuery()
  const { setQuery, clear } = useSaleActions()
  const { itemsCount, total } = useCartSummary()
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [lastTotal, setLastTotal] = useState(0)

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }),
    [],
  )

  const checkout = useCallback(() => {
    if (itemsCount === 0) return
    setLastTotal(total)
    clear()
    setCheckoutOpen(true)
  }, [clear, itemsCount, total])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Enter') return
      if (e.repeat) return
      checkout()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [checkout])

  return (
    <Box
      sx={{
        height: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        p: 2,
        display: 'grid',
        gridTemplateRows: 'auto 1fr',
        gap: 2,
      }}
    >
      <Header query={query} onQueryChange={setQuery} cashierLabel="Caixa 01 · Admin" />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '7fr 3fr' },
          gap: 2,
          minHeight: 0,
        }}
      >
        <Box
          sx={{
            minHeight: 0,
            overflow: 'auto',
            pr: { md: 1 },
          }}
        >
          <Box display="flex" alignItems="baseline" justifyContent="space-between">
            <Typography variant="h5" sx={{ fontWeight: 950, letterSpacing: -0.6 }}>
              Produtos
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Clique para adicionar
            </Typography>
          </Box>
          <Box mt={2}>
            <ProductList products={productsSeed} formatMoney={formatter.format} />
          </Box>
        </Box>

        <Box sx={{ minHeight: 0 }}>
          <Cart formatMoney={formatter.format} onCheckout={checkout} />
        </Box>
      </Box>

      <Snackbar
        open={checkoutOpen}
        autoHideDuration={2200}
        onClose={() => setCheckoutOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setCheckoutOpen(false)}
          sx={{ borderRadius: 4 }}
        >
          Venda finalizada · {formatter.format(lastTotal)}
        </Alert>
      </Snackbar>
    </Box>
  )
}
