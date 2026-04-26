// Mock data — em produção isso vem da API
export const roster = [
  { player: 'Lucas Ferreira',  char: 'Kael Vanir',        level: 24, parent: 'Tyr',              pantheon: 'Nórdico',      status: 'ativo',      dracmas: 4820,  diamantes: 1240, rubis: 85  },
  { player: 'Marina Costa',    char: 'Aria Solis',        level: 22, parent: 'Apolo',            pantheon: 'Grego',        status: 'ativo',      dracmas: 3210,  diamantes:  980, rubis: 62  },
  { player: 'Rafael Silva',    char: 'Drahn Vex',         level: 31, parent: 'Hades',            pantheon: 'Grego',        status: 'aposentado', dracmas: 8940,  diamantes: 3100, rubis: 210 },
  { player: 'Julia Mendes',    char: 'Sura Kaede',        level: 18, parent: 'Amaterasu',        pantheon: 'Japonês',      status: 'ativo',      dracmas: 2150,  diamantes:  640, rubis: 38  },
  { player: 'Thiago Reis',     char: 'Eryx Moro',         level: 27, parent: 'Ares',             pantheon: 'Grego',        status: 'ativo',      dracmas: 6100,  diamantes: 1850, rubis: 130 },
  { player: 'Beatriz Alves',   char: 'Nima Anshar',       level: 15, parent: 'Ishtar',           pantheon: 'Mesopotâmico', status: 'ativo',      dracmas: 1420,  diamantes:  420, rubis: 22  },
  { player: 'Carlos Tavares',  char: 'Vala Hjalti',       level: 20, parent: 'Freyja',           pantheon: 'Nórdico',      status: 'ativo',      dracmas: 2870,  diamantes:  730, rubis: 45  },
  { player: 'Marina Costa',    char: 'Léon Duarte',       level:  9, parent: 'Hermes',           pantheon: 'Grego',        status: 'ativo',      dracmas:  560,  diamantes:  180, rubis: 10  },
  { player: 'Pedro Machado',   char: 'Okonkwo Adé',       level: 26, parent: 'Shango',           pantheon: 'Iorubá',       status: 'ativo',      dracmas: 5400,  diamantes: 1620, rubis: 108 },
  { player: 'Ana Lucena',      char: 'Tzili Mictla',      level: 12, parent: 'Mictlantecuhtli',  pantheon: 'Asteca',       status: 'ativo',      dracmas:  980,  diamantes:  310, rubis: 18  },
  { player: 'Bruno Salles',    char: 'Rónán Creag',       level: 33, parent: 'Lugh',             pantheon: 'Celta',        status: 'lendário',   dracmas: 9620,  diamantes: 4200, rubis: 380 },
  { player: 'Fernanda Gil',    char: 'Nyx Corelle',       level: 17, parent: 'Hécate',           pantheon: 'Grego',        status: 'ativo',      dracmas: 1840,  diamantes:  550, rubis: 32  },
  { player: 'Rafael Silva',    char: 'Vidar Korr',        level:  6, parent: 'Víðarr',           pantheon: 'Nórdico',      status: 'novo',       dracmas:  200,  diamantes:   60, rubis:  4  },
  { player: 'Julia Mendes',    char: 'Selket Anwar',      level: 29, parent: 'Ísis',             pantheon: 'Egípcio',      status: 'ativo',      dracmas: 7200,  diamantes: 2100, rubis: 155 },
  { player: 'Henrique Paz',    char: 'Grom Vedrfölnir',   level:  0, parent: '—',                pantheon: '—',            status: 'caído',      dracmas:    0,  diamantes:    0, rubis:  0  },
];

// Personagens com saldo de moedas (admin dashboard)
export const adminCharacters = [
  { p: 'Lucas Ferreira',  c: 'Kael Vanir',      lvl: 24, coin: 4820, diamantes: 1240, rubis:  85, parent: 'Tyr',       st: 'ativo'      },
  { p: 'Marina Costa',    c: 'Aria Solis',      lvl: 22, coin: 3210, diamantes:  980, rubis:  62, parent: 'Apolo',     st: 'ativo'      },
  { p: 'Rafael Silva',    c: 'Drahn Vex',       lvl: 31, coin: 8940, diamantes: 3100, rubis: 210, parent: 'Hades',     st: 'aposentado' },
  { p: 'Julia Mendes',    c: 'Sura Kaede',      lvl: 18, coin: 2150, diamantes:  640, rubis:  38, parent: 'Amaterasu', st: 'ativo'      },
  { p: 'Thiago Reis',     c: 'Eryx Moro',       lvl: 27, coin: 6100, diamantes: 1850, rubis: 130, parent: 'Ares',      st: 'ativo'      },
  { p: 'Beatriz Alves',   c: 'Nima Anshar',     lvl: 15, coin: 1420, diamantes:  420, rubis:  22, parent: 'Ishtar',    st: 'ativo'      },
  { p: 'Carlos Tavares',  c: 'Vala Hjalti',     lvl: 20, coin: 2870, diamantes:  730, rubis:  45, parent: 'Freyja',    st: 'ativo'      },
  { p: 'Bruno Salles',    c: 'Rónán Creag',     lvl: 33, coin: 9620, diamantes: 4200, rubis: 380, parent: 'Lugh',      st: 'lendário'   },
];

// Players (lista da comunidade)
export const players = [
  { n: 'Lucas Ferreira', u: '@lucas_fer',  chars: 3, last: 'Hoje',      status: 'online'  },
  { n: 'Marina Costa',   u: '@mari_costa', chars: 2, last: 'Há 2h',     status: 'online'  },
  { n: 'Rafael Silva',   u: '@rafa_s',     chars: 1, last: 'Ontem',     status: 'offline' },
  { n: 'Julia Mendes',   u: '@ju_m',       chars: 4, last: '3 dias',    status: 'offline' },
  { n: 'Thiago Reis',    u: '@thi_r',      chars: 2, last: 'Há 20min',  status: 'online'  },
  { n: 'Beatriz Alves',  u: '@bia_a',      chars: 1, last: '1 semana',  status: 'offline' },
];
