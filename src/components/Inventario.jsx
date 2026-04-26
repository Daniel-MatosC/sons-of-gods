import { useState } from 'react';
import { Box, Card, Tabs, Tab, Chip } from '@mui/material';
import { tokens, hatch } from '../theme';
import { Kicker } from './SectionHeader';
import { inventoryData } from '../data/inventory';

/**
 * Inventário do personagem — 5 abas conforme spec do README:
 * Itens · Mascotes · Adicionais · Skins · Imóveis.
 *
 * Props:
 *  - readOnly: bool — modo admin/visualização externa (mostra banner)
 *  - data: objeto com as 5 listas (override para integração)
 */
export default function Inventario({ readOnly = false, data = inventoryData }) {
  const tabs = [
    { id: 'itens',      label: 'Itens',      count: data.itens.length      },
    { id: 'mascotes',   label: 'Mascotes',   count: data.mascotes.length   },
    { id: 'adicionais', label: 'Adicionais', count: data.adicionais.length },
    { id: 'skins',      label: 'Skins',      count: data.skins.length      },
    { id: 'imoveis',    label: 'Imóveis',    count: data.imoveis.length    },
  ];
  const [tab, setTab] = useState('itens');
  const items = data[tab];

  return (
    <Box>
      <Box
        sx={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          mb: 2.5, flexWrap: 'wrap', gap: 1.5,
        }}
      >
        <Box>
          <Kicker sx={{ mb: 0.75 }}>ACERVO DO PERSONAGEM</Kicker>
          <Box
            sx={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: { xs: 26, md: 34 }, letterSpacing: '-0.5px',
              color: tokens.ink, fontWeight: 500,
            }}
          >
            Inventário
          </Box>
        </Box>
        {readOnly && (
          <Box
            sx={{
              px: 1.5, py: 0.75,
              background: tokens.bgMuted, borderRadius: 0.75,
              fontSize: 10, letterSpacing: 1, fontFamily: 'JetBrains Mono, monospace',
              color: tokens.muted, fontWeight: 700,
            }}
          >
            👁 MODO ADMIN — VISUALIZAÇÃO
          </Box>
        )}
      </Box>

      <Card sx={{ overflow: 'hidden' }}>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="scrollable"
          scrollButtons={false}
          sx={{ borderBottom: `1px solid ${tokens.line}`, background: tokens.bgMuted }}
        >
          {tabs.map(t => (
            <Tab
              key={t.id}
              value={t.id}
              label={
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
                  {t.label}
                  <Box
                    component="span"
                    sx={{
                      px: 0.875, py: 0.25, borderRadius: 99,
                      background: tab === t.id ? tokens.ink : tokens.line,
                      color: tab === t.id ? tokens.paper : tokens.muted,
                      fontSize: 10, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {t.count}
                  </Box>
                </Box>
              }
            />
          ))}
        </Tabs>

        <Box
          sx={{
            p: { xs: 2, md: 3 },
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(auto-fill, minmax(220px, 1fr))' },
            gap: 2,
          }}
        >
          {items.map((it, i) => {
            const r = tokens.rarity[it.rarity];
            return (
              <Box
                key={i}
                sx={{
                  border: `1px solid ${tokens.line}`,
                  borderRadius: 1.5, overflow: 'hidden',
                  display: 'flex', flexDirection: 'column',
                  background: tokens.paper,
                  transition: 'transform .15s ease, box-shadow .15s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: `0 8px 20px -10px ${r.fg}33`,
                  },
                }}
              >
                <Box
                  sx={{
                    aspectRatio: '1/1',
                    background: hatch(r.ring + '55', r.bg),
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderBottom: `1px solid ${tokens.line}`,
                    position: 'relative',
                  }}
                >
                  <Box sx={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: r.fg, letterSpacing: 1 }}>
                    [IA]
                  </Box>
                  {it.qty != null && (
                    <Box
                      sx={{
                        position: 'absolute', top: 8, right: 8,
                        background: tokens.ink, color: tokens.paper, fontSize: 11, fontWeight: 700,
                        px: 1, py: 0.375, borderRadius: 99, fontFamily: 'JetBrains Mono, monospace',
                      }}
                    >
                      ×{it.qty}
                    </Box>
                  )}
                  {it.lvl != null && (
                    <Box
                      sx={{
                        position: 'absolute', top: 8, right: 8,
                        background: tokens.paper, color: tokens.ink, fontSize: 10, fontWeight: 700,
                        px: 1, py: 0.375, borderRadius: 99,
                        border: `1px solid ${tokens.line}`,
                        fontFamily: 'JetBrains Mono, monospace',
                      }}
                    >
                      LV {it.lvl}
                    </Box>
                  )}
                </Box>
                <Box sx={{ p: 1.75, flex: 1, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                  <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 600, color: tokens.ink, lineHeight: 1.15 }}>
                    {it.n}
                  </Box>
                  <Chip
                    label={it.rarity}
                    size="small"
                    sx={{
                      alignSelf: 'flex-start',
                      background: r.bg, color: r.fg,
                      letterSpacing: 1.5,
                      fontSize: 9, fontWeight: 700,
                    }}
                  />
                  <Box sx={{ fontSize: 12, color: tokens.ink2, lineHeight: 1.4 }}>{it.d}</Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Card>
    </Box>
  );
}
