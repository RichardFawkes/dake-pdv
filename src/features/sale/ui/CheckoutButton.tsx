import { Button, Typography } from '@mui/material'
import DoneRoundedIcon from '@mui/icons-material/DoneRounded'

type Props = {
  disabled: boolean
  onCheckout: () => void
}

export default function CheckoutButton({ disabled, onCheckout }: Props) {
  return (
    <Button
      variant="contained"
      size="large"
      disabled={disabled}
      onClick={onCheckout}
      fullWidth
      startIcon={<DoneRoundedIcon />}
      sx={{
        py: 1.6,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <Typography sx={{ fontWeight: 900 }}>Finalizar Venda</Typography>
      <Typography variant="body2" sx={{ opacity: 0.9 }}>
        Enter
      </Typography>
    </Button>
  )
}
