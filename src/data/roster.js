// Mock data — em produção isso vem da API
export const roster = [
  { player: 'Lucas Ferreira',  char: 'Kael Vanir',        level: 24, parent: 'Tyr',              pantheon: 'Nórdico',      status: 'ativo'      },
  { player: 'Marina Costa',    char: 'Aria Solis',        level: 22, parent: 'Apolo',            pantheon: 'Grego',        status: 'ativo'      },
  { player: 'Rafael Silva',    char: 'Drahn Vex',         level: 31, parent: 'Hades',            pantheon: 'Grego',        status: 'aposentado' },
  { player: 'Julia Mendes',    char: 'Sura Kaede',        level: 18, parent: 'Amaterasu',        pantheon: 'Japonês',      status: 'ativo'      },
  { player: 'Thiago Reis',     char: 'Eryx Moro',         level: 27, parent: 'Ares',             pantheon: 'Grego',        status: 'ativo'      },
  { player: 'Beatriz Alves',   char: 'Nima Anshar',       level: 15, parent: 'Ishtar',           pantheon: 'Mesopotâmico', status: 'ativo'      },
  { player: 'Carlos Tavares',  char: 'Vala Hjalti',       level: 20, parent: 'Freyja',           pantheon: 'Nórdico',      status: 'ativo'      },
  { player: 'Marina Costa',    char: 'Léon Duarte',       level:  9, parent: 'Hermes',           pantheon: 'Grego',        status: 'ativo'      },
  { player: 'Pedro Machado',   char: 'Okonkwo Adé',       level: 26, parent: 'Shango',           pantheon: 'Iorubá',       status: 'ativo'      },
  { player: 'Ana Lucena',      char: 'Tzili Mictla',      level: 12, parent: 'Mictlantecuhtli',  pantheon: 'Asteca',       status: 'ativo'      },
  { player: 'Bruno Salles',    char: 'Rónán Creag',       level: 33, parent: 'Lugh',             pantheon: 'Celta',        status: 'lendário'   },
  { player: 'Fernanda Gil',    char: 'Nyx Corelle',       level: 17, parent: 'Hécate',           pantheon: 'Grego',        status: 'ativo'      },
  { player: 'Rafael Silva',    char: 'Vidar Korr',        level:  6, parent: 'Víðarr',           pantheon: 'Nórdico',      status: 'novo'       },
  { player: 'Julia Mendes',    char: 'Selket Anwar',      level: 29, parent: 'Ísis',             pantheon: 'Egípcio',      status: 'ativo'      },
  { player: 'Henrique Paz',    char: 'Grom Vedrfölnir',   level:  0, parent: '—',                pantheon: '—',            status: 'caído'      },
];

// Personagens com saldo de moedas (admin dashboard)
export const adminCharacters = [
  { p: 'Lucas Ferreira',  c: 'Kael Vanir',      lvl: 24, coin: 4820, parent: 'Tyr',       st: 'ativo'      },
  { p: 'Marina Costa',    c: 'Aria Solis',      lvl: 22, coin: 3210, parent: 'Apolo',     st: 'ativo'      },
  { p: 'Rafael Silva',    c: 'Drahn Vex',       lvl: 31, coin: 8940, parent: 'Hades',     st: 'aposentado' },
  { p: 'Julia Mendes',    c: 'Sura Kaede',      lvl: 18, coin: 2150, parent: 'Amaterasu', st: 'ativo'      },
  { p: 'Thiago Reis',     c: 'Eryx Moro',       lvl: 27, coin: 6100, parent: 'Ares',      st: 'ativo'      },
  { p: 'Beatriz Alves',   c: 'Nima Anshar',     lvl: 15, coin: 1420, parent: 'Ishtar',    st: 'ativo'      },
  { p: 'Carlos Tavares',  c: 'Vala Hjalti',     lvl: 20, coin: 2870, parent: 'Freyja',    st: 'ativo'      },
  { p: 'Bruno Salles',    c: 'Rónán Creag',     lvl: 33, coin: 9620, parent: 'Lugh',      st: 'lendário'   },
];

// Players (lista da comunidade)
export const players = [
  { n: 'Lucas Ferreira', u: '@lucas_fer', chars: 3, last: 'Hoje',        status: 'online'  },
  { n: 'Marina Costa',   u: '@mari_costa', chars: 2, last: 'Há 2h',       status: 'online'  },
  { n: 'Rafael Silva',   u: '@rafa_s',     chars: 1, last: 'Ontem',       status: 'offline' },
  { n: 'Julia Mendes',   u: '@ju_m',       chars: 4, last: '3 dias',      status: 'offline' },
  { n: 'Thiago Reis',    u: '@thi_r',      chars: 2, last: 'Há 20min',    status: 'online'  },
  { n: 'Beatriz Alves',  u: '@bia_a',      chars: 1, last: '1 semana',    status: 'offline' },
];
