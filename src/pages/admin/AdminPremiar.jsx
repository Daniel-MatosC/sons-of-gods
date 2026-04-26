import { useState, useMemo } from 'react';
import {
  Box, Card, CardContent, Button, IconButton, Checkbox,
  TextField, ToggleButton, ToggleButtonGroup, useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';

import AppShell from '../../components/AppShell';
import AdminSidebar from '../../components/AdminSidebar';
import Toolbar from '../../components/Toolbar';
import { tokens } from '../../theme';
import { REWARD_BASE, XP_PER_LEVEL } from '../../data/inventory';

const initialRows = [
  { p: 'Lucas Ferreira',  c: 'Kael Vanir',      selected: true,  n: 5, mult: 2 },
  { p: 'Marina Costa',    c: 'Aria Solis',      selected: true,  n: 3, mult: 1 },
  { p: 'Rafael Silva',    c: 'Drahn Vex',       selected: false, n: 0, mult: 1 },
  { p: 'Julia Mendes',    c: 'Sura Kaede',      selected: true,  n: 2, mult: 3 },
  { p: 'Thiago Reis',     c: 'Eryx Moro',       selected: true,  n: 4, mult: 1 },
  { p: 'Beatriz Alves',   c: 'Nima Anshar',     selected: false, n: 0, mult: 1 },
  { p: 'Carlos Tavares',  c: 'Vala Hjalti',     selected: true,  n: 1, mult: 2 },
  { p: 'Bruno Salles',    c: 'Rónán Creag',     selected: true,  n: 6, mult: 1 },
  { p: 'Fernanda Gil',    c: 'Nyx Corelle',     selected: true,  n: 3, mult: 2 },
  { p: 'Pedro Machado',   c: 'Okonkwo Adé',     selected: true,  n: 4, mult: 1 },
];

const tipos = [
  { k: 'Missões',  d: 'Por número de missões feitas',     active: true  },
  { k: 'Evento',   d: 'Premiação fixa de evento',          active: false },
  { k: 'Manual',   d: 'Valor livre personagem a personagem', active: false },
  { k: 'Emblema',  d: 'Conceder emblema específico',       active: false },
];

export default function AdminPremiar() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const [rows, setRows] = useState(initialRows);
  const [globalMult, setGlobalMult] = useState(1);
  const [tipo, setTipo] = useState('Missões');

  const update = (i, key, val) => {
    const next = rows.slice();
    next[i] = { ...next[i], [key]: val };
    setRows(next);
  };

  const totals = useMemo(() => {
    const selected = rows.filter(r => r.selected).length;
    const missoes = rows.reduce((a, r) => a + (r.selected ? r.n : 0), 0);
    const weighted = rows.reduce((a, r) => {
      if (!r.selected) return a;
      const eff = r.mult === 1 ? globalMult : r.mult;
      return a + r.n * eff;
    }, 0);
    return {
      selected,
      missoes,
      weighted,
      xp:        weighted * REWARD_BASE.xp,
      niveis:    (weighted * REWARD_BASE.xp) / XP_PER_LEVEL,
      diamantes: weighted * REWARD_BASE.diamante,
      rubys:     weighted * REWARD_BASE.ruby,
      dracmas:   weighted * REWARD_BASE.dracma,
    };
  }, [rows, globalMult]);

  return (
    <AppShell sidebar={<AdminSidebar />} bottomNavValue="admin" hideBottomNav>
      <Toolbar
        breadcrumb="ADMIN › PREMIAR"
        title="Adicionar Premiação — Missões"
        actions={
          <>
            <Button variant="outlined">Cancelar</Button>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<CheckIcon sx={{ fontSize: 14 }} />}
              sx={{ background: tokens.accent, '&:hover': { background: '#6E1717' } }}
            >
              Salvar e Distribuir
            </Button>
          </>
        }
      />

      <Box sx={{ p: { xs: 2, md: 4 }, display: 'grid', gap: 3 }}>
        {/* Etapa 1 — Tipo */}
        <Card>
          <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
            <Box sx={{ fontSize: 9, letterSpacing: 2, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, mb: 1.25 }}>
              ETAPA 1 · TIPO DE PREMIAÇÃO
            </Box>
            <Box sx={{ display: 'flex', gap: 1.25, flexWrap: 'wrap' }}>
              {tipos.map(t => (
                <Box
                  key={t.k}
                  onClick={() => setTipo(t.k)}
                  sx={{
                    flex: '1 1 220px',
                    p: 2, borderRadius: 1.5,
                    border: tipo === t.k ? `2px solid ${tokens.ink}` : `1px solid ${tokens.line}`,
                    background: tipo === t.k ? tokens.bgMuted : tokens.paper,
                    cursor: 'pointer',
                    transition: 'all .12s',
                  }}
                >
                  <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontWeight: 600 }}>{t.k}</Box>
                  <Box sx={{ fontSize: 11, color: tokens.muted, mt: 0.25 }}>{t.d}</Box>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Etapa 2 — Parâmetros globais */}
        <Card>
          <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
            <Box sx={{ fontSize: 9, letterSpacing: 2, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, mb: 2 }}>
              ETAPA 2 · PARÂMETROS GLOBAIS
            </Box>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(auto-fit, minmax(220px, 1fr))' },
                gap: 2.5,
              }}
            >
              <Box sx={{ gridColumn: '1 / -1' }}>
                <Box sx={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: tokens.muted, textTransform: 'uppercase', mb: 0.75 }}>
                  Recompensa por missão (base)
                </Box>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(auto-fit, minmax(150px, 1fr))' },
                    gap: 1,
                  }}
                >
                  {[
                    { k: 'XP',       v: REWARD_BASE.xp,       i: '✧', c: '#6B6B6B' },
                    { k: 'Diamante', v: REWARD_BASE.diamante, i: '◆', c: '#2E5C8A' },
                    { k: 'Ruby',     v: REWARD_BASE.ruby,     i: '♦', c: '#8B1E1E' },
                    { k: 'Dracma',   v: REWARD_BASE.dracma,   i: '⊙', c: '#B08A3E' },
                  ].map(b => (
                    <Box
                      key={b.k}
                      sx={{
                        p: '10px 12px', border: `1px solid ${tokens.line}`, borderRadius: 1, background: tokens.bgMuted,
                        fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700,
                        display: 'flex', alignItems: 'center', gap: 1,
                      }}
                    >
                      <Box component="span" sx={{ color: b.c, fontSize: 16 }}>{b.i}</Box>
                      <Box component="span" sx={{ color: tokens.muted, fontSize: 9, letterSpacing: 1 }}>{b.k.toUpperCase()}</Box>
                      <Box component="span" sx={{ ml: 'auto' }}>{b.v}</Box>
                    </Box>
                  ))}
                </Box>
                <Box sx={{ fontSize: 10, color: tokens.muted, mt: 0.75 }}>
                  {REWARD_BASE.xp} XP ≈ {(REWARD_BASE.xp / XP_PER_LEVEL).toFixed(2)} nível por missão. {XP_PER_LEVEL} XP = 1 nível.
                </Box>
              </Box>

              <Box>
                <Box sx={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: tokens.muted, textTransform: 'uppercase', mb: 0.75 }}>
                  Multiplicador Ativo (geral)
                </Box>
                <ToggleButtonGroup
                  value={globalMult}
                  exclusive
                  onChange={(_, v) => v !== null && setGlobalMult(v)}
                  fullWidth
                  sx={{
                    '& .MuiToggleButton-root': {
                      flex: 1, py: 1.25, borderRadius: 1, fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 13, fontWeight: 700, color: tokens.ink,
                      '&.Mui-selected': { background: tokens.ink, color: tokens.paper, borderColor: tokens.ink },
                      '&.Mui-selected:hover': { background: tokens.ink },
                    },
                  }}
                >
                  {[1, 2, 3, 4].map(m => (
                    <ToggleButton key={m} value={m}>{m}x</ToggleButton>
                  ))}
                </ToggleButtonGroup>
                <Box sx={{ fontSize: 10, color: tokens.muted, mt: 0.75 }}>
                  Aplica nos que estão em 1x. Multiplicadores individuais prevalecem.
                </Box>
              </Box>

              <Box>
                <Box sx={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: tokens.muted, textTransform: 'uppercase', mb: 0.75 }}>
                  Referência
                </Box>
                <TextField placeholder="Ex: Arco Ragnarok · sessão 14" fullWidth />
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Etapa 3 — Personagens */}
        <Card sx={{ overflow: 'hidden' }}>
          <Box
            sx={{
              p: '20px 24px',
              borderBottom: `1px solid ${tokens.line}`,
              background: tokens.bgMuted,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexWrap: 'wrap', gap: 1.25,
            }}
          >
            <Box>
              <Box sx={{ fontSize: 9, letterSpacing: 2, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
                ETAPA 3 · MARCAR QUEM RECEBE
              </Box>
              <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, mt: 0.25 }}>
                Planilha de personagens
              </Box>
            </Box>
            <Box sx={{ fontSize: 11, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', letterSpacing: 0.5 }}>
              {totals.selected} / {rows.length} MARCADOS
            </Box>
          </Box>

          {isDesktop ? (
            <PremiarTableDesktop rows={rows} update={update} globalMult={globalMult} />
          ) : (
            <PremiarCardsMobile rows={rows} update={update} />
          )}
        </Card>

        {/* Resumo */}
        <Box sx={{ background: tokens.ink, color: tokens.paper, borderRadius: 2, p: { xs: 2.5, md: 3 } }}>
          <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1.25 }}>
            <Box sx={{ fontSize: 9, letterSpacing: 2, color: 'rgba(255,255,255,0.5)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
              RESUMO DA DISTRIBUIÇÃO
            </Box>
            <Box sx={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>
              {totals.selected} personagens · {totals.missoes} missões
            </Box>
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(auto-fit, minmax(140px, 1fr))' },
              gap: 1.75, mb: 2.25,
            }}
          >
            {[
              { k: 'NÍVEIS',    v: '+' + totals.niveis.toFixed(1),                     i: '✧', c: '#D4D4D4' },
              { k: 'DIAMANTES', v: totals.diamantes.toLocaleString('pt-BR'),           i: '◆', c: '#7BA8D4' },
              { k: 'RUBYS',     v: totals.rubys.toLocaleString('pt-BR'),               i: '♦', c: '#D47B7B' },
              { k: 'DRACMAS',   v: totals.dracmas.toLocaleString('pt-BR'),             i: '⊙', c: '#D4B572' },
            ].map(t => (
              <Box key={t.k} sx={{ p: 1.75, background: 'rgba(255,255,255,0.05)', borderRadius: 1.25, border: '1px solid rgba(255,255,255,0.08)' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.75 }}>
                  <Box component="span" sx={{ fontSize: 16, color: t.c }}>{t.i}</Box>
                  <Box sx={{ fontSize: 8, letterSpacing: 2, color: 'rgba(255,255,255,0.5)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
                    {t.k}
                  </Box>
                </Box>
                <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 30, fontWeight: 500, color: t.c, lineHeight: 1 }}>
                  {t.v}
                </Box>
              </Box>
            ))}
          </Box>
          <Button
            fullWidth
            variant="contained"
            startIcon={<CheckIcon />}
            sx={{
              py: 1.75,
              background: tokens.accent,
              fontSize: 13, fontWeight: 700, letterSpacing: 1,
              '&:hover': { background: '#6E1717' },
            }}
          >
            CONFIRMAR E DISTRIBUIR
          </Button>
        </Box>
      </Box>
    </AppShell>
  );
}

function Stepper({ value, onChange, min = 0, max = 99 }) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', border: `1px solid ${tokens.line2}`, borderRadius: 1, overflow: 'hidden', background: tokens.paper }}>
      <IconButton size="small" onClick={() => onChange(Math.max(min, value - 1))} sx={{ width: 30, height: 30, borderRadius: 0 }}>
        <RemoveIcon sx={{ fontSize: 14 }} />
      </IconButton>
      <Box sx={{ minWidth: 38, px: 1.25, py: 1, textAlign: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700, borderLeft: `1px solid ${tokens.line}`, borderRight: `1px solid ${tokens.line}` }}>
        {value}
      </Box>
      <IconButton size="small" onClick={() => onChange(Math.min(max, value + 1))} sx={{ width: 30, height: 30, borderRadius: 0 }}>
        <AddIcon sx={{ fontSize: 14 }} />
      </IconButton>
    </Box>
  );
}

function MultPicker({ value, onChange, sm = false }) {
  return (
    <Box sx={{ display: 'inline-flex', gap: 0.375 }}>
      {[1, 2, 3, 4].map(m => (
        <Box
          key={m}
          component="button"
          onClick={() => onChange(m)}
          sx={{
            width: sm ? 28 : 34, height: sm ? 26 : 30, borderRadius: 0.75, cursor: 'pointer',
            border: value === m ? `2px solid ${tokens.ink}` : `1px solid ${tokens.line2}`,
            background: value === m ? tokens.ink : tokens.paper,
            color: value === m ? tokens.paper : tokens.ink2,
            fontSize: sm ? 9 : 10, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          {m}x
        </Box>
      ))}
    </Box>
  );
}

function PremiarTableDesktop({ rows, update, globalMult }) {
  const cols = '40px 1fr 1.1fr 130px 180px 1.1fr';
  return (
    <>
      <Box
        sx={{
          display: 'grid', gridTemplateColumns: cols,
          py: 1.5, px: 2.5, background: tokens.bgMuted, borderBottom: `1px solid ${tokens.line}`,
          fontSize: 10, letterSpacing: 1.3, color: tokens.muted, fontWeight: 700,
          fontFamily: 'JetBrains Mono, monospace',
        }}
      >
        <Box />
        <Box>PLAYER</Box>
        <Box>PERSONAGEM</Box>
        <Box sx={{ textAlign: 'center' }}>MISSÕES</Box>
        <Box sx={{ textAlign: 'center' }}>MULTIPLIC.</Box>
        <Box sx={{ textAlign: 'right' }}>GANHOS</Box>
      </Box>
      {rows.map((r, i) => {
        const eff = r.mult === 1 ? globalMult : r.mult;
        const w = r.selected ? r.n * eff : 0;
        const d = w * REWARD_BASE.diamante;
        const ru = w * REWARD_BASE.ruby;
        const dr = w * REWARD_BASE.dracma;
        const lv = (w * REWARD_BASE.xp) / XP_PER_LEVEL;
        return (
          <Box
            key={`${r.p}-${r.c}`}
            sx={{
              display: 'grid', gridTemplateColumns: cols,
              py: 1.75, px: 2.5,
              borderBottom: i === rows.length - 1 ? 'none' : `1px solid ${tokens.line}`,
              alignItems: 'center', opacity: r.selected ? 1 : 0.5,
              background: i % 2 === 0 ? tokens.paper : 'rgba(242,240,234,0.4)',
            }}
          >
            <Checkbox
              checked={r.selected}
              onChange={e => update(i, 'selected', e.target.checked)}
              sx={{ color: tokens.line2, '&.Mui-checked': { color: tokens.ink } }}
            />
            <Box sx={{ fontSize: 13, fontWeight: 500, color: tokens.ink2 }}>{r.p}</Box>
            <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 16, fontWeight: 600 }}>{r.c}</Box>
            <Box sx={{ textAlign: 'center' }}>
              <Stepper value={r.n} onChange={v => update(i, 'n', v)} />
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <MultPicker value={r.mult} onChange={v => update(i, 'mult', v)} />
            </Box>
            <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: w > 0 ? tokens.ink : tokens.muted, lineHeight: 1.5 }}>
              <Box>+{lv.toFixed(1)} <Box component="span" sx={{ color: tokens.muted, fontSize: 9 }}>LV</Box></Box>
              <Box sx={{ color: '#2E5C8A' }}>◆ {d.toLocaleString('pt-BR')}</Box>
              <Box>
                <Box component="span" sx={{ color: '#8B1E1E' }}>♦ {ru.toLocaleString('pt-BR')}</Box>
                {' '}
                <Box component="span" sx={{ color: '#B08A3E' }}>⊙ {dr.toLocaleString('pt-BR')}</Box>
              </Box>
            </Box>
          </Box>
        );
      })}
    </>
  );
}

function PremiarCardsMobile({ rows, update }) {
  return (
    <Box sx={{ p: 1.5, display: 'grid', gap: 1.25 }}>
      {rows.map((r, i) => (
        <Box
          key={`${r.p}-${r.c}`}
          sx={{
            background: tokens.paper, border: `1px solid ${tokens.line}`,
            borderRadius: 1.25, p: 1.5, opacity: r.selected ? 1 : 0.55,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.25 }}>
            <Checkbox
              checked={r.selected}
              onChange={e => update(i, 'selected', e.target.checked)}
              sx={{ p: 0.5, color: tokens.line2, '&.Mui-checked': { color: tokens.ink } }}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 15, fontWeight: 600, lineHeight: 1.1 }}>{r.c}</Box>
              <Box sx={{ fontSize: 10, color: tokens.muted }}>{r.p}</Box>
            </Box>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            <Box>
              <Box sx={{ fontSize: 8, letterSpacing: 1.5, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, mb: 0.5 }}>MISSÕES</Box>
              <Stepper value={r.n} onChange={v => update(i, 'n', v)} />
            </Box>
            <Box>
              <Box sx={{ fontSize: 8, letterSpacing: 1.5, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, mb: 0.5 }}>MULT.</Box>
              <MultPicker value={r.mult} onChange={v => update(i, 'mult', v)} sm />
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
