import { useMemo, useState } from 'react';
import {
  Box, Card, CardContent, Button, TextField, InputAdornment, Chip,
  ToggleButton, ToggleButtonGroup, useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ShareIcon from '@mui/icons-material/IosShare';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import EditIcon from '@mui/icons-material/Edit';

import AppShell from '../components/AppShell';
import PlayerSidebar from '../components/PlayerSidebar';
import Toolbar from '../components/Toolbar';
import CharThumb from '../components/CharThumb';
import { Kicker } from '../components/SectionHeader';
import { tokens } from '../theme';
import { roster } from '../data/roster';

function slugify(s) {
  return s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/\W+/g, '-');
}

export default function PlanilhaGeral() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return roster.filter(r => {
      if (statusFilter !== 'todos' && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.player.toLowerCase().includes(q) ||
        r.char.toLowerCase().includes(q) ||
        r.parent.toLowerCase().includes(q) ||
        r.pantheon.toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter]);

  const total  = roster.length;
  const active = roster.filter(r => r.status === 'ativo').length;
  const avg    = Math.round(roster.reduce((a, r) => a + r.level, 0) / total);

  const goToCharacter = (char) => navigate(`/personagem/${slugify(char)}`);

  return (
    <AppShell sidebar={<PlayerSidebar />} bottomNavValue="planilha">
      <Toolbar
        breadcrumb="MURAL DOS SEMIDEUSES"
        title="Planilha Geral"
        actions={
          <>
            <Button variant="outlined" startIcon={<ShareIcon sx={{ fontSize: 14 }} />}>Compartilhar</Button>
            <Button variant="outlined" startIcon={<PictureAsPdfIcon sx={{ fontSize: 14 }} />}>Exportar PDF</Button>
            <Button variant="contained" startIcon={<EditIcon sx={{ fontSize: 14 }} />}>Editar planilha</Button>
          </>
        }
      />

      <Box sx={{ p: { xs: 2, md: 5 }, display: 'grid', gap: 3 }}>
        {/* Intro + stats */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 420px' },
            gap: 3,
          }}
        >
          <Card>
            <CardContent
              sx={{
                p: { xs: 2.5, md: 3.5 },
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
                height: '100%',
              }}
            >
              <Kicker>REGISTRO PÚBLICO</Kicker>
              <Box
                sx={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: { xs: 28, md: 38 }, fontWeight: 500,
                  letterSpacing: '-0.5px', mb: 1, lineHeight: 1.1,
                }}
              >
                Todos os semideuses em atividade
              </Box>
              <Box sx={{ fontSize: 13, color: tokens.ink2, lineHeight: 1.55, maxWidth: 560 }}>
                Consulta aberta a todos os jogadores. Clique em qualquer linha para abrir o
                perfil completo do personagem — com história, passaporte, emblemas e arcos vividos.
              </Box>
            </CardContent>
          </Card>

          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5 }}>
            {[
              { k: 'PERSONAGENS', v: total  },
              { k: 'ATIVOS',      v: active },
              { k: 'NÍVEL MÉDIO', v: avg    },
            ].map(s => (
              <Card key={s.k}>
                <CardContent sx={{ p: { xs: 1.75, md: 2.5 }, '&:last-child': { pb: { xs: 1.75, md: 2.5 } } }}>
                  <Box sx={{ fontSize: 9, letterSpacing: 2, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, mb: 1 }}>
                    {s.k}
                  </Box>
                  <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: { xs: 30, md: 42 }, fontWeight: 500, color: tokens.ink, letterSpacing: '-1px', lineHeight: 1 }}>
                    {s.v}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Filtros */}
        <Box
          sx={{
            display: 'flex', gap: 1.25, alignItems: 'center', flexWrap: 'wrap',
          }}
        >
          <TextField
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar por personagem, player ou progenitor…"
            sx={{ flex: 1, minWidth: 240 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: tokens.muted, fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
          />
          <ToggleButtonGroup
            value={statusFilter}
            exclusive
            onChange={(_, v) => v && setStatusFilter(v)}
            sx={{
              border: `1px solid ${tokens.line}`,
              borderRadius: 1, p: 0.5, background: tokens.paper,
              '& .MuiToggleButton-root': {
                border: 'none', borderRadius: '6px !important',
                px: 1.5, py: 0.75,
                fontSize: 11, fontWeight: 600,
                color: tokens.ink2,
                '&.Mui-selected': { background: tokens.ink, color: tokens.paper },
                '&:hover': { background: tokens.bgMuted },
                '&.Mui-selected:hover': { background: tokens.ink },
              },
            }}
          >
            <ToggleButton value="todos">Todos</ToggleButton>
            <ToggleButton value="ativo">Ativos</ToggleButton>
            <ToggleButton value="lendário">Lendários</ToggleButton>
            <ToggleButton value="aposentado">Aposentados</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* Tabela / Cards */}
        {isDesktop ? (
          <DesktopTable rows={filtered} onClick={goToCharacter} />
        ) : (
          <MobileCards rows={filtered} onClick={goToCharacter} />
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, fontSize: 11, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace' }}>
          <Box>EXIBINDO {filtered.length} DE {total} PERSONAGENS</Box>
          <Box sx={{ display: 'flex', gap: 0.75 }}>
            {['‹', '1', '2', '3', '›'].map(p => (
              <Box
                key={p}
                component="button"
                sx={{
                  width: 28, height: 28, border: `1px solid ${tokens.line}`,
                  borderRadius: 0.75, cursor: 'pointer',
                  background: p === '1' ? tokens.ink : tokens.paper,
                  color: p === '1' ? tokens.paper : tokens.ink2,
                  fontFamily: 'inherit', fontSize: 11, fontWeight: 600,
                }}
              >
                {p}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </AppShell>
  );
}

// ─── Desktop: tabela com moedas ──────────────────────────────────
function DesktopTable({ rows, onClick }) {
  const cols = '50px 1fr 1.3fr 70px 1fr 100px 100px 90px 80px 36px';
  return (
    <Card sx={{ overflow: 'hidden' }}>
      <Box sx={{ overflowX: 'auto' }}>
        <Box
          sx={{
            display: 'grid', gridTemplateColumns: cols, alignItems: 'center',
            py: 1.75, px: 3, minWidth: 900,
            background: tokens.bgMuted, borderBottom: `1px solid ${tokens.line}`,
            fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: 2,
            color: tokens.muted, fontWeight: 700,
          }}
        >
          <Box>#</Box>
          <Box>PLAYER</Box>
          <Box>PERSONAGEM</Box>
          <Box sx={{ textAlign: 'right' }}>NÍVEL</Box>
          <Box>PROGENITOR</Box>
          <Box>STATUS</Box>
          <Box sx={{ textAlign: 'right', color: tokens.gold }}>⬡ DRACMAS</Box>
          <Box sx={{ textAlign: 'right', color: '#5882C4' }}>◆ DIAMANTES</Box>
          <Box sx={{ textAlign: 'right', color: '#C84848' }}>◆ RUBIS</Box>
          <Box />
        </Box>

        {rows.length === 0 && <EmptyState />}

        {rows.map((r, i) => {
          const st = tokens.status[r.status];
          const dot = tokens.pantheon[r.pantheon] || tokens.muted;
          return (
            <Box
              key={`${r.player}-${r.char}`}
              onClick={() => onClick(r.char)}
              sx={{
                display: 'grid', gridTemplateColumns: cols, alignItems: 'center',
                py: 1.75, px: 3, minWidth: 900,
                borderBottom: i === rows.length - 1 ? 'none' : `1px solid ${tokens.line}`,
                cursor: 'pointer',
                background: i % 2 === 0 ? tokens.paper : `${tokens.bgMuted}88`,
                transition: 'background-color .12s, transform .12s',
                '&:hover': { background: `${tokens.accentSoft}cc`, transform: 'translateX(2px)' },
                '&:hover .chevron': { color: tokens.accent, transform: 'translateX(3px)' },
              }}
            >
              <Box sx={{ fontSize: 11, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
                {String(i + 1).padStart(3, '0')}
              </Box>
              <Box sx={{ fontSize: 13, fontWeight: 600, color: tokens.ink2 }}>{r.player}</Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                <CharThumb width={34} height={38} />
                <Box sx={{ minWidth: 0 }}>
                  <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 17, fontWeight: 600, lineHeight: 1.1 }}>
                    {r.char}
                  </Box>
                  <Box sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: tokens.muted, letterSpacing: 0.5, mt: 0.25, textTransform: 'uppercase' }}>
                    {r.pantheon}
                  </Box>
                </Box>
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Box sx={{ display: 'inline-flex', alignItems: 'baseline', gap: 0.5 }}>
                  <Box sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: tokens.muted, fontWeight: 500 }}>LV</Box>
                  <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: r.level >= 30 ? tokens.accent : tokens.ink, letterSpacing: '-0.5px' }}>
                    {r.level}
                  </Box>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: dot, flexShrink: 0, boxShadow: `0 0 0 2px ${dot}33` }} />
                <Box sx={{ fontSize: 13, color: tokens.ink, fontWeight: 500, fontStyle: r.parent === '—' ? 'italic' : 'normal' }}>
                  {r.parent}
                </Box>
              </Box>
              <Box>
                <Chip label={r.status} sx={{ background: st.bg, color: st.fg, height: 20, fontSize: 9, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }} />
              </Box>
              <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700, color: tokens.gold }}>
                {(r.dracmas || 0).toLocaleString('pt-BR')}
              </Box>
              <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700, color: '#5882C4' }}>
                {(r.diamantes || 0).toLocaleString('pt-BR')}
              </Box>
              <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700, color: '#C84848' }}>
                {(r.rubis || 0).toLocaleString('pt-BR')}
              </Box>
              <Box className="chevron" sx={{ textAlign: 'right', color: tokens.muted, fontSize: 18, transition: 'all .15s' }}>
                <ChevronRightIcon fontSize="small" />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Card>
  );
}

// ─── Mobile: cards ──────────────────────────────────────────────
function MobileCards({ rows, onClick }) {
  if (rows.length === 0) return <EmptyState />;
  return (
    <Box sx={{ display: 'grid', gap: 1.25 }}>
      {rows.map(r => {
        const st = tokens.status[r.status];
        const dot = tokens.pantheon[r.pantheon] || tokens.muted;
        return (
          <Card
            key={`${r.player}-${r.char}`}
            onClick={() => onClick(r.char)}
            sx={{
              p: 1.75, cursor: 'pointer',
              transition: 'background-color .12s',
              '&:hover': { background: tokens.bgMuted },
            }}
          >
            <Box sx={{ display: 'grid', gridTemplateColumns: '52px 1fr auto', columnGap: 1.5, rowGap: 0.5, mb: 1.25 }}>
              <Box sx={{ gridRow: '1 / 4' }}><CharThumb width={48} height={54} sx={{ borderRadius: 1 }} /></Box>
              <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 17, fontWeight: 600, lineHeight: 1.1 }}>{r.char}</Box>
              <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gridRow: '1 / 3' }}>
                <Box sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: tokens.muted, fontWeight: 700 }}>LV</Box>
                <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, lineHeight: 1, color: r.level >= 30 ? tokens.accent : tokens.ink }}>
                  {r.level}
                </Box>
              </Box>
              <Box sx={{ fontSize: 11, color: tokens.muted }}>
                <Box component="span" sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, letterSpacing: 1, color: tokens.line2, textTransform: 'uppercase', mr: 0.75 }}>por</Box>
                {r.player}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 12 }}>
                <Box sx={{ width: 7, height: 7, borderRadius: '50%', background: dot }} />
                <Box component="span" sx={{ color: tokens.ink }}>{r.parent}</Box>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap', pt: 1.25, borderTop: `1px solid ${tokens.line}` }}>
              <Chip label={r.status} sx={{ background: st.bg, color: st.fg, height: 18, fontSize: 9, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }} />
              <Box sx={{ ml: 'auto', display: 'flex', gap: 1.5, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700 }}>
                <Box sx={{ color: tokens.gold }}>⬡ {(r.dracmas || 0).toLocaleString('pt-BR')}</Box>
                <Box sx={{ color: '#5882C4' }}>◆ {(r.diamantes || 0).toLocaleString('pt-BR')}</Box>
                <Box sx={{ color: '#C84848' }}>◆ {(r.rubis || 0).toLocaleString('pt-BR')}</Box>
              </Box>
            </Box>
          </Card>
        );
      })}
    </Box>
  );
}

function EmptyState() {
  return (
    <Box sx={{ p: 10, textAlign: 'center', color: tokens.muted }}>
      <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, color: tokens.ink, mb: 1 }}>
        Nenhum semideus encontrado
      </Box>
      <Box sx={{ fontSize: 13 }}>
        Ajuste a busca ou os filtros para ver mais resultados.
      </Box>
    </Box>
  );
}
