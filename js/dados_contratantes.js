// =====================================================================
//  CONTRATANTES — quem pediu o serviço e por quê
// =====================================================================
//  Baseado no material da Cidade Taverna do Dragão Dormente.
//  Cada contrato mostra UMA linha curta: o pedido daqui + uma dica de
//  dificuldade (js/dados_frases.js), separados por vírgula.
//  Ex.: "Foi colher ervas para Orin e não retornou, provavelmente só se perdeu."
//  Escreva os pedidos sem ponto final, curtos e diretos.
//  Em resgates, a frase fala da pessoa do título do cartaz sem repetir
//  quem ela é (o título já diz: "Carpinteiro", "Criança"...).
//
//  Cada contratante tem:
//    nome ......... só para organização (não aparece sozinho no cartaz)
//    tiers ........ em quais tiers ele costuma pedir serviços (1 a 4)
//    descricoes ... frases por tipo de missão (resgatar, matar, coletar).
//                   Só aparece em missões dos tipos que tiverem frases.
//
//  Nas frases, {alvo} é trocado pelo alvo da missão
//  (ex.: "Orin precisa de {alvo}" → "Orin precisa de raiz de mandrágora").
//  Cuidado: {alvo} vem sem artigo, então funciona melhor em coletas.
//
//  O sorteio do contratante não muda as missões do dia: ele usa o
//  sorteador de enfeites (o mesmo das frases e da inclinação).
// =====================================================================

export const contratantes = [
  {
    nome: "Amargo",
    tiers: [3, 4],
    descricoes: {
      matar: [
        "Contrato oficial da guilda",
        "Amargo quer a ameaça eliminada",
      ],
      resgatar: [
        "Pedido de resgate da guilda",
      ],
    },
  },
  {
    nome: "Elkas Mareak",
    tiers: [1, 2, 3],
    descricoes: {
      matar: [
        "Fornecedores de Elkas foram atacados",
        "Um cliente de Elkas foi atacado",
      ],
      coletar: [
        "Elkas precisa de {alvo} para um licor",
      ],
      resgatar: [
        "Saiu da taverna e não voltou, avisa Elkas",
      ],
    },
  },
  {
    nome: "Drake",
    tiers: [3, 4],
    descricoes: {
      matar: [
        "Indicado por Drake",
      ],
    },
  },
  {
    nome: "Goram",
    tiers: [1, 2, 3, 4],
    descricoes: {
      matar: [
        "A ameaça assusta os carroceiros de Goram",
      ],
      coletar: [
        "Goram precisa de {alvo} para a forja",
      ],
      resgatar: [
        "Foi buscar carvão para Goram e não voltou",
      ],
    },
  },
  {
    nome: "Harlan e Elian",
    tiers: [1, 2, 3, 4],
    descricoes: {
      coletar: [
        "O Caldeirão do Mártir precisa de {alvo}",
        "Harlan e Elian pedem {alvo}",
      ],
      matar: [
        "O Caldeirão do Mártir quer partes da criatura",
      ],
    },
  },
  {
    nome: "Mara",
    tiers: [1, 2, 3],
    descricoes: {
      resgatar: [
        "Saiu numa entrega para Mara e não voltou",
      ],
      coletar: [
        "O Armazém do Explorador ficou sem {alvo}",
      ],
      matar: [
        "Caravanas de Mara atacadas no caminho",
      ],
    },
  },
  {
    nome: "Borin",
    tiers: [1, 2, 3],
    descricoes: {
      matar: [
        "Borin diz que a ameaça espanta a caça",
      ],
      coletar: [
        "Borin precisa de {alvo}",
      ],
    },
  },
  {
    nome: "Orin",
    tiers: [1, 2, 3],
    descricoes: {
      coletar: [
        "Orin está sem {alvo}",
      ],
      resgatar: [
        "Foi colher ervas para Orin e não retornou",
      ],
    },
  },
  {
    nome: "Talia",
    tiers: [1, 2],
    descricoes: {
      coletar: [
        "Talia precisa de {alvo} para tingir tecidos",
      ],
      resgatar: [
        "Foi fazer uma entrega para Talia e não voltou",
      ],
    },
  },
  {
    nome: "Rurik",
    tiers: [2, 3, 4],
    descricoes: {
      coletar: [
        "Rurik paga bem por {alvo}",
      ],
      matar: [
        "Rurik quer o caminho livre até um veio de cristais",
      ],
    },
  },
  {
    nome: "Ichi",
    tiers: [2, 3],
    descricoes: {
      resgatar: [
        "Sumiu devendo peças a Ichi",
      ],
      coletar: [
        "Ichi precisa de {alvo} para uma relíquia",
      ],
    },
  },
  {
    nome: "Lyra",
    tiers: [1, 2, 3, 4],
    descricoes: {
      resgatar: [
        "Sumiu após visitar o Templo Dourado",
      ],
      coletar: [
        "O Templo Dourado precisa de {alvo}",
      ],
      matar: [
        "Lyra quer o caminho livre para os peregrinos",
      ],
    },
  },
  {
    nome: "Conselho do Céu Dourado",
    tiers: [3, 4],
    descricoes: {
      resgatar: [
        "Pedido sigiloso de uma família nobre",
      ],
      matar: [
        "Os nobres querem as rotas comerciais seguras",
      ],
    },
  },
  {
    nome: "Miranda",
    tiers: [2, 3],
    descricoes: {
      resgatar: [
        "Frequentava o Refúgio das Estrelas e sumiu",
      ],
      coletar: [
        "Miranda tem um cliente que deseja {alvo}",
      ],
    },
  },
  {
    nome: "Elysia",
    tiers: [2, 3, 4],
    descricoes: {
      coletar: [
        "Elysia quer amostras de {alvo}",
      ],
      matar: [
        "Algo ocupa as ruínas que Elysia estuda",
      ],
      resgatar: [
        "Ajudava Elysia nas escavações e não voltou",
      ],
    },
  },
  {
    nome: "Kael",
    tiers: [2, 3, 4],
    descricoes: {
      coletar: [
        "Kael precisa de {alvo} para um experimento",
      ],
      matar: [
        "Kael paga uma bebida a quem resolver",
      ],
    },
  },
  {
    nome: "Guarda do Portão Verde",
    tiers: [1, 2, 3],
    descricoes: {
      matar: [
        "A guarda do Portão Verde pede reforço",
      ],
      resgatar: [
        "Saiu pelo Portão Verde e não voltou",
      ],
    },
  },
  {
    nome: "Guarda do Portão do Escudo",
    tiers: [2, 3, 4],
    descricoes: {
      matar: [
        "A guarda do Portão do Escudo pede ajuda",
      ],
    },
  },
  {
    nome: "Moradores da Pata do Dragão",
    tiers: [1, 2],
    descricoes: {
      resgatar: [
        "A vizinhança da Pata do Dragão pede ajuda",
      ],
      matar: [
        "Moradores da Pata do Dragão pedem ajuda",
      ],
      coletar: [
        "O festival do bairro precisa de {alvo}",
      ],
    },
  },
];

// =====================================================================
//  HABITANTES — gente comum da cidade
// =====================================================================
//  Moradores que também pedem serviços. Aparecem em missões de tier 1
//  a 3 (em cerca de metade delas, no lugar de um contratante acima).
//  Nas frases, {nome} é trocado por um destes nomes ou apelidos, e
//  {alvo} pelo alvo da missão.
// =====================================================================

export const habitantes = [
  "Bram, o padeiro,",
  "Hilda, a lavadeira,",
  "Tobias",
  "Wenna, a costureira,",
  "Osric, o estivador,",
  "Marta",
  "Fennick, o aprendiz de escriba,",
  "Ilse, a criadora de cabras,",
  "Garrick",
  "Nell",
  "Doran, o carroceiro,",
  "Sabine",
  "Corwin, o sapateiro,",
  "Petra, a parteira,",
  "Aldo",
  "Yara, a florista,",
  "Thorvald, o mineiro,",
  "Joaquim, o pescador,",
  "Inês",
  "Rosalina, da pensão,",
  "Benedito, o sineiro,",
  "Jory",
];

// {nome} sempre aparece no começo da frase, como sujeito
// (por isso os apelidos acima terminam com vírgula).
export const descricoesHabitantes = {
  resgatar: [
    "{nome} pede ajuda para achar um parente",
    "{nome} oferece recompensa pelo retorno",
  ],
  matar: [
    "{nome} teve as galinhas atacadas",
    "{nome} pede ajuda contra a ameaça",
  ],
  coletar: [
    "{nome} precisa de {alvo}",
    "{nome} encomendou {alvo}",
  ],
};
