import { useState, useMemo } from 'react';
import {
  Box, Card, CardContent, Button, TextField, InputAdornment,
  Chip, Dialog, DialogTitle, DialogContent, DialogActions,
  ToggleButton, ToggleButtonGroup, useMediaQuery, IconButton,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import HistoryIcon from '@mui/icons-material/History';
import CloseIcon from '@mui/icons-material/Close';

import AppShell from '../../components/AppShell';
import AdminSidebar from '../../components/AdminSidebar';
import Toolbar from '../../components/Toolbar';
import CharThumb from '../../components/CharThumb';
import { tokens } from '../../theme';
import { roster } from '../../data/roster';

// Histórico de transações mockado
const MOCK_HISTORY = [
  { id: 1, ts: '25/04 · 14:32', char: 'Kael Vanir',    player: 'Lucas Ferreira',  tipo: 'missão',   dracmas: +480,  diamantes: +250, rubis: +15, ref: 'Arco Ragnarok · sessão 12' },
  { id: 2, ts: '25/04 · 14:32', char: 'Aria Solis',    player: 'Marina Costa',    tipo: 'missão',   dracmas: +320,  diamantes: +250, rubis: +15, ref: 'Arco Ragnarok · sessão 12' },
  { id: 3, ts: '24/04 · 20:10', char: 'Rónán Creag',   player: 'Bruno Salles',    tipo: 'evento',   dracmas: +1200, diamantes: +500, rubis: +40, ref: 'Torneio dos Deuses' },
  { id: 4, ts: '24/04 · 18:45', char: 'Eryx Moro',     player: 'Thiago Reis',     tipo: 'manual',   dracmas: -300,  diamantes:    0, rubis:   0, ref: 'Compra de item lendário' },
  { id: 5, ts: '23/04 · 15:00', char: 'Sura Kaede',    player: 'Julia Mendes',    tipo: 'missão',   dracmas: +160,  diamantes: +125, rubis: +8,  ref: 'Missão paralela · sessão 11' },
  { id: 6, ts: '22/04 · 21:30', char: 'Nima Anshar',   player: 'Beatriz Alves',   tipo: 'emblema',  dracmas:    0,  diamantes: +100, rubis:   0, ref: 'Desbloqueio emblema Ártemis' },
  { id: 7, ts: '21/04 · 16:00', char: 'Okonkwo Adé',   player: 'Pedro Machado',   tipo: 'missão',   dracmas: +640,  diamantes: +375, rubis: +22, ref: 'Arco Yoruba · sessão 8' },
];

const TIPO_COLOR = {
  missão:  { bg: '#0E1E0E', fg: '#58A866' },
  evento:  { bg: '#1E1408', fg: '#C09A30' },
  manual:  { bg: '#200A0A', fg: '#C84848' },
  emblema: { bg: '#0A1020', fg: '#5878C4' },
};

function fmt(n) {
  if (n === 0) return '—';
  const s = Math.abs(n).toLocaleString('pt-BR');
  return n > 0 ? `+${s}` : `-${s}`;
}

export default function AdminMonetario() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const [query, setQuery]     = useState('');
  const [filter, setFilter]   = useState('todos');
  const [charData, setCharData] = useState(
    roster.map(r => ({ ...r }))
  );
  const [editTarget, setEditTarget] = useState(null); // { index, char }
  const [delta, setDelta]     = useState({ dracmas: '', diamantes: '', rubis: '' });
  const [deltaOp, setDeltaOp] = useState('+');
  const [histOpen, setHistOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return charData.filter(r => {
      if (filter === 'ativos' && r.status !== 'ativo') return false;
      if (filter === 'lendários' && r.status !== 'lendário') return false;
      if (!q) return true;
      return r.char.toLowerCase().includes(q) || r.player.toLowerCase().includes(q);
    });
  }, [query, filter, charData]);

  const totals = useMemo(() => charData.reduce(
    (a, r) => ({ dracmas: a.dracmas + (r.dracmas || 0), diamantes: a.diamantes + (r.diamantes || 0), rubis: a.rubis + (r.rubis || 0) }),
    { dracmas: 0, diamantes: 0, rubis: 0 }
  ), [charData]);

  const openEdit = (r, originalIndex) => {
    setEditTarget({ ...r, originalIndex });
    setDelta({ dracmas: '', diamantes: '', rubis: '' });
    setDeltaOp('+');
  };

  const applyEdit = () => {
    if (!editTarget) return;
    setCharData(prev => prev.map((r, i) => {
      if (r.char !== editTarget.char) return r;
      const apply = (cur, val) => {
        const n = parseInt(val, 10);
        if (isNaN(n) || n === 0) return cur;
        return Math.max(0, cur + (deltaOp === '+' ? n : -n));
      };
      return {
        ...r,
        dracmas:   apply(r.dracmas   || 0, delta.dracmas),
        diamantes: apply(r.diamantes || 0, delta.diamantes),
        rubis:     apply(r.rubis     || 0, delta.rubis),
      };
    }));
    setEditTarget(null);
  };

  const cols = isDesktop
    ? '40px 1.3fr 1.1fr 70px 110px 120px 105px 130px'
    : '1fr';

  const statCards = [
    { k: 'TOTAL DRACMAS',   v: totals.dracmas,   icon: '⬡', color: tokens.gold,   suffix: '' },
    { k: 'TOTAL DIAMANTES', v: totals.diamantes, icon: '◆', color: '#5882C4',     suffix: '' },
    { k: 'TOTAL RUBIS',     v: totals.rubis,     icon: '◆', color: '#C84848',     suffix: '' },
    { k: 'PERSONAGENS',     v: charData.length,  icon: '◈', color: tokens.accent, suffix: '' },
  ];

  return (
    <AppShell sidebar={<AdminSidebar />} hideBottomNav>
      <Toolbar
        breadcrumb="ADMIN › MONETÁRIO"
        title="Gestão Monetária"
        actions={
          <>
            <Button variant="outlined" startIcon={<HistoryIcon sx={{ fontSize: 14 }} />} onClick={() => setHistOpen(true)}>
              Histórico
            </Button>
            <Button variant="contained" color="primary" startIcon={<AddIcon sx={{ fontSize: 14 }} />}>
              Nova Transação
            </Button>
          </>
        }
      />

      <Box sx={{ p: { xs: 2, md: 4 }, display: 'grid', gap: 3 }}>

        {/* ── Stats ── */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(4,1fr)' }, gap: 1.5 }}>
          {statCards.map(s => (
            <Card key={s.k}>
              <CardContent sx={{ p: { xs: 2, md: 2.5 }, '&:last-child': { pb: { xs: 2, md: 2.5 } } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1 }}>
                  <Box sx={{ fontSize: 14, color: s.color }}>{s.icon}</Box>
                  <Box sx={{ fontSize: 9, fontFamily: 'JetBrains Mono, monospace', color: tokens.muted, fontWeight: 700, letterSpacing: 1.5 }}>{s.k}</Box>
                </Box>
                <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: { xs: 28, md: 36 }, fontWeight: 500, color: s.color, lineHeight: 1, letterSpacing: '-0.5px' }}>
                  {s.v.toLocaleString('pt-BR')}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* ── Filtros ── */}
        <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar personagem ou player…"
            sx={{ flex: 1, minWidth: 220 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: tokens.muted, fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
          />
          <ToggleButtonGroup
            value={filter} exclusive
            onChange={(_, v) => v && setFilter(v)}
            sx={{
              border: `1px solid ${tokens.line}`, borderRadius: 1, p: 0.5, background: tokens.paper,
              '& .MuiToggleButton-root': {
                border: 'none', borderRadius: '6px !important',
                px: 1.5, py: 0.75, fontSize: 11, fontWeight: 600, color: tokens.ink2,
                '&.Mui-selected': { background: tokens.ink, color: tokens.bg },
                '&:hover': { background: tokens.bgMuted },
                '&.Mui-selected:hover': { background: tokens.ink },
              },
            }}
          >
            <ToggleButton value="todos">Todos</ToggleButton>
            <ToggleButton value="ativos">Ativos</ToggleButton>
            <ToggleButton value="lendários">Lendários</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* ── Tabela ── */}
        <Card sx={{ overflow: 'hidden' }}>
          <Box sx={{ overflowX: 'auto' }}>
            {/* Header desktop */}
            {isDesktop && (
              <Box
                sx={{
                  display: 'grid', gridTemplateColumns: cols,
                  px: 3, py: 1.75, minWidth: 800,
                  background: tokens.bgMuted, borderBottom: `1px solid ${tokens.line}`,
                  fontFamily: 'JetBrains Mono, monospace', fontSize: 9, letterSpacing: 2,
                  color: tokens.muted, fontWeight: 700, textTransform: 'uppercase',
                }}
              >
                <Box>#</Box>
                <Box>Personagem</Box>
                <Box>Player</Box>
                <Box sx={{ textAlign: 'center' }}>LV</Box>
                <Box sx={{ textAlign: 'right', color: tokens.gold }}>⬡ Dracmas</Box>
                <Box sx={{ textAlign: 'right', color: '#5882C4' }}>◆ Diamantes</Box>
                <Box sx={{ textAlign: 'right', color: '#C84848' }}>◆ Rubis</Box>
                <Box sx={{ textAlign: 'right' }}>Ações</Box>
              </Box>
            )}

            {/* Linhas */}
            {filtered.map((r, i) => {
              const st = tokens.status[r.status] || tokens.status.ativo;
              return isDesktop ? (
                <Box
                  key={`${r.player}-${r.char}`}
                  sx={{
                    display: 'grid', gridTemplateColumns: cols,
                    px: 3, py: 1.75, minWidth: 800,
                    alignItems: 'center',
                    borderBottom: i === filtered.length - 1 ? 'none' : `1px solid ${tokens.line}`,
                    background: i % 2 === 0 ? tokens.paper : `${tokens.bgMuted}88`,
                    '&:hover': { background: tokens.accentSoft },
                  }}
                >
                  <Box sx={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: tokens.muted, fontWeight: 600 }}>
                    {String(i + 1).padStart(2, '0')}
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <CharThumb width={32} height={36} />
                    <Box>
                      <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 16, fontWeight: 600, lineHeight: 1.1 }}>{r.char}</Box>
                      <Chip label={r.status} sx={{ background: st.bg, color: st.fg, height: 16, fontSize: 8, letterSpacing: 1, mt: 0.25 }} />
                    </Box>
                  </Box>
                  <Box sx={{ fontSize: 12, color: tokens.ink2 }}>{r.player}</Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontWeight: 600, color: r.level >= 30 ? tokens.accent : tokens.ink }}>
                      {r.level}
                    </Box>
                  </Box>
                  <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: tokens.gold }}>
                    {(r.dracmas || 0).toLocaleString('pt-BR')}
                  </Box>
                  <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: '#5882C4' }}>
                    {(r.diamantes || 0).toLocaleString('pt-BR')}
                  </Box>
                  <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: '#C84848' }}>
                    {(r.rubis || 0).toLocaleString('pt-BR')}
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => openEdit(r, i)}
                      sx={{ fontSize: 10, px: 1.25, py: 0.5, minWidth: 0 }}
                    >
                      Editar
                    </Button>
                  </Box>
                </Box>
              ) : (
                /* Mobile card */
                <Box
                  key={`${r.player}-${r.char}`}
                  sx={{
                    px: 2.5, py: 2,
                    borderBottom: i === filtered.length - 1 ? 'none' : `1px solid ${tokens.line}`,
                    background: i % 2 === 0 ? tokens.paper : `${tokens.bgMuted}88`,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.25 }}>
                    <CharThumb width={40} height={46} sx={{ borderRadius: 1, flexShrink: 0 }} />
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 17, fontWeight: 600 }}>{r.char}</Box>
                      <Box sx={{ fontSize: 11, color: tokens.muted }}>{r.player}</Box>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
                      <Chip label={r.status} sx={{ background: st.bg, color: st.fg, height: 18, fontSize: 9, letterSpacing: 1 }} />
                      <Button size="small" variant="outlined" onClick={() => openEdit(r, i)} sx={{ fontSize: 9, px: 1, py: 0.25, minWidth: 0 }}>
                        Editar
                      </Button>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2, fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700, pt: 1.25, borderTop: `1px solid ${tokens.line}` }}>
                    <Box sx={{ color: tokens.gold }}>⬡ {(r.dracmas || 0).toLocaleString('pt-BR')}</Box>
                    <Box sx={{ color: '#5882C4' }}>◆ {(r.diamantes || 0).toLocaleString('pt-BR')}</Box>
                    <Box sx={{ color: '#C84848' }}>◆ {(r.rubis || 0).toLocaleString('pt-BR')}</Box>
                  </Box>
                </Box>
              );
            })}

            {filtered.length === 0 && (
              <Box sx={{ p: 8, textAlign: 'center', color: tokens.muted }}>
                <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, mb: 0.75 }}>Nenhum personagem encontrado</Box>
                <Box sx={{ fontSize: 12 }}>Ajuste a busca ou os filtros.</Box>
              </Box>
            )}
          </Box>
        </Card>

        {/* ── Resumo de circulação ── */}
        <Box
          sx={{
            p: { xs: 2.5, md: 3.5 },
            border: `1px solid ${tokens.line2}`,
            borderRadius: 3,
            background: `linear-gradient(135deg, ${tokens.paper} 0%, ${tokens.bgMuted} 100%)`,
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
            gap: 2,
          }}
        >
          {[
            { k: 'Dracmas em circulação',   v: totals.dracmas,   icon: '⬡', color: tokens.gold,   perChar: (totals.dracmas / charData.length).toFixed(0) },
            { k: 'Diamantes em circulação', v: totals.diamantes, icon: '◆', color: '#5882C4',     perChar: (totals.diamantes / charData.length).toFixed(0) },
            { k: 'Rubis em circulação',     v: totals.rubis,     icon: '◆', color: '#C84848',     perChar: (totals.rubis / charData.length).toFixed(0) },
          ].map(s => (
            <Box key={s.k}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.75 }}>
                <Box sx={{ fontSize: 12, color: s.color }}>{s.icon}</Box>
                <Box sx={{ fontSize: 9, fontFamily: 'JetBrains Mono, monospace', color: tokens.muted, letterSpacing: 1.5, fontWeight: 700 }}>{s.k.toUpperCase()}</Box>
              </Box>
              <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 500, color: s.color, lineHeight: 1, letterSpacing: '-1px' }}>
                {s.v.toLocaleString('pt-BR')}
              </Box>
              <Box sx={{ fontSize: 11, color: tokens.muted, mt: 0.5, fontFamily: 'JetBrains Mono, monospace' }}>
                ≈ {Number(s.perChar).toLocaleString('pt-BR')} por personagem
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ── Dialog: Editar saldo ── */}
      <Dialog
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
          <Box>
            <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600 }}>
              {editTarget?.char}
            </Box>
            <Box sx={{ fontSize: 11, color: tokens.muted }}>{editTarget?.player}</Box>
          </Box>
          <IconButton size="small" onClick={() => setEditTarget(null)} sx={{ color: tokens.muted }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ pt: 1 }}>
          {/* Saldos atuais */}
          <Box
            sx={{
              display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1,
              mb: 2.5, p: 1.5,
              background: tokens.bgMuted, borderRadius: 1.5,
              border: `1px solid ${tokens.line}`,
            }}
          >
            {[
              { k: 'Dracmas',   v: editTarget?.dracmas,   color: tokens.gold,   icon: '⬡' },
              { k: 'Diamantes', v: editTarget?.diamantes, color: '#5882C4',     icon: '◆' },
              { k: 'Rubis',     v: editTarget?.rubis,     color: '#C84848',     icon: '◆' },
            ].map(c => (
              <Box key={c.k} sx={{ textAlign: 'center' }}>
                <Box sx={{ fontSize: 12, color: c.color, mb: 0.25 }}>{c.icon}</Box>
                <Box sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: c.color }}>
                  {(c.v || 0).toLocaleString('pt-BR')}
                </Box>
                <Box sx={{ fontSize: 9, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', letterSpacing: 1 }}>{c.k.toUpperCase()}</Box>
              </Box>
            ))}
          </Box>

          {/* Operação */}
          <Box sx={{ mb: 2 }}>
            <Box sx={{ fontSize: 9, fontFamily: 'JetBrains Mono, monospace', color: tokens.muted, letterSpacing: 1.5, fontWeight: 700, mb: 1 }}>OPERAÇÃO</Box>
            <ToggleButtonGroup
              value={deltaOp} exclusive fullWidth
              onChange={(_, v) => v && setDeltaOp(v)}
              sx={{
                '& .MuiToggleButton-root': {
                  py: 1, fontSize: 13, fontWeight: 700, flex: 1,
                  '&.Mui-selected': { background: deltaOp === '+' ? '#0E1E0E' : '#200A0A', color: deltaOp === '+' ? '#58A866' : '#C84848' },
                },
              }}
            >
              <ToggleButton value="+">+ Adicionar</ToggleButton>
              <ToggleButton value="-">− Remover</ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Campos */}
          <Box sx={{ display: 'grid', gap: 1.5 }}>
            {[
              { k: 'dracmas',   label: '⬡ Dracmas',   color: tokens.gold  },
              { k: 'diamantes', label: '◆ Diamantes', color: '#5882C4'    },
              { k: 'rubis',     label: '◆ Rubis',     color: '#C84848'    },
            ].map(f => (
              <TextField
                key={f.k}
                label={f.label}
                type="number"
                value={delta[f.k]}
                onChange={e => setDelta(d => ({ ...d, [f.k]: e.target.value }))}
                placeholder="0"
                inputProps={{ min: 0 }}
                InputLabelProps={{ style: { color: f.color } }}
                sx={{
                  '& .MuiOutlinedInput-root.Mui-focused fieldset': { borderColor: f.color },
                  '& label.Mui-focused': { color: f.color },
                }}
              />
            ))}
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button onClick={() => setEditTarget(null)} variant="outlined" sx={{ flex: 1 }}>Cancelar</Button>
          <Button onClick={applyEdit} variant="contained" color="primary" sx={{ flex: 1 }}>
            Aplicar
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Dialog: Histórico ── */}
      <Dialog
        open={histOpen}
        onClose={() => setHistOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600 }}>Histórico de Transações</Box>
          <IconButton size="small" onClick={() => setHistOpen(false)} sx={{ color: tokens.muted }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          {MOCK_HISTORY.map((tx, i) => {
            const tc = TIPO_COLOR[tx.tipo] || TIPO_COLOR.manual;
            return (
              <Box
                key={tx.id}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '120px 1fr 1fr 200px' },
                  gap: { xs: 0.5, sm: 0 },
                  px: 3, py: 2,
                  alignItems: 'center',
                  borderBottom: i === MOCK_HISTORY.length - 1 ? 'none' : `1px solid ${tokens.line}`,
                  background: i % 2 === 0 ? 'transparent' : `${tokens.bgMuted}88`,
                }}
              >
                <Box sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: tokens.muted }}>{tx.ts}</Box>
                <Box>
                  <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 15, fontWeight: 600 }}>{tx.char}</Box>
                  <Box sx={{ fontSize: 11, color: tokens.muted }}>{tx.player}</Box>
                </Box>
                <Box>
                  <Chip label={tx.tipo} sx={{ background: tc.bg, color: tc.fg, height: 18, fontSize: 9, letterSpacing: 1 }} />
                  <Box sx={{ fontSize: 10, color: tokens.muted, mt: 0.5 }}>{tx.ref}</Box>
                </Box>
                <Box sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700, textAlign: { xs: 'left', sm: 'right' } }}>
                  {tx.dracmas !== 0 && (
                    <Box sx={{ color: tx.dracmas > 0 ? tokens.gold : '#C84848' }}>⬡ {fmt(tx.dracmas)}</Box>
                  )}
                  {tx.diamantes !== 0 && (
                    <Box sx={{ color: '#5882C4' }}>◆ {fmt(tx.diamantes)}</Box>
                  )}
                  {tx.rubis !== 0 && (
                    <Box sx={{ color: '#C84848' }}>◆ {fmt(tx.rubis)}</Box>
                  )}
                </Box>
              </Box>
            );
          })}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
