import { Box, Avatar, Chip, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import AppShell from '../components/AppShell';
import PlayerSidebar from '../components/PlayerSidebar';
import CharThumb from '../components/CharThumb';
import { tokens, heroBackdrop } from '../theme';

const data = {
  name: 'Mateus Augusto', handle: '@mateus_aug',
  id: '1234', plan: 'VIP BLACK',
  joined: 'Jan 2024', characters: 3, sessions: 47,
};

const myChars = [
  { n: 'Kael Vanir',  p: 'Tyr',     st: 'ativo',   dracmas: 4820,  diamantes: 1240, rubis: 85,  nivel: 24 },
  { n: 'Aria Solis',  p: 'Apolo',   st: 'ativo',   dracmas: 3210,  diamantes:  980, rubis: 62,  nivel: 22 },
  { n: 'Drahn Vex',   p: 'Hades',   st: 'aposentado', dracmas: 8940, diamantes: 3100, rubis: 210, nivel: 31 },
];

export default function Perfil() {
  return (
    <AppShell sidebar={<PlayerSidebar />} bottomNavValue="perfil">
      <Box sx={{ p: { xs: 2, md: 4 }, display: 'grid', gap: 3 }}>

        {/* ── Card de perfil do jogador (referência) ─────────── */}
        <Box
          sx={{
            borderRadius: 3,
            overflow: 'hidden',
            border: `1px solid ${tokens.line2}`,
            background: heroBackdrop,
            position: 'relative',
          }}
        >
          {/* Overlay de partículas / brilho */}
          <Box
            sx={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: 'radial-gradient(circle at 70% 40%, rgba(192,154,48,0.08) 0%, transparent 60%)',
            }}
          />

          <Box
            sx={{
              position: 'relative', zIndex: 1,
              p: { xs: 2.5, md: 3.5 },
              display: 'flex', alignItems: 'center', gap: { xs: 2.5, md: 4 },
              flexWrap: 'wrap',
            }}
          >
            {/* Avatar */}
            <Box sx={{ position: 'relative', flexShrink: 0 }}>
              <Avatar
                sx={{
                  width: { xs: 90, md: 120 }, height: { xs: 90, md: 120 },
                  border: `3px solid ${tokens.gold}`,
                  boxShadow: `0 0 0 1px ${tokens.line2}, 0 0 24px rgba(212,170,72,0.25)`,
                  background: `${tokens.bgMuted}`,
                  color: tokens.muted,
                  fontSize: 11,
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                [AVATAR]
              </Avatar>
              {/* VIP badge */}
              <Box
                sx={{
                  position: 'absolute', bottom: -6, left: '50%', transform: 'translateX(-50%)',
                  background: `linear-gradient(135deg, ${tokens.accent} 0%, ${tokens.gold} 100%)`,
                  color: '#0D0906',
                  fontSize: 9, fontWeight: 800, letterSpacing: 1.5,
                  px: 1.25, py: 0.4,
                  borderRadius: 10,
                  fontFamily: 'JetBrains Mono, monospace',
                  whiteSpace: 'nowrap',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                ♛ VIP
              </Box>
            </Box>

            {/* Título */}
            <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: { xs: 26, md: 36 }, fontWeight: 600, color: tokens.ink, letterSpacing: 2, textTransform: 'uppercase', lineHeight: 1 }}>
              Perfil do Jogador
            </Box>

            {/* Campos ID + Nome */}
            <Box sx={{ display: 'flex', gap: { xs: 3, md: 5 }, flexWrap: 'wrap', ml: { xs: 0, md: 2 } }}>
              {[
                { label: 'ID', icon: '✦', value: data.id },
                { label: 'NOME', icon: '◉', value: data.name },
              ].map(f => (
                <Box key={f.label}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                    <Box sx={{ fontSize: 10, color: tokens.accent }}>{f.icon}</Box>
                    <Box sx={{ fontSize: 9, fontFamily: 'JetBrains Mono, monospace', color: tokens.muted, letterSpacing: 1.5, fontWeight: 700 }}>{f.label}</Box>
                  </Box>
                  <Box sx={{ fontSize: { xs: 14, md: 17 }, fontWeight: 600, color: tokens.ink }}>{f.value}</Box>
                </Box>
              ))}
            </Box>

            {/* Badges e ações à direita */}
            <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  display: 'flex', alignItems: 'center', gap: 0.75,
                  px: 2, py: 1,
                  border: `1px solid ${tokens.gold}`,
                  borderRadius: 99,
                  background: 'rgba(212,170,72,0.08)',
                  cursor: 'default',
                }}
              >
                <Box sx={{ color: tokens.gold, fontSize: 14 }}>♛</Box>
                <Box sx={{ fontSize: 11, fontWeight: 700, color: tokens.gold, letterSpacing: 1, fontFamily: 'JetBrains Mono, monospace' }}>VIP BLACK</Box>
              </Box>
              <IconButton
                size="small"
                sx={{
                  width: 36, height: 36,
                  border: `1px solid ${tokens.line2}`,
                  borderRadius: 2,
                  color: tokens.ink2,
                  '&:hover': { borderColor: tokens.accent, color: tokens.accent, background: tokens.accentSoft },
                }}
              >
                <EditIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* ── Tabela de Personagens ─────────────────────────────── */}
        <Box
          sx={{
            borderRadius: 3,
            border: `1px solid ${tokens.line}`,
            overflow: 'hidden',
            background: tokens.paper,
          }}
        >
          {/* Cabeçalho da seção */}
          <Box
            sx={{
              display: 'flex', alignItems: 'center', gap: 1.5,
              px: { xs: 2.5, md: 3 }, py: 2.25,
              borderBottom: `1px solid ${tokens.line}`,
              background: tokens.bgMuted,
            }}
          >
            <Box sx={{ fontSize: 18, color: tokens.accent }}>⚔</Box>
            <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', color: tokens.ink }}>
              Personagens
            </Box>
            <Box sx={{ width: 40, height: 1, background: tokens.line2, ml: 0.5 }} />
          </Box>

          {/* Header da tabela — desktop */}
          <Box
            sx={{
              display: { xs: 'none', md: 'grid' },
              gridTemplateColumns: '40px 1.4fr 1.2fr 80px 1fr 110px 110px 95px',
              px: 3, py: 1.5,
              borderBottom: `1px solid ${tokens.line}`,
              fontFamily: 'JetBrains Mono, monospace', fontSize: 9, letterSpacing: 2,
              color: tokens.muted, fontWeight: 700, textTransform: 'uppercase',
            }}
          >
            <Box>#</Box>
            <Box>Nome</Box>
            <Box>Avatar</Box>
            <Box sx={{ textAlign: 'center' }}>Níveis</Box>
            <Box>Progenitor</Box>
            <Box sx={{ textAlign: 'right', color: tokens.gold }}>Dracmas</Box>
            <Box sx={{ textAlign: 'right', color: '#5882C4' }}>Diamantes</Box>
            <Box sx={{ textAlign: 'right', color: '#C84848' }}>Rubis</Box>
          </Box>

          {/* Linhas */}
          {myChars.map((c, i) => {
            const st = tokens.status[c.st] || tokens.status.ativo;
            return (
              <Box key={c.n}>
                {/* Desktop */}
                <Box
                  sx={{
                    display: { xs: 'none', md: 'grid' },
                    gridTemplateColumns: '40px 1.4fr 1.2fr 80px 1fr 110px 110px 95px',
                    px: 3, py: 2,
                    alignItems: 'center',
                    borderBottom: i === myChars.length - 1 ? 'none' : `1px solid ${tokens.line}`,
                    background: i % 2 === 0 ? tokens.paper : `${tokens.bgMuted}88`,
                    cursor: 'pointer',
                    '&:hover': { background: tokens.accentSoft },
                  }}
                >
                  <Box sx={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: tokens.muted, fontWeight: 600 }}>
                    {String(i + 1).padStart(2, '0')}
                  </Box>
                  <Box>
                    <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 600, color: tokens.ink }}>{c.n}</Box>
                    <Chip label={c.st} sx={{ mt: 0.5, background: st.bg, color: st.fg, height: 18, fontSize: 9, letterSpacing: 1 }} />
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CharThumb width={44} height={50} />
                    <Box sx={{ fontSize: 13, color: tokens.muted, fontFamily: 'Cormorant Garamond, serif' }}>{c.n}</Box>
                  </Box>
                  <Box sx={{ textAlign: 'center' }}>
                    <Box
                      sx={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        width: 44, height: 44,
                        background: `linear-gradient(135deg, ${tokens.accent} 0%, ${tokens.gold} 100%)`,
                        clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                        fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 700, color: '#0D0906',
                      }}
                    >
                      {c.nivel}
                    </Box>
                  </Box>
                  <Box sx={{ fontSize: 13, color: tokens.ink }}>{c.p}</Box>
                  <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: tokens.gold }}>
                    {c.dracmas.toLocaleString('pt-BR')}
                  </Box>
                  <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: '#5882C4' }}>
                    {c.diamantes.toLocaleString('pt-BR')}
                  </Box>
                  <Box sx={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: '#C84848' }}>
                    {c.rubis.toLocaleString('pt-BR')}
                  </Box>
                </Box>

                {/* Mobile */}
                <Box
                  sx={{
                    display: { xs: 'flex', md: 'none' },
                    gap: 2, px: 2.5, py: 2, alignItems: 'flex-start',
                    borderBottom: i === myChars.length - 1 ? 'none' : `1px solid ${tokens.line}`,
                    background: i % 2 === 0 ? tokens.paper : `${tokens.bgMuted}88`,
                  }}
                >
                  <CharThumb width={44} height={50} sx={{ borderRadius: 1, flexShrink: 0 }} />
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 0.5 }}>
                      <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 17, fontWeight: 600 }}>{c.n}</Box>
                      <Box sx={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: tokens.accent, fontWeight: 700 }}>LV {c.nivel}</Box>
                    </Box>
                    <Box sx={{ fontSize: 11, color: tokens.muted, mb: 1 }}>Filho de {c.p}</Box>
                    <Box sx={{ display: 'flex', gap: 1.5, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700, flexWrap: 'wrap' }}>
                      <Box sx={{ color: tokens.gold }}>⬡ {c.dracmas.toLocaleString('pt-BR')}</Box>
                      <Box sx={{ color: '#5882C4' }}>◆ {c.diamantes.toLocaleString('pt-BR')}</Box>
                      <Box sx={{ color: '#C84848' }}>◆ {c.rubis.toLocaleString('pt-BR')}</Box>
                    </Box>
                  </Box>
                  <Chip label={c.st} sx={{ background: st.bg, color: st.fg, height: 18, fontSize: 9, letterSpacing: 1 }} />
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* ── Stats rápidos ──────────────────────────────────────── */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 1.5 }}>
          {[
            { k: 'MEMBRO DESDE', v: data.joined },
            { k: 'SESSÕES',      v: data.sessions },
            { k: 'PLANO',        v: data.plan },
          ].map(s => (
            <Box
              key={s.k}
              sx={{
                p: 2.5,
                border: `1px solid ${tokens.line}`,
                borderRadius: 2,
                background: tokens.paper,
              }}
            >
              <Box sx={{ fontSize: 9, fontFamily: 'JetBrains Mono, monospace', color: tokens.muted, letterSpacing: 2, fontWeight: 700, mb: 0.75 }}>{s.k}</Box>
              <Box sx={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 500, color: tokens.ink }}>{s.v}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </AppShell>
  );
}
