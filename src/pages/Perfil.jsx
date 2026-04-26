import { Box, Card, CardContent, Avatar, Chip } from '@mui/material';
import AppShell from '../components/AppShell';
import PlayerSidebar from '../components/PlayerSidebar';
import Toolbar from '../components/Toolbar';
import CharThumb from '../components/CharThumb';
import { Kicker } from '../components/SectionHeader';
import { tokens, hatch } from '../theme';

const data = {
  name: 'Lucas Ferreira', handle: '@lucas_fer',
  email: 'lucas@sonsofgods.com', discord: 'lucas#4712',
  joined: 'Jan 2024', characters: 3, sessions: 47, plan: 'Semideus',
};

const myChars = [
  { n: 'Kael Vanir',  p: 'Tyr',     st: 'ativo'      },
  { n: 'Aria Solis',  p: 'Apolo',   st: 'ativo'      },
  { n: 'Drahn Vex',   p: 'Hades',   st: 'aposentado' },
];

export default function Perfil() {
  return (
    <AppShell sidebar={<PlayerSidebar />} bottomNavValue="perfil">
      <Toolbar breadcrumb="CONTA" title="Perfil" />
      <Box
        sx={{
          p: { xs: 2, md: 5 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '320px 1fr' },
          gap: { xs: 3, md: 4 },
        }}
      >
        <Card>
          <CardContent sx={{ p: { xs: 2.5, md: 3.5 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar
              sx={{
                width: 160, height: 160, mb: 2.5,
                background: hatch('#E6E3DC', '#F2F0EA'),
                border: `1px dashed ${tokens.line2}`,
              }}
            >
              <Box sx={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: tokens.muted }}>[AVATAR]</Box>
            </Avatar>
            <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, textAlign: 'center', fontWeight: 500 }}>
              {data.name}
            </Box>
            <Box sx={{ textAlign: 'center', fontSize: 12, color: tokens.muted, mb: 2 }}>{data.handle}</Box>
            <Box sx={{ width: '100%', display: 'grid', gap: 1.25, pt: 2, borderTop: `1px solid ${tokens.line}` }}>
              {[
                ['Membro desde', data.joined],
                ['Personagens',  data.characters],
                ['Sessões',      data.sessions],
                ['Plano',        data.plan],
              ].map(([k, v]) => (
                <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <Box sx={{ color: tokens.muted }}>{k}</Box>
                  <Box sx={{ fontWeight: 600, color: tokens.ink }}>{v}</Box>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>

        <Box sx={{ display: 'grid', gap: 3 }}>
          <Card>
            <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
              <Kicker>DADOS PESSOAIS</Kicker>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                {[
                  ['Nome',     data.name],
                  ['Email',    data.email],
                  ['Usuário',  data.handle],
                  ['Discord',  data.discord],
                ].map(([k, v]) => (
                  <Box key={k} component="label" sx={{ display: 'grid', gap: 0.75 }}>
                    <Box sx={{ fontSize: 10, color: tokens.muted, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>{k}</Box>
                    <Box sx={{ p: '10px 12px', border: `1px solid ${tokens.line}`, borderRadius: 1, fontSize: 13, background: tokens.paper }}>
                      {v}
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
              <Kicker>MEUS PERSONAGENS</Kicker>
              <Box sx={{ display: 'grid', gap: 1.25 }}>
                {myChars.map(c => {
                  const st = tokens.status[c.st] || tokens.status.ativo;
                  return (
                    <Box
                      key={c.n}
                      sx={{
                        display: 'flex', alignItems: 'center', gap: 1.75,
                        p: 1.75,
                        border: `1px solid ${tokens.line}`, borderRadius: 1.25,
                        cursor: 'pointer',
                        transition: 'background-color .12s',
                        '&:hover': { background: tokens.bgMuted },
                      }}
                    >
                      <CharThumb width={44} height={44} sx={{ borderRadius: 1 }} />
                      <Box sx={{ flex: 1 }}>
                        <Box sx={{ fontWeight: 600, fontSize: 14 }}>{c.n}</Box>
                        <Box sx={{ fontSize: 11, color: tokens.muted }}>Filho de {c.p}</Box>
                      </Box>
                      <Chip
                        label={c.st}
                        sx={{
                          background: st.bg, color: st.fg,
                          fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', height: 22,
                        }}
                      />
                    </Box>
                  );
                })}
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </AppShell>
  );
}
