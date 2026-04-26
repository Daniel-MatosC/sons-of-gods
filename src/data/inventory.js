// Inventário — 5 abas conforme spec do README:
// Itens · Mascotes · Adicionais · Skins · Imóveis
export const inventoryData = {
  itens: [
    { n: 'Poção de Élan',          rarity: 'comum',    qty: 12, d: 'Restaura 30% da energia vital'  },
    { n: 'Fragmento de Yggdrasil', rarity: 'raro',     qty:  3, d: 'Material de forja lendária'      },
    { n: 'Pergaminho de Tyr',      rarity: 'épico',    qty:  1, d: 'Invoca juramento selado'          },
    { n: 'Chave de Valhalla',      rarity: 'lendário', qty:  1, d: 'Acesso temporário ao salão'      },
    { n: 'Sal do Mar Báltico',     rarity: 'comum',    qty: 47, d: 'Componente ritual comum'         },
    { n: 'Runa de Ansuz',          rarity: 'raro',     qty:  5, d: 'Canalização de voz divina'       },
  ],
  mascotes: [
    { n: 'Hrafn',  rarity: 'raro',  d: 'Corvo mensageiro — Huginn menor', lvl: 12 },
    { n: 'Skoll',  rarity: 'épico', d: 'Filhote de lobo das sombras',     lvl:  8 },
    { n: 'Brisa',  rarity: 'comum', d: 'Falcão de treino',                 lvl:  3 },
  ],
  adicionais: [
    { n: 'Boost de XP 2h',     rarity: 'comum', qty: 4, d: 'Dobro de pontos em missão'        },
    { n: 'Vôo Express',        rarity: 'raro',  qty: 2, d: 'Viagem imediata entre reinos'      },
    { n: 'Pulseira Supernova', rarity: 'épico', qty: 1, d: 'Identificação premium'             },
  ],
  skins: [
    { n: 'Armadura de Inverno',   rarity: 'épico',    d: 'Conjunto completo — tema Midgard' },
    { n: 'Manto do Juramento',    rarity: 'lendário', d: 'Exclusivo do título "Jurado"'     },
    { n: 'Traje Cívico Islandês', rarity: 'comum',    d: 'Vestuário casual padrão'           },
    { n: 'Veste da Aurora',       rarity: 'raro',     d: 'Recompensa de Noite de Fenrir'    },
  ],
  imoveis: [
    { n: 'Chalé em Reykjavik',     rarity: 'raro',  d: '3 cômodos · Reino de Midgard'      },
    { n: 'Câmara no Acampamento',  rarity: 'comum', d: 'Alojamento padrão · Quadrante Tyr' },
    { n: 'Torre de Observação',    rarity: 'épico', d: 'Propriedade solo · Costa Norte'    },
  ],
};

// Recompensa base por missão (constantes do sistema de premiação)
export const REWARD_BASE = { xp: 120, diamante: 250, ruby: 15, dracma: 40 };
export const XP_PER_LEVEL = 1000;
