# Sons of Gods — Companion App

Aplicação web (React + Material UI) do RPG **Sons of Gods**: planilha pública dos semideuses, perfis de personagem, painel admin e premiação de missões. Este projeto é a **referência** que o time de frontend pode usar como base — todas as telas que estão nos mockups originais já estão portadas, com tema MUI configurado a partir dos design tokens.

## Stack

- **Vite** — bundler/dev server
- **React 18**
- **Material UI v5** + Emotion
- **React Router v6** — roteamento client-side

## Rodando local

```bash
# Pré-requisito: Node 18+
npm install
npm run dev
```

Abre em `http://localhost:5173`. Vai cair direto na **Planilha Geral** (rota `/`).

## Scripts

```bash
npm run dev              # dev server
npm run build            # build de produção em dist/
npm run preview          # serve o build local pra testar
npm run deploy:gh-pages  # build + deploy no GitHub Pages
```

## Estrutura

```
src/
├── theme/index.js              # Tema MUI + design tokens (todas as cores, fontes, bordas)
├── data/
│   ├── roster.js               # Lista de personagens públicos + admin
│   ├── character.js            # Detalhes do perfil (Kael Vanir como exemplo)
│   └── inventory.js            # 5 abas do inventário + constantes de premiação
├── components/
│   ├── AppShell.jsx            # Layout com sidebar permanente em ≥900px,
│   │                           #   drawer + bottom nav abaixo (regra 1 do README)
│   ├── PlayerSidebar.jsx       # Sidebar área do jogador
│   ├── AdminSidebar.jsx        # Sidebar área admin (com badge "PAINEL ADMIN")
│   ├── BrandMark.jsx           # Logo SONS of GODS reutilizável
│   ├── Toolbar.jsx             # Cabeçalho de página (breadcrumb + title + actions)
│   ├── SectionHeader.jsx       # Section header + Kicker (overline mono)
│   ├── CharThumb.jsx           # Placeholder de arte IA do personagem
│   ├── Hero.jsx                # Hero block do perfil de personagem
│   ├── CaracteristicasTitulos.jsx
│   ├── Passaporte.jsx          # Documento "Supernova" verde + interior com MRZ
│   ├── Emblemas.jsx            # Grid de escudos + barra de progresso
│   ├── Timeline.jsx            # Linha do tempo de arcos
│   └── Inventario.jsx          # 5 abas + modo readOnly pra admin
├── pages/
│   ├── PlanilhaGeral.jsx       # Roster público (tabela desktop / cards mobile)
│   ├── PerfilPersonagem.jsx    # Perfil completo do personagem
│   ├── Perfil.jsx              # Perfil de conta do jogador
│   ├── Players.jsx             # Lista de players (sem foto — regra 2)
│   └── admin/
│       ├── AdminDashboard.jsx  # Lista de personagens + ações
│       ├── AdminPremiar.jsx    # Fluxo de premiação 4 moedas (regras 4 e 5)
│       ├── AdminInventario.jsx # Inventário externo (readOnly, regra 6)
│       └── AdminPlaceholder.jsx
├── App.jsx                     # Routes
└── main.jsx                    # Bootstrap
```

## Rotas

| Rota                              | Página                                |
|-----------------------------------|---------------------------------------|
| `/`                               | redireciona pra `/planilha`            |
| `/planilha`                       | Planilha Geral pública                 |
| `/personagem/:slug`               | Perfil do Personagem                   |
| `/perfil`                         | Perfil do jogador                      |
| `/players`                        | Lista de players                       |
| `/admin`                          | Dashboard admin                        |
| `/admin/personagens`              | mesmo do dashboard                     |
| `/admin/premiar`                  | Premiar Missões                        |
| `/admin/inventario/:slug`         | Inventário externo (admin)             |
| `/admin/players`, `/eventos`, `/emblemas` | placeholders "em construção" |

## Regras de implementação (do mockup original)

Estas são as 7 regras que vieram nos mockups e que **já foram seguidas** neste código. Repassa pro time de frontend pra eles manterem ao integrar com backend:

1. **Responsividade** — Drawer permanent em ≥900px, temporary + BottomNavigation abaixo. Tabelas viram cards no mobile. Tabs viram scroll horizontal.
2. **Players sem foto** — Player só aparece como texto. Só personagens têm thumb de arte IA.
3. **Inventário** — 5 abas: Itens · Mascotes · Adicionais · Skins · Imóveis. Card com arte 1:1 + nome + raridade + quantidade.
4. **Premiação · 4 moedas** — Nível (XP/1000), Diamante, Ruby, Dracma. Base por missão: `120 XP · 250◆ · 15♦ · 40⊙`. Subtotal = `missões × multiplicador_efetivo × base_moeda`.
5. **Multiplicadores** — Global: 1x/2x/3x/4x (aplica em quem tem `mult=1`). Individual sobrescreve o global.
6. **Admin · Inventário externo** — Mesmo `<Inventario readOnly />` do perfil + banner "MODO ADMIN" + botão "Conceder item".
7. **Estados de premiação** — Cada distribuição vira evento da Timeline com tag `PREMIAÇÃO` + as 4 moedas ganhas.

## Design tokens

Todos extraídos do mockup original e centralizados em `src/theme/index.js`:

```js
{
  bg:         '#FAFAF7',  // background
  bgMuted:    '#F2F0EA',  // hover/sutil
  paper:      '#FFFFFF',  // cards
  ink:        '#0E0E0E',  // texto principal
  ink2:       '#2A2A2A',  // texto secundário
  muted:      '#6B6B6B',  // labels/desabilitado
  line:       '#E6E3DC',  // bordas
  line2:      '#D9D5CC',  // bordas mais fortes
  accent:     '#8B1E1E',  // vermelho profundo (status caído, lvl 30+, ações destrutivas)
  accentSoft: '#F6E8E8',  // hover de linha selecionada
  gold:       '#B08A3E',  // dourado (panteão grego, gradientes)
}
```

**Fontes:**
- `Cormorant Garamond` — display (nomes, títulos, números grandes)
- `Inter` — corpo
- `JetBrains Mono` — labels, código, breadcrumbs

## Deploy

### Opção A — GitHub Pages (grátis, requer build)

1. Crie um repositório no GitHub (ex: `sons-of-gods`).
2. Sobe o código:
   ```bash
   git init
   git add .
   git commit -m "Initial commit — Sons of Gods companion"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/sons-of-gods.git
   git push -u origin main
   ```
3. Build com base path correto (substitua pelo nome do seu repo):
   ```bash
   VITE_BASE="/sons-of-gods/" npm run deploy:gh-pages
   ```
4. No GitHub: **Settings → Pages → Source: `gh-pages` branch → Save**.
5. Como usamos `BrowserRouter`, copie `dist/index.html` pra `dist/404.html` antes do deploy pra rotas funcionarem em refresh:
   ```bash
   cp dist/index.html dist/404.html
   ```
   (O script `deploy:gh-pages` já roda `vite build` e publica `dist/` — ajuste pra incluir o `cp` se precisar.)

### Opção B — Vercel (mais fácil, recomendado)

1. Sobe pro GitHub (passos 1-2 acima).
2. Vai em https://vercel.com/new e importa o repositório.
3. Vercel detecta Vite automaticamente, faz deploy. URL fica `https://sons-of-gods.vercel.app`.
4. Cada push em `main` redeploy automaticamente.

### Opção C — Netlify Drop (sem GitHub)

1. `npm run build`
2. Vai em https://app.netlify.com/drop e arraste a pasta `dist/`.
3. Pra SPA routing funcionar, crie `dist/_redirects` com o conteúdo:
   ```
   /*    /index.html   200
   ```

## Próximos passos pro frontend

- [ ] Substituir os mocks em `src/data/*` por chamadas à API real
- [ ] Adicionar autenticação (login + rota privada `/admin/*`)
- [ ] Substituir os placeholders de arte IA (`<CharThumb />`) por `<img src={url} />`
- [ ] Implementar telas admin de Players · Eventos · Emblemas (componentes-base já estão prontos no padrão das outras)
- [ ] Conectar "CONFIRMAR E DISTRIBUIR" com endpoint que escreve no Timeline (regra 7)

---

Tema, componentes e regras estão isolados — o time pode trocar dados e estilo de detalhe sem mexer na arquitetura.
