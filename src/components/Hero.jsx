import { Box } from '@mui/material';
import { tokens, hatch, heroBackdrop } from '../theme';
import { character } from '../data/character';

export default function Hero({ data = character }) {
  const stats = [
    { k: 'ARCO ATUAL', v: data.arc                                    },
    { k: 'NÍVEL',      v: String(data.level)                          },
    { k: 'EMBLEMAS',   v: `${data.emblems.unlocked} / ${data.emblems.total}` },
    { k: 'INGRESSO',   v: data.joined                                 },
  ];

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        height: { xs: 380, md: 440 },
        background: heroBackdrop,
        overflow: 'hidden',
        color: '#FFF',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute', inset: 0,
          background: 'repeating-linear-gradient(0deg, transparent 0 40px, rgba(255,255,255,0.02) 40px 41px)',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute', right: -60, top: -40, width: 420, height: 520,
          background: 'radial-gradient(ellipse at center, rgba(176,138,62,0.25) 0%, transparent 60%)',
        }}
      />

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          height: '100%',
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2.5, md: 5 },
          position: 'relative',
        }}
      >
        {/* Avatar */}
        <Box
          sx={{
            flex: { md: '0 0 380px' },
            display: { xs: 'none', md: 'flex' },
            alignItems: 'flex-end',
          }}
        >
          <Box
            sx={{
              width: 360, height: 420,
              background: `linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.04) 100%), ${hatch('rgba(255,255,255,0.04)', 'rgba(255,255,255,0.08)')}`,
              border: '1px dashed rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: 1.25,
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            <Box sx={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5 }}>
              [AVATAR — ARTE IA]
            </Box>
            <Box sx={{ fontSize: 9, color: 'rgba(255,255,255,0.35)' }}>
              360 × 420 · recorte PNG
            </Box>
          </Box>
        </Box>

        {/* Info */}
        <Box
          sx={{
            flex: 1,
            py: { xs: 4, md: 7 },
            pl: { md: 7 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Box
            sx={{
              fontSize: 10, letterSpacing: 3, color: tokens.gold, fontWeight: 600,
              mb: 1.75, fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            SEMIDEUS · {data.status.toUpperCase()}
          </Box>
          <Box
            sx={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: { xs: 48, md: 68 }, lineHeight: 1, letterSpacing: '-1px', fontWeight: 500, mb: 1,
            }}
          >
            {data.given} <Box component="span" sx={{ fontStyle: 'italic', fontWeight: 400 }}>{data.surname}</Box>
          </Box>
          <Box sx={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', mb: 3.5, letterSpacing: 0.3 }}>
            Filho de <Box component="strong" sx={{ color: tokens.gold, fontWeight: 600 }}>{data.parent}</Box>
            {data.parentDesc && ` — ${data.parentDesc}`}
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, auto)' },
              gap: { xs: 2, md: 4 },
              pt: 3,
              borderTop: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            {stats.map(s => (
              <Box key={s.k}>
                <Box sx={{ fontSize: 9, letterSpacing: 2, color: 'rgba(255,255,255,0.5)', mb: 0.5, fontFamily: 'JetBrains Mono, monospace' }}>
                  {s.k}
                </Box>
                <Box sx={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.2px' }}>
                  {s.v}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
