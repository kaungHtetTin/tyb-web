import { createTheme } from '@mui/material/styles'

/**
 * Compact / dense UI: smaller type, tighter padding, default small controls.
 * See docs/UI.md for usage and overrides.
 */
export const appTheme = createTheme({
  spacing: 6,
  palette: {
    mode: 'light',
    primary: {
      main: '#1565c0',
    },
    secondary: {
      main: '#00838f',
    },
    background: {
      default: '#f0f3f7',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"DM Sans", "Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 13,
    htmlFontSize: 14,
    h1: { fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.25 },
    h2: { fontSize: '1.35rem', fontWeight: 700, lineHeight: 1.3 },
    h3: { fontSize: '1.2rem', fontWeight: 700, lineHeight: 1.3 },
    h4: { fontSize: '1.1rem', fontWeight: 700, lineHeight: 1.35 },
    h5: { fontSize: '1rem', fontWeight: 600, lineHeight: 1.4 },
    h6: { fontSize: '0.9375rem', fontWeight: 600, lineHeight: 1.4 },
    subtitle1: { fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.45 },
    subtitle2: { fontSize: '0.8125rem', fontWeight: 600, lineHeight: 1.45 },
    body1: { fontSize: '0.8125rem', lineHeight: 1.5 },
    body2: { fontSize: '0.75rem', lineHeight: 1.5 },
    caption: { fontSize: '0.6875rem', lineHeight: 1.45 },
    button: { fontSize: '0.8125rem', fontWeight: 600, textTransform: 'none' },
    overline: { fontSize: '0.625rem', fontWeight: 700, letterSpacing: '0.06em', lineHeight: 1.6 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { fontSize: '0.8125rem' },
      },
    },
    MuiButton: {
      defaultProps: {
        size: 'small',
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 30,
          paddingLeft: 10,
          paddingRight: 10,
        },
        sizeSmall: {
          minHeight: 28,
          padding: '4px 10px',
          fontSize: '0.75rem',
        },
        sizeMedium: {
          minHeight: 32,
          padding: '5px 12px',
        },
        sizeLarge: {
          minHeight: 36,
          padding: '6px 14px',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
        margin: 'dense',
      },
      styleOverrides: {
        root: {
          // Reserve space so helper / error text is never clipped by tight stacks
          '& .MuiFormHelperText-root': {
            display: 'block',
            overflow: 'visible',
          },
        },
      },
    },
    MuiFormControl: {
      defaultProps: {
        margin: 'dense',
        size: 'small',
      },
      styleOverrides: {
        marginDense: {
          marginTop: 6,
          marginBottom: 10,
        },
      },
    },
    MuiInputLabel: {
      defaultProps: {
        size: 'small',
      },
      styleOverrides: {
        root: { fontSize: '0.8125rem' },
        shrink: { fontSize: '0.8125rem' },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          fontSize: '0.8125rem',
        },
        // Keep horizontal padding at 14px (MUI default) so the notch + label stay vertically centered.
        input: {
          fontSize: '0.8125rem',
          lineHeight: 1.5,
        },
        inputSizeSmall: {
          // Must match MUI core: asymmetric horizontal padding breaks InputLabel alignment
          padding: '8.5px 14px',
          fontSize: '0.8125rem',
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginTop: 8,
          marginLeft: 0,
          marginRight: 0,
          paddingLeft: 14,
          paddingRight: 14,
          lineHeight: 1.5,
          fontSize: '0.75rem',
          letterSpacing: '0.01em',
          display: 'block',
          overflow: 'visible',
          textAlign: 'center',
          boxSizing: 'border-box',
        },
      },
    },
    MuiIconButton: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: { padding: 6 },
        sizeSmall: { padding: 4 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiCardHeader: {
      defaultProps: {
        titleTypographyProps: { variant: 'subtitle1' },
        subheaderTypographyProps: { variant: 'caption', color: 'text.secondary' },
      },
      styleOverrides: {
        root: {
          padding: '8px 12px',
          alignItems: 'flex-start',
        },
        action: { marginTop: 0, marginRight: 0 },
        avatar: { marginRight: 1 },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '8px 12px',
          '&:last-child': { paddingBottom: '8px' },
        },
      },
    },
    MuiToolbar: {
      defaultProps: { variant: 'dense' },
      styleOverrides: {
        root: {
          minHeight: '44px !important',
          '@media (min-width:600px)': {
            minHeight: '44px !important',
          },
        },
        dense: {
          minHeight: '40px !important',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { minHeight: 44 },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { borderRight: '1px solid', borderColor: 'divider' },
      },
    },
    MuiList: {
      defaultProps: { dense: true },
    },
    MuiListItem: {
      styleOverrides: {
        root: { paddingTop: 2, paddingBottom: 2 },
        dense: { paddingTop: 0, paddingBottom: 0 },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          paddingTop: 5,
          paddingBottom: 5,
          paddingLeft: 8,
          paddingRight: 8,
        },
        dense: { paddingTop: 4, paddingBottom: 4 },
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: { minWidth: 32, color: 'inherit' },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: { fontSize: '0.8125rem' },
        secondary: { fontSize: '0.6875rem' },
      },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: { height: 22, fontSize: '0.6875rem' },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          padding: '4px 10px',
          fontSize: '0.75rem',
          alignItems: 'center',
        },
        message: { padding: '4px 0' },
        icon: { padding: '4px 0', marginRight: 8, fontSize: '1.1rem' },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 32,
          padding: '6px 10px',
          fontSize: '0.8125rem',
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 32 },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { padding: '8px 12px', fontSize: '0.9375rem', fontWeight: 700 },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: { padding: '8px 12px', fontSize: '0.8125rem' },
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: { padding: '6px 10px', gap: 6 },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: { minHeight: 40, height: 40, width: 40 },
        sizeMedium: { minHeight: 44, height: 44, width: 44 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { padding: '6px 10px', fontSize: '0.75rem' },
        head: { fontSize: '0.6875rem', fontWeight: 700 },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: { '&:last-child td': { borderBottom: 0 } },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: { width: 28, height: 28, fontSize: '0.75rem' },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 4, borderRadius: 2 },
      },
    },
    MuiCircularProgress: {
      defaultProps: { size: 22, thickness: 4 },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: { fontSize: '0.75rem', minHeight: 36, padding: '6px 12px' },
      },
    },
    MuiBreadcrumbs: {
      styleOverrides: {
        root: { fontSize: '0.75rem' },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: { fontSize: 'inherit' },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: { marginLeft: 0, marginRight: 0, gap: 6 },
        label: { fontSize: '0.8125rem' },
      },
    },
    MuiCheckbox: {
      defaultProps: { size: 'small' },
    },
    MuiRadio: {
      defaultProps: { size: 'small' },
    },
    MuiSwitch: {
      defaultProps: { size: 'small' },
    },
    MuiSlider: {
      styleOverrides: {
        root: { padding: '8px 0' },
        thumb: { width: 14, height: 14 },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: { padding: '4px 8px', fontSize: '0.75rem' },
      },
    },
    MuiSelect: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        select: { fontSize: '0.8125rem' },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: { fontSize: '0.8125rem', minHeight: 32, paddingTop: 4, paddingBottom: 4 },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        rounded: { borderRadius: 4 },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '12px !important',
          paddingRight: '12px !important',
          '@media (min-width:600px)': {
            paddingLeft: '16px !important',
            paddingRight: '16px !important',
          },
        },
      },
    },
  },
})
