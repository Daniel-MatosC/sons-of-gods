import { Box, Button } from '@mui/material';
import ShareIcon from '@mui/icons-material/IosShare';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { useNavigate } from 'react-router-dom';

import AppShell from '../components/AppShell';
import PlayerSidebar from '../components/PlayerSidebar';
import Toolbar from '../components/Toolbar';
import Hero from '../components/Hero';
import CaracteristicasTitulos from '../components/CaracteristicasTitulos';
import Passaporte from '../components/Passaporte';
import Emblemas from '../components/Emblemas';
import Inventario from '../components/Inventario';
import TimelineComp from '../components/Timeline';
import { character } from '../data/character';

export default function PerfilPersonagem() {
  const navigate = useNavigate();
  return (
    <AppShell sidebar={<PlayerSidebar />} bottomNavValue="planilha">
      <Toolbar
        breadcrumb={`PLANILHA GERAL › ${character.name.toUpperCase()}`}
        title="Perfil do Personagem"
        actions={
          <>
            <Button variant="outlined" onClick={() => navigate('/planilha')}>← Voltar</Button>
            <Button variant="outlined" startIcon={<ShareIcon sx={{ fontSize: 14 }} />}>Compartilhar</Button>
            <Button variant="outlined" startIcon={<PictureAsPdfIcon sx={{ fontSize: 14 }} />}>Exportar PDF</Button>
          </>
        }
      />
      <Hero />
      <Box
        sx={{
          p: { xs: 2, md: 5 },
          pb: { xs: 6, md: 8 },
          display: 'grid',
          gap: { xs: 4, md: 5 },
        }}
      >
        <CaracteristicasTitulos />
        <Passaporte />
        <Emblemas />
        <Inventario />
        <TimelineComp />
      </Box>
    </AppShell>
  );
}
