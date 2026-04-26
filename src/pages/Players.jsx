import { Box, Card, CardContent, TextField, Button, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AppShell from '../components/AppShell';
import PlayerSidebar from '../components/PlayerSidebar';
import Toolbar from '../components/Toolbar';
import { tokens } from '../theme';
import { players } from '../data/roster';

export default function Players() {
  return (
    <AppShell sidebar={<PlayerSidebar />} bottomNavValue="players">
      <Toolbar
        breadcrumb="COMUNIDADE"
        title="Players"
      />
      <Box sx={{ p: { xs: 2, md: 5 } }}>
        {/* Search + filtros */}
        <Box sx={{ display: 'flex', gap: 1.5, mb: 3, flexWrap: 'wrap' }}>
          <TextField
            placeholder="Buscar por nome, usuário ou personagem…"
            sx={{ flex: 1, minWidth: 240 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: tokens.muted, fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
          />
          <Button variant="outlined">Todos</Button>
          <Button variant="outlined">Online</Button>
          <Button variant="outlined">Meus amigos</Button>
          <Button variant="contained">+ Convidar player</Button>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2.5,
          }}
        >
          {players.map(p => (
            <Card key={p.u}>
              <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.75 }}>
                {/* README rule 2: nenhuma foto pra player. Texto only. */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 0.5 }}>
                    <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontWeight: 600 }}>
                      {p.n}
                    </Box>
                    <Box
                      sx={{
                        width: 8, height: 8, borderRadius: '50%',
                        background: p.status === 'online' ? '#4A9960' : tokens.muted,
                      }}
                    />
                  </Box>
                  <Box sx={{ fontSize: 11, color: tokens.muted, mb: 0.75 }}>{p.u}</Box>
                  <Box
                    sx={{
                      display: 'flex', gap: 1.5, fontSize: 10,
                      color: tokens.ink2, fontFamily: 'JetBrains Mono, monospace', letterSpacing: 0.5,
                    }}
                  >
                    <span>{p.chars} PERSONAGENS</span>
                    <span>·</span>
                    <span>ATIVO {p.last}</span>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </AppShell>
  );
}
