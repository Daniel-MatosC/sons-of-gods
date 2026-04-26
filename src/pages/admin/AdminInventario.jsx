import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

import AppShell from '../../components/AppShell';
import AdminSidebar from '../../components/AdminSidebar';
import Toolbar from '../../components/Toolbar';
import Inventario from '../../components/Inventario';

/**
 * Admin · Inventário externo (README rule 6).
 * Reaproveita o mesmo <Inventario readOnly /> usado no perfil do jogador,
 * com banner "MODO ADMIN" e botão de conceder item.
 */
export default function AdminInventario() {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Em produção: fetch(`/api/character/${slug}`).
  // Aqui, stub a partir do slug (caráter cosmético na breadcrumb).
  const charName = (slug || 'kael-vanir')
    .split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <AppShell sidebar={<AdminSidebar />} bottomNavValue="admin" hideBottomNav>
      <Toolbar
        breadcrumb={`ADMIN › PERSONAGENS › ${charName.toUpperCase()}`}
        title={`Inventário — ${charName}`}
        actions={
          <>
            <Button variant="outlined" onClick={() => navigate(-1)}>← Voltar</Button>
            <Button variant="contained" startIcon={<EditIcon sx={{ fontSize: 14 }} />}>
              Conceder item
            </Button>
          </>
        }
      />
      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <Inventario readOnly />
      </Box>
    </AppShell>
  );
}
