import { Box, Card, CardContent } from '@mui/material';
import { tokens } from '../theme';
import { Kicker } from './SectionHeader';
import { characteristics, titulos } from '../data/character';

export default function CaracteristicasTitulos() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        gap: 3,
      }}
    >
      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Kicker>CARACTERÍSTICAS</Kicker>
          <Box sx={{ display: 'grid', gap: 1.5 }}>
            {characteristics.map(([k, v]) => (
              <Box
                key={k}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr 1fr', sm: '160px 1fr' },
                  gap: 2,
                  pb: 1.25,
                  borderBottom: `1px dashed ${tokens.line}`,
                }}
              >
                <Box sx={{ fontSize: 11, fontWeight: 700, color: tokens.ink, letterSpacing: 0.3, textTransform: 'uppercase' }}>
                  {k}
                </Box>
                <Box sx={{ fontSize: 13, color: tokens.ink2 }}>{v}</Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Kicker sx={{ mb: 0 }}>10 PRINCIPAIS TÍTULOS</Kicker>
            <Box sx={{ fontSize: 10, color: tokens.muted, fontFamily: 'JetBrains Mono, monospace' }}>
              {titulos.length} / 10
            </Box>
          </Box>
          <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1.25 }}>
            {titulos.map((t, i) => (
              <Box
                key={t}
                component="li"
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '28px 1fr',
                  gap: 1.25,
                  alignItems: 'baseline',
                  pb: 1,
                  borderBottom: `1px dashed ${tokens.line}`,
                }}
              >
                <Box sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: tokens.muted, fontWeight: 600 }}>
                  {String(i + 1).padStart(2, '0')}
                </Box>
                <Box
                  sx={{
                    fontFamily: 'Cormorant Garamond, Georgia, serif',
                    fontSize: 17, fontStyle: 'italic', color: tokens.ink, lineHeight: 1.3,
                  }}
                >
                  {t}
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
