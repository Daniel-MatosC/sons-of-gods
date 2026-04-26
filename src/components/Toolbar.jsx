import { Box, Stack } from '@mui/material';
import { tokens } from '../theme';

/**
 * Cabeçalho de página: breadcrumb fina (mono) + título grande + botões à direita.
 * Reaproveitado pelas páginas de player e de admin.
 */
export default function Toolbar({ breadcrumb, title, actions }) {
  return (
    <Box
      sx={{
        py: 2.5, px: { xs: 2, md: 5 },
        background: tokens.paper,
        borderBottom: `1px solid ${tokens.line}`,
        display: 'flex',
        alignItems: { xs: 'flex-start', md: 'center' },
        justifyContent: 'space-between',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 2,
      }}
    >
      <Box>
        {breadcrumb && (
          <Box sx={{ fontSize: 11, color: tokens.muted, letterSpacing: 1, mb: 0.5 }}>
            {breadcrumb}
          </Box>
        )}
        <Box
          component="h1"
          sx={{
            fontSize: { xs: 18, md: 22 },
            fontWeight: 700, color: tokens.ink, letterSpacing: '-0.3px',
            m: 0,
          }}
        >
          {title}
        </Box>
      </Box>
      {actions && (
        <Stack
          direction="row"
          spacing={1}
          sx={{
            width: { xs: '100%', md: 'auto' },
            overflowX: { xs: 'auto', md: 'visible' },
            '&::-webkit-scrollbar': { display: 'none' },
            '& > *': { flexShrink: 0 },
          }}
        >
          {actions}
        </Stack>
      )}
    </Box>
  );
}
