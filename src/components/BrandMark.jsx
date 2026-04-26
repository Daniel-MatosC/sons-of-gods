import { Box, Typography } from '@mui/material';
import { tokens } from '../theme';

export default function BrandMark({ subtitle }) {
  return (
    <Box sx={{ textAlign: 'center' }}>
      <Box sx={{ fontSize: 11, letterSpacing: 4, color: tokens.muted, mb: 0.75 }}>⚘</Box>
      <Typography
        component="div"
        sx={{
          fontFamily: 'Cormorant Garamond, Georgia, serif',
          fontSize: 20, letterSpacing: 3, fontWeight: 500, color: tokens.ink,
        }}
      >
        SONS <Box component="i" sx={{ fontStyle: 'italic', fontWeight: 400 }}>of</Box> GODS
      </Typography>
      {subtitle && (
        <Box
          sx={{
            fontSize: 9, letterSpacing: 3, color: tokens.accent,
            fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, mt: 0.75,
          }}
        >
          {subtitle}
        </Box>
      )}
    </Box>
  );
}
