// Tokens do design "Sons of Gods" mapeados pra um tema do Material UI.
// Referência: planilha-geral.jsx → const tok = { ... }
import { createTheme } from '@mui/material/styles';

// ─── Tokens cru ────────────────────────────────────────────────
export const tokens = {
  bg:        '#FAFAF7',
  bgMuted:   '#F2F0EA',
  paper:     '#FFFFFF',
  ink:       '#0E0E0E',
  ink2:      '#2A2A2A',
  muted:     '#6B6B6B',
  line:      '#E6E3DC',
  line2:     '#D9D5CC',
  accent:    '#8B1E1E',
  accentSoft:'#F6E8E8',
  gold:      '#B08A3E',

  // Cores de panteão (ponto colorido na lista)
  pantheon: {
    'Nórdico':      '#2E5C8A',
    'Grego':        '#B08A3E',
    'Egípcio':      '#8B6F2A',
    'Japonês':      '#8B1E1E',
    'Iorubá':       '#4A6B3A',
    'Asteca':       '#A14A2E',
    'Celta':        '#3D6B5C',
    'Mesopotâmico': '#6B4A7A',
    'Mesopot.':     '#6B4A7A',
    '—':            '#6B6B6B',
  },

  // Cores por raridade do inventário
  rarity: {
    'comum':    { bg: '#F2F0EA', fg: '#6B6B6B', ring: '#D9D5CC' },
    'raro':     { bg: '#E8EEF6', fg: '#2E5C8A', ring: '#B8C8DC' },
    'épico':    { bg: '#F1E8F6', fg: '#6B4A7A', ring: '#D4BEDF' },
    'lendário': { bg: '#FBF3DC', fg: '#8B6F2A', ring: '#E8D49A' },
  },

  // Cores por status do personagem
  status: {
    'ativo':      { bg: '#E8F3EB', fg: '#2E6B3A' },
    'aposentado': { bg: '#F2F0EA', fg: '#6B6B6B' },
    'novo':       { bg: '#E8EEF6', fg: '#2E5C8A' },
    'lendário':   { bg: '#FBF3DC', fg: '#8B6F2A' },
    'caído':      { bg: '#F6E8E8', fg: '#8B1E1E' },
  },
};

// ─── Helpers reutilizáveis ─────────────────────────────────────
export const hatch = (c1 = '#ECE8DF', c2 = '#F6F3EC') =>
  `repeating-linear-gradient(45deg, ${c1} 0 1px, ${c2} 1px 10px)`;

export const heroBackdrop = `
  radial-gradient(circle at 20% 30%, rgba(139,30,30,0.18) 0%, transparent 45%),
  radial-gradient(circle at 80% 60%, rgba(176,138,62,0.22) 0%, transparent 50%),
  linear-gradient(135deg, #1a1a1a 0%, #2a2420 50%, #1a1a1a 100%)
`;

// ─── Tema MUI ──────────────────────────────────────────────────
const theme = createTheme({
  palette: {
    mode: 'light',
    background: { default: tokens.bg, paper: tokens.paper },
    primary:    { main: tokens.ink,    contrastText: tokens.paper },
    secondary:  { main: tokens.accent, contrastText: tokens.paper },
    error:      { main: tokens.accent },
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
    '0 1px 2px rgba(14,14,14,0.04)',
    '0 2px 4px rgba(14,14,14,0.06)',
    '0 4px 8px rgba(14,14,14,0.08)',
    '0 6px 16px -10px rgba(14,14,14,0.18)',
    ...Array(20).fill('0 12px 32px -16px rgba(14,14,14,0.24)'),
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
          '&:hover': { borderColor: tokens.ink, background: 'transparent', color: tokens.ink },
        },
        contained: {
          backgroundColor: tokens.ink,
          color: tokens.paper,
          '&:hover': { backgroundColor: '#000' },
        },
        containedSecondary: {
          backgroundColor: tokens.accent,
          color: tokens.paper,
          '&:hover': { backgroundColor: '#6E1717' },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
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
          backgroundColor: tokens.paper,
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 13,
          '& fieldset': { borderColor: tokens.line },
          '&:hover fieldset': { borderColor: tokens.line2 },
          '&.Mui-focused fieldset': { borderColor: tokens.ink, borderWidth: 1 },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 48 },
        indicator: { backgroundColor: tokens.ink, height: 2 },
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
  },
});

export default theme;
