import { Box, Button, Avatar } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { NavLink } from 'react-router-dom';
import { tokens, hatch } from '../theme';
import BrandMark from './BrandMark';

const items = [
  { id: 'perfil',    label: 'Perfil',          icon: '◉', to: '/perfil'     },
  { id: 'planilha',  label: 'Planilha Geral',  icon: '▤', to: '/planilha'   },
  { id: 'players',   label: 'Players',         icon: '✦', to: '/players'    },
];

export default function PlayerSidebar({ onNavigate }) {
  return (
    <Box
      component="aside"
      sx={{
        width: 240,
        background: tokens.paper,
        borderRight: `1px solid ${tokens.line}`,
        display: 'flex', flexDirection: 'column',
        flexShrink: 0,
        height: '100%',
      }}
    >
      <Box sx={{ p: '32px 24px 28px', borderBottom: `1px solid ${tokens.line}` }}>
        <BrandMark />
      </Box>

      <Box component="nav" sx={{ p: '20px 12px', flex: 1 }}>
        {items.map(it => (
          <NavLink
            key={it.id}
            to={it.to}
            onClick={onNavigate}
            style={{ textDecoration: 'none' }}
          >
            {({ isActive }) => (
              <Box
                sx={{
                  display: 'flex', alignItems: 'center', gap: 1.75,
                  px: 2, py: 1.5, mb: 0.75,
                  borderRadius: 1,
                  background: isActive ? tokens.ink : 'transparent',
                  color: isActive ? tokens.paper : tokens.ink,
                  fontSize: 12, fontWeight: 700,
                  letterSpacing: 1.2, textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'background-color .12s',
                  '&:hover': { background: isActive ? tokens.ink : tokens.bgMuted },
                }}
              >
                <Box
                  sx={{
                    width: 24, height: 24, borderRadius: 0.5,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    background: isActive ? 'rgba(255,255,255,0.12)' : tokens.bgMuted,
                    fontSize: 12,
                  }}
                >
                  {it.icon}
                </Box>
                {it.label}
              </Box>
            )}
          </NavLink>
        ))}
      </Box>

      <Box sx={{ p: 2, borderTop: `1px solid ${tokens.line}`, display: 'flex', alignItems: 'center', gap: 1.25 }}>
        <Avatar sx={{ width: 32, height: 32, background: hatch('#D9D5CC', '#ECE8DF') }}>{' '}</Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ fontSize: 12, fontWeight: 600 }}>Jogador</Box>
          <Box sx={{ fontSize: 10, color: tokens.muted }}>@usuario</Box>
        </Box>
      </Box>

      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<LogoutIcon sx={{ fontSize: 14 }} />}
          sx={{
            borderColor: tokens.accent, color: tokens.accent,
            fontSize: 11, fontWeight: 700, letterSpacing: 1.5,
            '&:hover': { background: tokens.accent, color: tokens.paper, borderColor: tokens.accent },
          }}
        >
          SAIR
        </Button>
      </Box>
    </Box>
  );
}
