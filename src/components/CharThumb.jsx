import { Box } from '@mui/material';
import { tokens, hatch } from '../theme';

/**
 * Placeholder de "arte IA" do personagem — estampa hachurada com label "IA".
 * Quando rolar a integração com geração de imagem, troca o `content` pelo
 * <img src={url} /> do personagem. README rule 2: SÓ personagens têm arte —
 * players nunca.
 */
export default function CharThumb({ width = 36, height = 40, label = 'IA', src, alt, sx }) {
  if (src) {
    return (
      <Box
        component="img"
        src={src}
        alt={alt || label}
        sx={{
          width, height, objectFit: 'cover',
          border: `1px solid ${tokens.line2}`, borderRadius: 1, flexShrink: 0,
          ...sx,
        }}
      />
    );
  }
  return (
    <Box
      aria-hidden="true"
      sx={{
        width, height,
        background: hatch('#E6E3DC', '#F2F0EA'),
        border: `1px solid ${tokens.line2}`,
        borderRadius: 1, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'JetBrains Mono, monospace', fontSize: 8, color: tokens.muted,
        letterSpacing: 0.5,
        ...sx,
      }}
    >
      {label}
    </Box>
  );
}
