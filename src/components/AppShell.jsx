import { useState } from 'react';
import {
  Box, IconButton, Drawer, BottomNavigation, BottomNavigationAction, useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import { useLocation, useNavigate } from 'react-router-dom';
import { tokens } from '../theme';
import BrandMark from './BrandMark';

/**
 * Shell genérico — sidebar permanente em ≥900px, drawer + bottom nav abaixo.
 * Aceita o sidebar via prop pra reaproveitar entre player e admin.
 *
 * Props:
 *  - sidebar: ReactNode (PlayerSidebar / AdminSidebar)
 *  - bottomNavValue: string ('perfil' | 'planilha' | 'players' | 'admin' | ...)
 *  - hideBottomNav: bool — esconde bottom nav (ex: paginas admin que não tem)
 *  - children: conteúdo principal
 */
export default function AppShell({ sidebar, bottomNavValue, hideBottomNav = false, children }) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md')); // ≥900px ≈ md
  const [drawerOpen, setDrawerOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '240px 1fr' },
        minHeight: '100vh',
        background: tokens.bg,
      }}
    >
      {/* Sidebar fixo no desktop */}
      {isDesktop && (
        <Box sx={{ position: 'sticky', top: 0, height: '100vh' }}>
          {sidebar}
        </Box>
      )}

      {/* Drawer no mobile */}
      {!isDesktop && (
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{ sx: { width: 280, border: 'none' } }}
        >
          {/* Reaproveita o mesmo sidebar (que já navega via NavLink) */}
          <Box sx={{ height: '100%' }}>
            {/* O sidebar passado pode receber callback opcional pra fechar o drawer */}
            {sidebar && /* eslint-disable-next-line react/no-children-prop */ <ClonedWithCallback node={sidebar} onNavigate={() => setDrawerOpen(false)} />}
          </Box>
        </Drawer>
      )}

      <Box component="main" sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Topbar mobile */}
        {!isDesktop && (
          <Box
            sx={{
              p: '14px 16px',
              background: tokens.paper,
              borderBottom: `1px solid ${tokens.line}`,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              position: 'sticky', top: 0, zIndex: 5,
            }}
          >
            <IconButton
              size="small"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu"
              sx={{
                width: 36, height: 36,
                border: `1px solid ${tokens.line}`,
                borderRadius: 1,
                color: tokens.ink,
              }}
            >
              <MenuIcon fontSize="small" />
            </IconButton>
            <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 16, letterSpacing: 2, fontWeight: 500 }}>
              SONS <Box component="i" sx={{ fontStyle: 'italic', fontWeight: 400 }}>of</Box> GODS
            </Box>
            <Box sx={{ width: 36 }} aria-hidden="true" />
          </Box>
        )}

        <Box sx={{ flex: 1 }}>{children}</Box>

        {/* Bottom nav mobile */}
        {!isDesktop && !hideBottomNav && (
          <BottomNavigation
            value={bottomNavValue}
            onChange={(_, v) => {
              if (v === 'perfil')   navigate('/perfil');
              if (v === 'planilha') navigate('/planilha');
              if (v === 'players')  navigate('/players');
              if (v === 'admin')    navigate('/admin');
            }}
            sx={{
              position: 'sticky', bottom: 0,
              borderTop: `1px solid ${tokens.line}`,
              background: tokens.paper,
              pb: 'calc(env(safe-area-inset-bottom, 0) + 8px)',
              height: 'auto',
              '& .MuiBottomNavigationAction-root': {
                color: tokens.muted,
                fontSize: 10, fontWeight: 700, letterSpacing: 1,
                textTransform: 'uppercase',
                fontFamily: 'Inter, system-ui, sans-serif',
                minWidth: 0, padding: '8px 0',
                '&.Mui-selected': { color: tokens.ink, fontSize: 10 },
              },
              '& .MuiBottomNavigationAction-label': { fontSize: '10px !important' },
            }}
          >
            <BottomNavigationAction
              value="perfil"
              label="Perfil"
              icon={<Box sx={{ fontSize: 18 }}>◉</Box>}
            />
            <BottomNavigationAction
              value="planilha"
              label="Planilha"
              icon={<Box sx={{ fontSize: 18 }}>▤</Box>}
            />
            <BottomNavigationAction
              value="players"
              label="Players"
              icon={<Box sx={{ fontSize: 18 }}>✦</Box>}
            />
            {location.pathname.startsWith('/admin') && (
              <BottomNavigationAction
                value="admin"
                label="Admin"
                icon={<Box sx={{ fontSize: 18 }}>▦</Box>}
              />
            )}
          </BottomNavigation>
        )}
      </Box>
    </Box>
  );
}

// Helper que injeta o callback de fechar drawer no sidebar mantendo as
// props já aplicadas pelo caller.
import { cloneElement, isValidElement } from 'react';
function ClonedWithCallback({ node, onNavigate }) {
  if (!isValidElement(node)) return node;
  return cloneElement(node, { onNavigate });
}
