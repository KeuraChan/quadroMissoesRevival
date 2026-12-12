// =====================================================================
//  CONTRATANTES — quem pediu o serviço e por quê
// =====================================================================
//  Baseado no material da Cidade Taverna do Dragão Dormente.
//  Cada contrato mostra UMA frase curta de descrição, citando quem pediu.
//  Ex.: "Foi colher ervas para Orin e não retornou."
//  Em resgates, a frase fala da pessoa do título do cartaz sem repetir
//  quem ela é (o título já diz: "Carpinteiro", "Criança"...).
//  Mantenha as frases curtas (uma linha, se possível) para o cartaz
//  não crescer demais.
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
  // ---------- Guilda e Taverna ----------
  {
    nome: "Amargo",
    tiers: [3, 4],
    descricoes: {
      matar: [
        "Contrato oficial da guilda, assinado por Amargo.",
        "Amargo quer a ameaça eliminada. Sem desculpas.",
      ],
      resgatar: [
        "Amargo exige o resgate. A guilda não abandona os seus.",
      ],
    },
  },
  {
    nome: "Elkas Mareak",
    tiers: [1, 2, 3],
    descricoes: {
      matar: [
        "Os fornecedores de Elkas têm medo de pegar a estrada.",
        "Um cliente de Elkas foi atacado voltando para casa.",
      ],
      coletar: [
        "Elkas precisa de {alvo} para o novo licor da casa.",
      ],
      resgatar: [
        "Saiu da taverna à noite e não voltou, avisa Elkas.",
        "Hospedou-se na taverna e sumiu sem buscar as coisas.",
      ],
    },
  },
  {
    nome: "Drake",
    tiers: [3, 4],
    descricoes: {
      matar: [
        "Drake indicou este contrato aos mais corajosos.",
      ],
    },
  },

  // ---------- Comércio ----------
  {
    nome: "Goram",
    tiers: [1, 2, 3, 4],
    descricoes: {
      matar: [
        "A ameaça assusta os carroceiros que trazem o ferro de Goram.",
      ],
      coletar: [
        "Goram precisa de {alvo} para temperar uma lâmina.",
      ],
      resgatar: [
        "Foi buscar carvão para Goram e não voltou.",
      ],
    },
  },
  {
    nome: "Harlan e Elian",
    tiers: [1, 2, 3, 4],
    descricoes: {
      coletar: [
        "Harlan e Elian precisam de {alvo} para uma fórmula nova.",
        "Harlan derrubou o estoque de novo; o Caldeirão precisa de {alvo}.",
      ],
      matar: [
        "O Caldeirão do Mártir paga por partes frescas da criatura.",
      ],
    },
  },
  {
    nome: "Mara",
    tiers: [1, 2, 3],
    descricoes: {
      resgatar: [
        "Saiu numa entrega para Mara e não voltou.",
      ],
      coletar: [
        "O Armazém do Explorador ficou sem {alvo}.",
      ],
      matar: [
        "As caravanas de Mara estão sendo atacadas no caminho.",
      ],
    },
  },
  {
    nome: "Borin",
    tiers: [1, 2, 3],
    descricoes: {
      matar: [
        "Borin diz que a ameaça espanta toda a caça da região.",
      ],
      coletar: [
        "Borin precisa de {alvo} para curtir as peles.",
      ],
    },
  },
  {
    nome: "Orin",
    tiers: [1, 2, 3],
    descricoes: {
      coletar: [
        "As prateleiras de Orin estão sem {alvo}.",
      ],
      resgatar: [
        "Foi colher ervas para Orin e não retornou.",
      ],
    },
  },
  {
    nome: "Talia",
    tiers: [1, 2],
    descricoes: {
      coletar: [
        "Talia precisa de {alvo} para tingir tecidos.",
      ],
      resgatar: [
        "Foi fazer uma entrega para Talia e não voltou.",
      ],
    },
  },
  {
    nome: "Rurik",
    tiers: [2, 3, 4],
    descricoes: {
      coletar: [
        "Rurik paga bem por {alvo}, sem perguntas.",
      ],
      matar: [
        "Rurik quer livre o caminho até um veio de cristais.",
      ],
    },
  },
  {
    nome: "Ichi",
    tiers: [2, 3],
    descricoes: {
      resgatar: [
        "Sumiu devendo peças a Ichi, que quer tudo resolvido.",
      ],
      coletar: [
        "Ichi precisa de {alvo} para restaurar uma relíquia.",
      ],
    },
  },

  // ---------- Templo e nobreza ----------
  {
    nome: "Lyra",
    tiers: [1, 2, 3, 4],
    descricoes: {
      resgatar: [
        "Sumiu depois de rezar no Templo Dourado. Lyra promete recompensa.",
      ],
      coletar: [
        "O Templo Dourado precisa de {alvo} para os rituais.",
      ],
      matar: [
        "Lyra reclama que a ameaça afasta os peregrinos (e as doações).",
      ],
    },
  },
  {
    nome: "Conselho do Céu Dourado",
    tiers: [3, 4],
    descricoes: {
      resgatar: [
        "Uma família nobre pede resgate com total sigilo.",
      ],
      matar: [
        "Os nobres querem as rotas com os Quatro Reinos seguras.",
      ],
    },
  },
  {
    nome: "Miranda",
    tiers: [2, 3],
    descricoes: {
      resgatar: [
        "Frequentava o Refúgio das Estrelas e desapareceu.",
      ],
      coletar: [
        "Miranda tem um cliente generoso que deseja {alvo}.",
      ],
    },
  },

  // ---------- Estudiosos ----------
  {
    nome: "Elysia",
    tiers: [2, 3, 4],
    descricoes: {
      coletar: [
        "Elysia quer amostras de {alvo} para estudar as catacumbas.",
      ],
      matar: [
        "Algo tomou as ruínas que Elysia estuda.",
      ],
      resgatar: [
        "Ajudava nas escavações de Elysia e não voltou.",
      ],
    },
  },
  {
    nome: "Kael",
    tiers: [2, 3, 4],
    descricoes: {
      coletar: [
        "Kael precisa de {alvo} para um velho experimento.",
      ],
      matar: [
        "Kael paga uma bebida a quem resolver isso.",
      ],
    },
  },

  // ---------- Guarda e moradores ----------
  {
    nome: "Guarda do Portão Verde",
    tiers: [1, 2, 3],
    descricoes: {
      matar: [
        "A guarda do Portão Verde pede reforço na estrada do sul.",
      ],
      resgatar: [
        "Saiu pelo Portão Verde ao entardecer e não voltou.",
      ],
    },
  },
  {
    nome: "Guarda do Portão do Escudo",
    tiers: [2, 3, 4],
    descricoes: {
      matar: [
        "Ataques perto das casas pobres do leste; a guarda pede ajuda.",
      ],
    },
  },
  {
    nome: "Moradores da Pata do Dragão",
    tiers: [1, 2],
    descricoes: {
      resgatar: [
        "A vizinhança da Pata do Dragão juntou moedas pelo resgate.",
      ],
      matar: [
        "As crianças da Pata do Dragão já não brincam fora dos muros.",
      ],
      coletar: [
        "O festival do bairro precisa de {alvo}.",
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

// {nome} sempre aparece como sujeito da frase, no começo
// (por isso os apelidos acima terminam com vírgula).
export const descricoesHabitantes = {
  resgatar: [
    "{nome} pede ajuda: um parente sumiu há dois dias.",
    "{nome} procura alguém que saiu de manhã e não voltou.",
    "{nome} oferece o que tem pelo retorno de um parente.",
  ],
  matar: [
    "{nome} não aguenta mais os ataques à noite.",
    "{nome} perdeu todas as galinhas para a ameaça.",
    "{nome} paga em moedas e numa boa refeição.",
  ],
  coletar: [
    "{nome} precisa de {alvo} para um remédio caseiro.",
    "{nome} encomendou {alvo}.",
    "{nome} precisa de {alvo} para uma receita de família.",
  ],
};
