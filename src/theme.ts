import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#2563EB' // Professional blue
    },
    secondary: {
      main: '#475569' // Slate gray
    },
    background: {
      default: '#F3F4F6', // Light gray section breaks
      paper: '#FFFFFF'
    },
    divider: '#E2E8F0',
    text: {
      primary: '#111827',
      secondary: '#475569'
    },
    success: {
      main: '#10B981'
    },
    warning: {
      main: '#F59E0B'
    },
    error: {
      main: '#EF4444'
    },
    info: {
      main: '#3B82F6'
    }
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 600, letterSpacing: '-0.02em' },
    h2: { fontWeight: 600, letterSpacing: '-0.01em' },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    body1: { fontSize: '15px', lineHeight: 1.6 },
    body2: { fontSize: '14px', lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 500 }
  },
  shape: {
    borderRadius: 6
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          borderRadius: 6,
          border: '1px solid #E2E8F0'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)'
          }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 4
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 4
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 2
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          backgroundColor: '#FFFFFF',
          color: '#111827',
          borderBottom: '1px solid #E2E8F0'
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: '1px solid #E2E8F0',
          backgroundColor: '#FFFFFF'
        }
      }
    }
  }
});