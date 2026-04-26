import { Box, Card, CardContent } from '@mui/material';
import { tokens } from '../theme';
import { SectionHeader } from './SectionHeader';
import { timeline } from '../data/character';

const tagColor = {
  'INÍCIO':  tokens.muted,
  'ARCO':    tokens.gold,
  'EVENTO':  tokens.accent,
  'TÍTULO':  tokens.ink,
  'VITÓRIA': tokens.gold,
  'MARCO':   tokens.accent,
  'EM JOGO': '#2E5C8A',
  'PREMIAÇÃO': '#2E6B3A',
};

export default function Timeline({ events = timeline }) {
  return (
    <Box>
      <SectionHeader kicker="LINHA DO TEMPO" title="Arcos vividos" action="Filtrar" />
      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 4.5 }, position: 'relative' }}>
          <Box
            sx={{
              position: 'absolute',
              left: { xs: 90, md: 200 },
              top: { xs: 16, md: 36 },
              bottom: { xs: 16, md: 36 },
              width: 1,
              background: tokens.line2,
            }}
          />

          <Box sx={{ display: 'grid', gap: 3.5 }}>
            {events.map((e, i) => (
              <Box
                key={i}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '70px 30px 1fr', md: '120px 40px 1fr' },
                  gap: 2.5,
                  alignItems: 'flex-start',
                }}
              >
                <Box
                  sx={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: { xs: 10, md: 11 },
                    color: tokens.muted,
                    fontWeight: 700, letterSpacing: 1,
                    textAlign: 'right', pt: 0.25,
                  }}
                >
                  {e.date}
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                  <Box
                    sx={{
                      width: 14, height: 14, borderRadius: '50%',
                      background: i === events.length - 1 ? tokens.accent : tokens.paper,
                      border: `2px solid ${i === events.length - 1 ? tokens.accent : tokens.ink}`,
                      mt: 0.4,
                      boxShadow: i === events.length - 1 ? `0 0 0 6px ${tokens.accentSoft}` : 'none',
                    }}
                  />
                </Box>

                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 0.75, flexWrap: 'wrap' }}>
                    <Box
                      sx={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontSize: { xs: 18, md: 22 },
                        fontWeight: 600, color: tokens.ink, letterSpacing: '-0.2px',
                      }}
                    >
                      {e.title}
                    </Box>
                    <Box
                      sx={{
                        px: 1, py: 0.375, borderRadius: 0.5,
                        fontSize: 9, fontWeight: 700, letterSpacing: 1,
                        fontFamily: 'JetBrains Mono, monospace',
                        background: `${tagColor[e.tag] || tokens.muted}14`,
                        color: tagColor[e.tag] || tokens.muted,
                        border: `1px solid ${tagColor[e.tag] || tokens.muted}44`,
                      }}
                    >
                      {e.tag}
                    </Box>
                  </Box>
                  <Box sx={{ fontSize: 13, color: tokens.ink2, lineHeight: 1.55 }}>
                    {e.desc}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
