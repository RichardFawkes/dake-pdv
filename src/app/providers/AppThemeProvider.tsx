import type { ReactNode } from 'react'
import { CssBaseline } from '@mui/material'
import { ThemeProvider } from '@mui/material/styles'

import { pdvTheme } from '../theme/pdvTheme'

type Props = {
  children: ReactNode
}

export default function AppThemeProvider({ children }: Props) {
  return (
    <ThemeProvider theme={pdvTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
