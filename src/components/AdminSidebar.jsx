import { Box } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { tokens } from '../theme';
import BrandMark from './BrandMark';

const items = [
  { id: 'dashboard',   label: 'Dashboard',   icon: '▦', to: '/admin'              },
  { id: 'personagens', label: 'Personagens', icon: '◈', to: '/admin/personagens'  },
  { id: 'players',     label: 'Players',     icon: '✦', to: '/admin/players'      },
  { id: 'premiar',     label: 'Premiar',     icon: '✚', to: '/admin/premiar'      },
  { id: 'monetario',   label: 'Monetário',   icon: '⬡', to: '/admin/monetario'    },
  { id: 'eventos',     label: 'Eventos',     icon: '◐', to: '/admin/eventos'      },
  { id: 'emblemas',    label: 'Emblemas',    icon: '⬢', to: '/admin/emblemas'     },
];

export default function AdminSidebar({ onNavigate }) {
  return (
    <Box
      component="aside"
      sx={{
        width: 240,
        background: tokens.paper,
        borderRight: `1px solid ${tokens.line}`,
        display: 'flex', flexDirection: 'column', flexShrink: 0,
        height: '100%',
      }}
    >
      <Box sx={{ p: '32px 24px 20px', borderBottom: `1px solid ${tokens.line}` }}>
        <BrandMark subtitle="PAINEL ADMIN" />
      </Box>

      <Box component="nav" sx={{ p: '20px 12px', flex: 1 }}>
        {items.map(it => (
          <NavLink
            key={it.id}
            to={it.to}
            end={it.to === '/admin'}
            onClick={onNavigate}
            style={{ textDecoration: 'none' }}
          >
            {({ isActive }) => (
              <Box
                sx={{
                  display: 'flex', alignItems: 'center', gap: 1.75,
                  px: 1.75, py: 1.4, mb: 0.5,
                  borderRadius: 1,
                  background: isActive ? tokens.ink : 'transparent',
                  color: isActive ? tokens.bg : tokens.ink,
                  fontSize: 12, fontWeight: 700,
                  letterSpacing: 1, textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'background-color .12s',
                  '&:hover': { background: isActive ? tokens.ink : tokens.bgMuted },
                }}
              >
                <Box
                  sx={{
                    width: 22, height: 22, borderRadius: 0.5,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    background: isActive ? 'rgba(13,9,6,0.15)' : tokens.bgMuted,
                    fontSize: 11,
                    color: it.id === 'monetario' && !isActive ? tokens.gold : 'inherit',
                  }}
                >
                  {it.icon}
                </Box>
                <Box component="span" sx={{ color: it.id === 'monetario' && !isActive ? tokens.gold : 'inherit' }}>
                  {it.label}
                </Box>
              </Box>
            )}
          </NavLink>
        ))}
      </Box>

      <Box sx={{ p: 2, borderTop: `1px solid ${tokens.line}`, fontSize: 11 }}>
        <Box sx={{ fontSize: 9, color: tokens.muted, letterSpacing: 1, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
          LOGADO COMO
        </Box>
        <Box sx={{ fontWeight: 600, mt: 0.25, color: tokens.ink }}>Mestre Narrador</Box>
      </Box>
    </Box>
  );
}
