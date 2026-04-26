import { Box, Typography, Button } from '@mui/material';
import { tokens } from '../theme';

export function Kicker({ children, sx }) {
  return (
    <Typography variant="overline" component="div" sx={{ color: tokens.muted, mb: 1, ...sx }}>
      {children}
    </Typography>
  );
}

export function SectionHeader({ kicker, title, action, onAction }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        mb: 2.5,
        flexWrap: 'wrap',
        gap: 2,
      }}
    >
      <Box>
        {kicker && <Kicker sx={{ mb: 0.75 }}>{kicker}</Kicker>}
        <Typography
          variant="h2"
          sx={{ fontSize: { xs: 26, md: 34 }, color: tokens.ink, lineHeight: 1.05 }}
        >
          {title}
        </Typography>
      </Box>
      {action && (
        <Button variant="outlined" onClick={onAction}>
          {action}
        </Button>
      )}
    </Box>
  );
}
