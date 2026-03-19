import { alpha, createTheme } from '@mui/material/styles'

export const pdvTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#FF3B3B' },
    background: {
      default: '#0F1115',
      paper: '#1A1D23',
    },
    divider: alpha('#FFFFFF', 0.08),
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily:
      "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Ubuntu, Cantarell, 'Noto Sans', sans-serif",
    h4: { fontWeight: 950, letterSpacing: -1 },
    h5: { fontWeight: 900, letterSpacing: -0.6 },
    h6: { fontWeight: 850, letterSpacing: -0.2 },
    button: { textTransform: 'none', fontWeight: 800 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#0F1115',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
  },
})
