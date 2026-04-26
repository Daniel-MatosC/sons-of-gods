import { useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, Button, TextField, InputAdornment, Chip,
  IconButton, useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import DownloadIcon from '@mui/icons-material/Download';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined';

import AppShell from '../../components/AppShell';
import AdminSidebar from '../../components/AdminSidebar';
import Toolbar from '../../components/Toolbar';
import CharThumb from '../../components/CharThumb';
import { tokens } from '../../theme';
import { adminCharacters } from '../../data/roster';

function slugify(s) {
  return s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/\W+/g, '-');
}

export default function AdminDashboard() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const navigate = useNavigate();

  const stats = [
    { k: 'PERSONAGENS ATIVOS', v: '28',     d: '+3 esta semana' },
    { k: 'SESSÕES AGENDADAS',  v: '12',     d: 'próximos 7 dias' },
    { k: 'MISSÕES ABERTAS',    v: '47',     d: 'a premiar' },
    { k: 'DIAMANTES EMITIDOS', v: '182.4k', d: 'no mês' },
  ];

  return (
    <AppShell sidebar={<AdminSidebar />} bottomNavValue="admin" hideBottomNav>
      <Toolbar
        breadcrumb="ADMIN › GESTÃO"
        title="Personagens"
        actions={
          <>
            <Button variant="outlined" startIcon={<DownloadIcon sx={{ fontSize: 14 }} />}>Exportar CSV</Button>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<AddIcon sx={{ fontSize: 14 }} />}
              onClick={() => navigate('/admin/premiar')}
              sx={{ background: tokens.accent, '&:hover': { background: '#6E1717' } }}
            >
              Premiar Missões
            </Button>
          </>
        }
      />

      <Box sx={{ p: { xs: 2, md: 4 }, display: 'grid', gap: 3 }}>
        {/* Quick stats */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 2,
          }}
        >
          {stats.map(s => (
            <Card key={s.k}>
              <CardContent sx={{ p: { xs: 2, md: 3 }, '&:last-child': { pb: { xs: 2, md: 3 } } }}>
                <Box sx={{ fontSize: 9, letterSpacing: 2, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, mb: 1.25 }}>
                  {s.k}
                </Box>
                <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: { xs: 28, md: 38 }, fontWeight: 500, letterSpacing: '-0.5px', lineHeight: 1 }}>
                  {s.v}
                </Box>
                <Box sx={{ fontSize: 11, color: tokens.muted, mt: 0.75 }}>{s.d}</Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Search */}
        <Box sx={{ display: 'flex', gap: 1.25 }}>
          <TextField
            placeholder="Buscar personagem, player ou progenitor…"
            sx={{ flex: 1 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: tokens.muted, fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
          />
          <Button variant="outlined">Filtros</Button>
        </Box>

        {/* Tabela admin */}
        {isDesktop ? <AdminTable rows={adminCharacters} navigate={navigate} /> : <AdminCards rows={adminCharacters} navigate={navigate} />}
      </Box>
    </AppShell>
  );
}

function AdminTable({ rows, navigate }) {
  const cols = '1fr 1.2fr 80px 110px 1fr 100px 200px';
  return (
    <Card sx={{ overflow: 'hidden' }}>
      <Box
        sx={{
          display: 'grid', gridTemplateColumns: cols,
          py: 1.75, px: 3,
          background: tokens.bgMuted, borderBottom: `1px solid ${tokens.line}`,
          fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: 1.5,
          color: tokens.muted, fontWeight: 700,
        }}
      >
        <Box>PLAYER</Box>
        <Box>PERSONAGEM</Box>
        <Box sx={{ textAlign: 'center' }}>NÍVEL</Box>
        <Box sx={{ textAlign: 'right' }}>DIAMANTES</Box>
        <Box>PROGENITOR</Box>
        <Box>STATUS</Box>
        <Box sx={{ textAlign: 'right' }}>AÇÕES</Box>
      </Box>
      {rows.map((r, i) => {
        const st = tokens.status[r.st];
        return (
          <Box
            key={`${r.p}-${r.c}`}
            sx={{
              display: 'grid', gridTemplateColumns: cols,
              py: 1.75, px: 3,
              borderBottom: i === rows.length - 1 ? 'none' : `1px solid ${tokens.line}`,
              alignItems: 'center',
              background: i % 2 === 0 ? tokens.paper : 'rgba(242,240,234,0.4)',
            }}
          >
            <Box sx={{ fontSize: 13, color: tokens.ink2, fontWeight: 500 }}>{r.p}</Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <CharThumb width={32} height={36} />
              <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 17, fontWeight: 600, lineHeight: 1.1 }}>{r.c}</Box>
            </Box>
            <Box sx={{ textAlign: 'center', fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: r.lvl >= 30 ? tokens.accent : tokens.ink }}>
              {r.lvl}
            </Box>
            <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: tokens.ink, fontWeight: 600 }}>
              ◆ {r.coin.toLocaleString('pt-BR')}
            </Box>
            <Box sx={{ fontSize: 13, color: tokens.ink }}>{r.parent}</Box>
            <Box>
              <Chip label={r.st} sx={{ background: st.bg, color: st.fg, height: 22, fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }} />
            </Box>
            <Box sx={{ display: 'flex', gap: 0.75, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <Button size="small" variant="outlined" startIcon={<EditIcon sx={{ fontSize: 12 }} />} sx={{ minWidth: 0, px: 1.25, py: 0.5, fontSize: 10 }}>
                Editar
              </Button>
              <Button
                size="small" variant="outlined"
                startIcon={<Inventory2OutlinedIcon sx={{ fontSize: 12 }} />}
                onClick={() => navigate(`/admin/inventario/${slugify(r.c)}`)}
                sx={{ minWidth: 0, px: 1.25, py: 0.5, fontSize: 10 }}
              >
                Inventário
              </Button>
              <IconButton size="small" sx={{ background: tokens.ink, color: tokens.paper, borderRadius: 0.75, '&:hover': { background: '#000' } }}>
                <DiamondOutlinedIcon sx={{ fontSize: 14 }} />
              </IconButton>
            </Box>
          </Box>
        );
      })}
    </Card>
  );
}

function AdminCards({ rows, navigate }) {
  return (
    <Box sx={{ display: 'grid', gap: 1.25 }}>
      {rows.map(r => {
        const st = tokens.status[r.st];
        return (
          <Card key={`${r.p}-${r.c}`}>
            <CardContent sx={{ p: 1.75, display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <CharThumb width={36} height={42} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 15, fontWeight: 600, lineHeight: 1.1 }}>
                  {r.c}
                </Box>
                <Box sx={{ fontSize: 10, color: tokens.muted }}>{r.p}</Box>
                <Box sx={{ fontSize: 10, color: tokens.ink, fontFamily: 'JetBrains Mono, monospace', mt: 0.25 }}>
                  LV {r.lvl} · ◆ {r.coin.toLocaleString('pt-BR')}
                </Box>
                <Chip
                  label={r.st}
                  size="small"
                  sx={{
                    mt: 0.5,
                    background: st.bg, color: st.fg,
                    fontSize: 9, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', height: 18,
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <IconButton size="small" sx={{ width: 28, height: 28, border: `1px solid ${tokens.line2}`, borderRadius: 0.75 }}>
                  <EditIcon sx={{ fontSize: 12 }} />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => navigate(`/admin/inventario/${slugify(r.c)}`)}
                  sx={{ width: 28, height: 28, border: `1px solid ${tokens.line2}`, borderRadius: 0.75 }}
                >
                  <Inventory2OutlinedIcon sx={{ fontSize: 12 }} />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
}
