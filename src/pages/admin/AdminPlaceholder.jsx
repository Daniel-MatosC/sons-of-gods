import { Box, Card, CardContent } from '@mui/material';
import AppShell from '../../components/AppShell';
import AdminSidebar from '../../components/AdminSidebar';
import Toolbar from '../../components/Toolbar';
import { Kicker } from '../../components/SectionHeader';
import { tokens } from '../../theme';

/**
 * Página placeholder pra seções admin ainda não implementadas
 * (Players · Eventos · Emblemas).
 */
export default function AdminPlaceholder({ breadcrumb, title, description }) {
  return (
    <AppShell sidebar={<AdminSidebar />} bottomNavValue="admin" hideBottomNav>
      <Toolbar breadcrumb={breadcrumb} title={title} />
      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <Card>
          <CardContent sx={{ p: { xs: 3, md: 6 }, textAlign: 'center' }}>
            <Kicker sx={{ justifyContent: 'center' }}>EM CONSTRUÇÃO</Kicker>
            <Box
              sx={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: { xs: 28, md: 36 },
                fontWeight: 500,
                color: tokens.ink,
                mb: 1.5,
              }}
            >
              {title}
            </Box>
            <Box sx={{ fontSize: 14, color: tokens.ink2, maxWidth: 480, mx: 'auto', lineHeight: 1.55 }}>
              {description || 'Esta seção do painel admin está em desenvolvimento. As regras e componentes já estão no design — bastará portar pro padrão das outras páginas.'}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </AppShell>
  );
}
