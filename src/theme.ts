import { createTheme } from '@mui/material/styles';

export const launchpadTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0A384D',
      light: '#2D7183',
      dark: '#062B3A',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#23845D',
      light: '#58A77F',
      dark: '#14633C',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#10B981',
      light: '#D1FAE5',
      dark: '#047857',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#EF4444',
      light: '#FEE2E2',
      dark: '#B91C1C',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#F59E0B',
      light: '#FEF3C7',
      dark: '#B45309',
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#0A384D',
      light: '#E8F1F4',
      dark: '#062B3A',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F5F8F3',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#64748B',
    },
    divider: '#E2E8F0',
  },
  typography: {
    fontFamily: "'Quicksand', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontWeight: 750,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 14,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(10, 56, 77, 0.16)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        rounded: {
          borderRadius: 20,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: '#F8FAFC',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#CBD5E1',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#0A384D',
            borderWidth: '1.5px',
          },
        },
        notchedOutline: {
          borderColor: '#E2E8F0',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        root: {
          'html[data-keyboard-open="true"] & .MuiDialog-container, html[data-compact-height="true"] & .MuiDialog-container': {
            alignItems: 'flex-start',
            paddingTop: 'max(4px, var(--app-vvk-offset-top, 0px))',
            overflowY: 'auto',
          },
          '@media (max-height: 540px)': {
            '& .MuiDialog-container': {
              alignItems: 'flex-start',
              paddingTop: 'max(4px, var(--app-vvk-offset-top, 0px))',
              overflowY: 'auto',
            },
            '& .MuiDialog-paper': {
              margin: '6px 12px',
              maxHeight: 'calc(var(--app-vh, 100dvh) - 12px)',
              display: 'flex',
              flexDirection: 'column',
              '& > form': {
                display: 'flex',
                flexDirection: 'column',
                flex: '1 1 auto',
                minHeight: 0,
                maxHeight: '100%',
                overflow: 'hidden',
              },
            },
          },
        },
        paper: {
          'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
            margin: '6px 12px',
            maxHeight: 'calc(var(--app-vh, 100dvh) - 12px)',
            display: 'flex',
            flexDirection: 'column',
          },
          'html[data-keyboard-open="true"] & > form, html[data-compact-height="true"] & > form': {
            display: 'flex',
            flexDirection: 'column',
            flex: '1 1 auto',
            minHeight: 0,
            maxHeight: '100%',
            overflow: 'hidden',
          },
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
            padding: '8px 14px',
            flexShrink: 0,
          },
          '@media (max-height: 540px)': {
            padding: '8px 14px',
            flexShrink: 0,
          },
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'contain',
          'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
            padding: '10px 14px',
            flex: '1 1 auto',
            minHeight: 0,
          },
          '@media (max-height: 540px)': {
            padding: '10px 14px',
            flex: '1 1 auto',
            minHeight: 0,
          },
        },
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: {
          'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
            padding: '6px 14px',
            flexShrink: 0,
          },
          '@media (max-height: 540px)': {
            padding: '6px 14px',
            flexShrink: 0,
          },
        },
      },
    },
  },
});
