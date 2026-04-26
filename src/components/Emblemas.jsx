import { Box, Card, CardContent } from '@mui/material';
import { tokens } from '../theme';
import { SectionHeader } from './SectionHeader';
import { emblems } from '../data/character';

export default function Emblemas() {
  const unlocked = emblems.filter(e => !e.locked).length;
  const pct = (unlocked / emblems.length) * 100;

  return (
    <Box>
      <SectionHeader kicker="MURAL DE CONQUISTAS" title="Emblemas" action="Ver todos os 24" />
      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(4, 1fr)', sm: 'repeat(5, 1fr)', md: 'repeat(7, 1fr)' },
              gap: 2.5,
            }}
          >
            {emblems.map((e, i) => (
              <Box
                key={i}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1.25,
                  opacity: e.locked ? 0.35 : 1,
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    aspectRatio: '1 / 1.1',
                    background: e.locked
                      ? 'linear-gradient(135deg, #E6E3DC 0%, #D9D5CC 100%)'
                      : `linear-gradient(135deg, ${e.c} 0%, ${e.c}dd 100%)`,
                    clipPath: 'polygon(50% 0%, 100% 15%, 100% 70%, 50% 100%, 0 70%, 0 15%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: e.locked ? tokens.muted : '#FFF', fontSize: 28,
                    boxShadow: e.locked ? 'none' : `0 8px 20px ${e.c}33, inset 0 0 0 2px rgba(255,255,255,0.2)`,
                    fontFamily: 'Cormorant Garamond, serif',
                  }}
                >
                  {e.locked ? '⚿' : e.icon}
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ fontSize: 11, fontWeight: 700, color: tokens.ink, letterSpacing: 0.2, lineHeight: 1.2 }}>
                    {e.n}
                  </Box>
                  <Box sx={{ fontSize: 9, color: tokens.muted, mt: 0.25, fontFamily: 'JetBrains Mono, monospace', letterSpacing: 0.5 }}>
                    {e.d}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              mt: 4, pt: 3,
              borderTop: `1px solid ${tokens.line}`,
              display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap',
            }}
          >
            <Box sx={{ flex: 1, minWidth: 240 }}>
              <Box
                sx={{
                  display: 'flex', justifyContent: 'space-between',
                  fontSize: 10, color: tokens.muted, mb: 0.75,
                  fontFamily: 'JetBrains Mono, monospace', letterSpacing: 1,
                }}
              >
                <span>PROGRESSO</span>
                <span>{unlocked} / {emblems.length} DESBLOQUEADOS</span>
              </Box>
              <Box sx={{ height: 6, background: tokens.line, borderRadius: 3, overflow: 'hidden' }}>
                <Box
                  sx={{
                    width: `${pct}%`, height: '100%',
                    background: `linear-gradient(90deg, ${tokens.accent} 0%, ${tokens.gold} 100%)`,
                    borderRadius: 3, transition: 'width .3s ease',
                  }}
                />
              </Box>
            </Box>
            <Box sx={{ fontSize: 22, fontWeight: 700, color: tokens.ink, fontFamily: 'Cormorant Garamond, serif' }}>
              {pct.toFixed(1)}%
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
