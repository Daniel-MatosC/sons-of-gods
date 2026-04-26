import { Box } from '@mui/material';
import { tokens } from '../theme';
import { SectionHeader } from './SectionHeader';
import { passport } from '../data/character';

export default function Passaporte() {
  const fields = [
    ['TYPE',          passport.type],
    ['CODE',          passport.code],
    ['PASSPORT No.',  passport.number],
    ['SURNAME',       passport.surname],
    ['GIVEN NAMES',   passport.given],
    ['NATIONALITY',   passport.nationality],
    ['DATE OF BIRTH', passport.dob],
    ['DATE OF ISSUE', passport.doi],
  ];

  return (
    <Box>
      <SectionHeader kicker="DOCUMENTO OFICIAL" title="Passaporte Supernova" action="Emitir segunda via" />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          borderRadius: 2,
          overflow: 'hidden',
          border: `1px solid ${tokens.line}`,
        }}
      >
        {/* Capa */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #1a2e22 0%, #0f1c14 100%)',
            p: '48px 32px',
            color: '#D4B572',
            minHeight: 340,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent 0 6px, rgba(212,181,114,0.03) 6px 7px)' }} />
          <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <Box sx={{ fontSize: 11, letterSpacing: 4, mb: 0.5, fontFamily: 'JetBrains Mono, monospace', color: 'rgba(212,181,114,0.6)' }}>
              AUTORIDADE SUPERNOVA
            </Box>
            <Box sx={{ fontSize: 34, letterSpacing: 4, fontWeight: 500 }}>SUPERNOVA</Box>
          </Box>
          <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center' }}>
            <Box
              sx={{
                width: 120, height: 140, border: '2px solid #D4B572',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column', gap: 0.75,
                clipPath: 'polygon(50% 0, 100% 20%, 100% 80%, 50% 100%, 0 80%, 0 20%)',
              }}
            >
              <Box sx={{ fontSize: 32 }}>★</Box>
              <Box sx={{ fontSize: 8, letterSpacing: 2, fontFamily: 'JetBrains Mono, monospace' }}>MMXXVI</Box>
            </Box>
          </Box>
          <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', fontSize: 14, letterSpacing: 3, fontWeight: 500 }}>
            PASSAPORTE
          </Box>
        </Box>

        {/* Interior */}
        <Box
          sx={{
            background: '#F9F5EC',
            p: 3.5,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(-45deg, transparent 0 14px, rgba(139,30,30,0.03) 14px 15px)' }} />
          <Box
            sx={{
              position: 'relative', zIndex: 1,
              display: 'grid',
              gridTemplateColumns: '100px 1fr', gap: 2,
            }}
          >
            <Box
              sx={{
                height: 130,
                background: 'repeating-linear-gradient(45deg, #E8DFC9 0 1px, #F3ECD8 1px 10px)',
                border: `1px solid ${tokens.line2}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9, fontFamily: 'JetBrains Mono, monospace',
                color: tokens.muted, textAlign: 'center', p: 0.5,
              }}
            >
              [FOTO<br />3×4]
            </Box>
            <Box sx={{ display: 'grid', gap: 1, fontFamily: 'JetBrains Mono, monospace' }}>
              {fields.map(([k, v]) => (
                <Box key={k} sx={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 1, fontSize: 9 }}>
                  <Box sx={{ color: tokens.muted, letterSpacing: 0.5 }}>{k}</Box>
                  <Box sx={{ color: tokens.ink, fontWeight: 700, letterSpacing: 0.5 }}>{v}</Box>
                </Box>
              ))}
            </Box>
          </Box>

          <Box
            sx={{
              position: 'relative', zIndex: 1,
              mt: 2.5, p: 1.25,
              background: 'rgba(255,255,255,0.6)',
              borderTop: `1px dashed ${tokens.line2}`,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 10, color: tokens.ink, letterSpacing: 1, lineHeight: 1.4,
              wordBreak: 'break-all',
            }}
          >
            P&lt;SVNVANIR&lt;&lt;KAEL&lt;ERIKSON&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br />
            SN20260147&lt;1ISL0603141M2603028&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;4
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
