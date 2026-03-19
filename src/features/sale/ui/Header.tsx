import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Box,
  Chip,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded'

type Props = {
  query: string
  onQueryChange: (value: string) => void
  cashierLabel: string
}

export default function Header({ query, onQueryChange, cashierLabel }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const timeLabel = useMemo(
    () =>
      now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    [now],
  )

  return (
    <Paper
      elevation={0}
      sx={{
        px: 2,
        py: 1.5,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 4,
      }}
    >
      <Box display="flex" alignItems="center" gap={2}>
        <TextField
          inputRef={inputRef}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Buscar produto (nome ou código)"
          variant="outlined"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              bgcolor: 'rgba(255,255,255,0.04)',
            },
          }}
        />

        <Chip
          icon={<ScheduleRoundedIcon />}
          label={
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {timeLabel}
            </Typography>
          }
          sx={{ bgcolor: 'rgba(255,255,255,0.04)' }}
        />

        <Chip
          icon={<PersonRoundedIcon />}
          label={
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {cashierLabel}
            </Typography>
          }
          sx={{ bgcolor: 'rgba(255,255,255,0.04)' }}
        />
      </Box>
    </Paper>
  )
}
