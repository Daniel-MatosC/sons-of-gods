import { createTheme } from '@mui/material/styles';

export const tokens = {
  bg:         '#0D0906',
  bgMuted:    '#161008',
  paper:      '#1E1610',
  ink:        '#F0E8D8',
  ink2:       '#C8B898',
  muted:      '#7A6E60',
  line:       '#2A2218',
  line2:      '#3A3025',
  accent:     '#C09A30',
  accentSoft: '#1E1608',
  gold:       '#D4AA48',

  pantheon: {
    'Nórdico':      '#5882C4',
    'Grego':        '#C09A30',
    'Egípcio':      '#C4882A',
    'Japonês':      '#C83840',
    'Iorubá':       '#58A060',
    'Asteca':       '#C46040',
    'Celta':        '#48A08C',
    'Mesopotâmico': '#9870C8',
    'Mesopot.':     '#9870C8',
    '—':            '#7A6E60',
  },

  rarity: {
    'comum':    { bg: '#181208', fg: '#7A6E60', ring: '#2A2218' },
    'raro':     { bg: '#0A1220', fg: '#5882C4', ring: '#182040' },
    'épico':    { bg: '#140A22', fg: '#9870C8', ring: '#221440' },
    'lendário': { bg: '#201408', fg: '#C09A30', ring: '#382010' },
  },

  status: {
    'ativo':      { bg: '#0E1E0E', fg: '#58A866' },
    'aposentado': { bg: '#181208', fg: '#7A6E60' },
    'novo':       { bg: '#0A1020', fg: '#5878C4' },
    'lendário':   { bg: '#201408', fg: '#C09A30' },
    'caído':      { bg: '#200A0A', fg: '#C84848' },
  },
};

export const hatch = (c1 = '#2A2218', c2 = '#1A1208') =>
  `repeating-linear-gradient(45deg, ${c1} 0 1px, ${c2} 1px 10px)`;

export const heroBackdrop = `
  radial-gradient(circle at 20% 30%, rgba(192,154,48,0.18) 0%, transparent 45%),
  radial-gradient(circle at 80% 60%, rgba(200,56,64,0.14) 0%, transparent 50%),
  linear-gradient(135deg, #0D0906 0%, #1A1208 50%, #0D0906 100%)
`;

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: tokens.bg, paper: tokens.paper },
    primary:    { main: tokens.accent, contrastText: '#0D0906' },
    secondary:  { main: tokens.gold,   contrastText: '#0D0906' },
    error:      { main: '#C84848' },
    warning:    { main: tokens.gold },
    text:       { primary: tokens.ink, secondary: tokens.muted },
    divider:    tokens.line,
    grey: {
      50:  tokens.bg,
      100: tokens.bgMuted,
      200: tokens.line,
      300: tokens.line2,
      500: tokens.muted,
      800: tokens.ink2,
      900: tokens.ink,
    },
  },

  shape: { borderRadius: 8 },

  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 14,
    h1: { fontFamily: 'Cormorant Garamond, Georgia, serif', fontWeight: 500, letterSpacing: '-1px' },
    h2: { fontFamily: 'Cormorant Garamond, Georgia, serif', fontWeight: 500, letterSpacing: '-0.5px' },
    h3: { fontFamily: 'Cormorant Garamond, Georgia, serif', fontWeight: 500 },
    h4: { fontFamily: 'Cormorant Garamond, Georgia, serif', fontWeight: 500 },
    h5: { fontFamily: 'Cormorant Garamond, Georgia, serif', fontWeight: 500 },
    h6: { fontFamily: 'Cormorant Garamond, Georgia, serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0.2 },
    overline: {
      fontFamily: 'JetBrains Mono, ui-monospace, monospace',
      fontWeight: 700,
      letterSpacing: '2.5px',
      fontSize: 10,
      lineHeight: 1.4,
    },
  },

  shadows: [
    'none',
    '0 1px 2px rgba(0,0,0,0.4)',
    '0 2px 4px rgba(0,0,0,0.5)',
    '0 4px 8px rgba(0,0,0,0.6)',
    '0 6px 16px -10px rgba(0,0,0,0.7)',
    ...Array(20).fill('0 12px 32px -16px rgba(0,0,0,0.8)'),
  ],

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: tokens.bg,
          WebkitFontSmoothing: 'antialiased',
          textRendering: 'optimizeLegibility',
        },
        '*': { boxSizing: 'border-box' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontFamily: 'Inter, system-ui, sans-serif',
          fontWeight: 600,
          fontSize: 12,
          padding: '8px 14px',
        },
        outlined: {
          borderColor: tokens.line2,
          color: tokens.ink2,
          '&:hover': { borderColor: tokens.ink, background: 'rgba(240,232,216,0.06)', color: tokens.ink },
        },
        contained: {
          backgroundColor: tokens.ink,
          color: tokens.bg,
          '&:hover': { backgroundColor: tokens.ink2 },
        },
        containedPrimary: {
          backgroundColor: tokens.accent,
          color: '#0D0906',
          '&:hover': { backgroundColor: tokens.gold },
        },
        containedSecondary: {
          backgroundColor: tokens.gold,
          color: '#0D0906',
          '&:hover': { backgroundColor: '#E8C060' },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: tokens.paper,
          border: `1px solid ${tokens.line}`,
          borderRadius: 16,
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: tokens.paper,
          border: `1px solid ${tokens.line}`,
          borderRadius: 16,
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          fontWeight: 700,
          fontSize: 10,
          letterSpacing: 1,
          textTransform: 'uppercase',
          height: 22,
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small' },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.bgMuted,
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 13,
          color: tokens.ink,
          '& fieldset': { borderColor: tokens.line },
          '&:hover fieldset': { borderColor: tokens.line2 },
          '&.Mui-focused fieldset': { borderColor: tokens.accent, borderWidth: 1 },
        },
        input: { color: tokens.ink },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { color: tokens.muted, '&.Mui-focused': { color: tokens.accent } },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 48 },
        indicator: { backgroundColor: tokens.accent, height: 2 },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 1,
          textTransform: 'uppercase',
          color: tokens.muted,
          minHeight: 48,
          fontFamily: 'Inter, system-ui, sans-serif',
          '&.Mui-selected': { color: tokens.ink },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: tokens.line,
          fontFamily: 'Inter, system-ui, sans-serif',
          color: tokens.ink,
        },
        head: {
          fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          fontSize: 10,
          letterSpacing: 2,
          color: tokens.muted,
          fontWeight: 700,
          textTransform: 'uppercase',
          backgroundColor: tokens.bgMuted,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: tokens.line },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: tokens.paper,
          borderColor: tokens.line,
          backgroundImage: 'none',
        },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.paper,
          backgroundImage: 'none',
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: tokens.muted,
          '&.Mui-selected': { color: tokens.accent },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          color: tokens.ink2,
          borderColor: tokens.line,
          '&.Mui-selected': {
            backgroundColor: tokens.ink,
            color: tokens.bg,
            '&:hover': { backgroundColor: tokens.ink2 },
          },
          '&:hover': { backgroundColor: 'rgba(240,232,216,0.06)' },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: tokens.paper,
          backgroundImage: 'none',
          border: `1px solid ${tokens.line2}`,
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { color: tokens.ink },
      },
    },
  },
});

export default theme;
