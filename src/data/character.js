// Dados detalhados do personagem (mock — em produção vem da API por id)

export const character = {
  name: 'Kael Vanir',
  surname: 'Vanir',
  given: 'Kael',
  parent: 'Tyr',
  parentDesc: 'deus nórdico da guerra justa e do juramento',
  pantheon: 'Nórdico',
  arc: 'Juramento de Midgard',
  level: 24,
  emblems: { unlocked: 11, total: 24 },
  joined: 'Mar 2024',
  status: 'ativo',
};

export const characteristics = [
  ['Nome completo',     'Kael Erikson Vanir'],
  ['Idade',             '19 anos'],
  ['Altura',            '1,84 m'],
  ['Peso',              '78 kg'],
  ['Nacionalidade',     'Islandesa'],
  ['Raça',              'Humano / Semideus'],
  ['Orientação',        'Heterossexual'],
  ['Orientação sexual', 'Heterossexual'],
];

export const titulos = [
  'O Jurado de Midgard',
  'Vencedor do Torneio Supernova 2025',
  'Primeiro Escolhido do Salão de Tyr',
  'Portador do Selo da Palavra',
  'Sobrevivente da Noite de Fenrir',
  'Lâmina da Ordem Dourada',
  'Herdeiro do Juramento',
  'Quarto entre os Onze',
  'Cavaleiro da Aurora',
  'O Indômito',
];

export const passport = {
  type: 'P',
  code: 'SVN',
  number: 'SN-2026-0147',
  surname: 'VANIR',
  given: 'KAEL ERIKSON',
  nationality: 'ISLANDESA',
  dob: '14 MAR 2006',
  doi: '02 MAR 2024',
};

export const emblems = [
  { n: 'Selo da Palavra',         d: 'Juramento de Tyr',       c: '#B08A3E', locked: false, icon: '⚔' },
  { n: 'Aurora Boreal',           d: 'Noite de Fenrir',        c: '#2E5C8A', locked: false, icon: '✦' },
  { n: 'Coroa de Ferro',          d: 'Torneio Supernova',      c: '#6B6B6B', locked: false, icon: '♔' },
  { n: 'Chama Eterna',            d: 'Arco de Muspelheim',     c: '#8B1E1E', locked: false, icon: '⚡' },
  { n: 'Lâmina Dourada',          d: 'Ordem da Aurora',        c: '#B08A3E', locked: false, icon: '†' },
  { n: 'Olho de Odin',            d: 'Visão do Profeta',       c: '#3D3D3D', locked: false, icon: '◉' },
  { n: 'Raiz de Yggdrasil',       d: 'Guardião da Árvore',     c: '#4A6B3A', locked: false, icon: '⚘' },
  { n: 'Martelo Quebrado',        d: 'Batalha de Thor',        c: '#6B4A2A', locked: false, icon: '⚒' },
  { n: 'Serpente de Jörmungandr', d: 'Abismo do Mar',          c: '#2A5C5C', locked: false, icon: '∞' },
  { n: 'Corvo de Huginn',         d: 'Missão do Pensamento',   c: '#1A1A1A', locked: false, icon: '♆' },
  { n: 'Lobo Branco',             d: 'Caça de Inverno',        c: '#8B8B8B', locked: false, icon: '♄' },
  { n: 'Portão de Valhalla',      d: 'Honra eterna',           c: '#9B7A2E', locked: true,  icon: '⛩' },
  { n: 'Lança de Gungnir',        d: 'Bloqueado',              c: '#ccc',    locked: true,  icon: '⇡' },
  { n: 'Ragnarok',                d: 'Bloqueado',              c: '#ccc',    locked: true,  icon: '☀' },
];

export const timeline = [
  { date: 'MAR 2024', title: 'Despertar',                     desc: 'Convocação ao Acampamento Supernova. Primeiro contato com Tyr em sonho.',                tag: 'INÍCIO'  },
  { date: 'JUN 2024', title: 'Arco de Muspelheim',            desc: 'Sobreviveu ao desafio da chama eterna. Ganhou o emblema Chama Eterna.',                  tag: 'ARCO'    },
  { date: 'NOV 2024', title: 'Noite de Fenrir',               desc: 'Caçado por três luas. Arco solo, sem apoio de equipe. Emblema Aurora Boreal.',           tag: 'EVENTO'  },
  { date: 'MAR 2025', title: 'Juramento de Midgard',          desc: 'Assumiu o posto de Jurado. Selo da Palavra concedido em cerimônia oficial.',             tag: 'TÍTULO'  },
  { date: 'AGO 2025', title: 'Torneio Supernova',             desc: 'Campeão da edição 2025. Derrotou 11 oponentes. Coroa de Ferro.',                          tag: 'VITÓRIA' },
  { date: 'FEV 2026', title: 'Ordem Dourada',                 desc: 'Convite aceito. Primeiro semideus nórdico a integrar a Ordem em 8 anos.',                tag: 'MARCO'   },
  { date: 'ATUAL',    title: 'Juramento de Midgard (Arco ativo)', desc: 'Missão em andamento no sul da Islândia. Sessão 14 de 18.',                           tag: 'EM JOGO' },
];
