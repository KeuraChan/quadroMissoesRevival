// =====================================================================
//  CONTRATANTES — quem pregou o contrato no quadro e por quê
// =====================================================================
//  Baseado no material da Cidade Taverna do Dragão Dormente.
//
//  Cada contratante tem:
//    nome ....... como aparece na assinatura do cartaz
//    titulo ..... quem é / onde trabalha
//    tiers ...... em quais tiers ele costuma pregar contratos (1 a 4)
//    motivos .... frases por tipo de missão (resgatar, matar, coletar).
//                 Só aparece em missões dos tipos que tiverem frases aqui.
//
//  Nas frases de "coletar", {alvo} é trocado pelo material pedido
//  (ex.: "Preciso de {alvo}" → "Preciso de raiz de mandrágora").
//
//  O sorteio do contratante não muda as missões do dia: ele usa o
//  sorteador de enfeites (o mesmo das frases e da inclinação).
//
//  Para adicionar alguém, copie um bloco { ... } e ajuste.
// =====================================================================

export const contratantes = [
  // ---------- Guilda e Taverna (Distrito Coração do Dragão) ----------
  {
    nome: "Amargo",
    titulo: "Mestre da Guilda Revival Chronicles",
    tiers: [3, 4],
    motivos: {
      matar: [
        "Sem conversa. Matem a coisa e tragam prova.",
        "A guilda não tolera ameaças às rotas da cidade. Resolvam.",
        "Já perdi gente boa para isso. Não quero perder mais.",
      ],
      resgatar: [
        "Um dos nossos não voltou. A guilda não abandona os seus.",
        "Tragam de volta. Com vida, de preferência.",
      ],
    },
  },
  {
    nome: "Elkas Mareak",
    titulo: "taberneiro da Taverna do Dragão Dormente",
    tiers: [1, 2, 3],
    motivos: {
      matar: [
        "Meus fornecedores têm medo de cruzar o caminho. Sem eles, sem cerveja!",
        "Um cliente fiel foi atacado voltando para casa. A primeira rodada é por minha conta.",
      ],
      coletar: [
        "Preciso de {alvo} para o novo licor da casa. Segredo de taberneiro!",
        "O cozinheiro jura que o ensopado fica melhor com {alvo}. Vamos ver.",
      ],
      resgatar: [
        "Um dos meus ajudantes de cozinha sumiu. Não costuma faltar sem avisar.",
        "Um hóspede saiu cedo e não voltou para pagar o quarto. Nem para buscar as coisas.",
      ],
    },
  },
  {
    nome: "Drake",
    titulo: "guerreiro de elite da guilda",
    tiers: [3, 4],
    motivos: {
      matar: [
        "Eu mesmo iria, mas a guilda me quer nos muros. Façam valer o nome da Revival Chronicles.",
        "Enfrentei uma dessas uma vez. Levem escudos. E coragem.",
      ],
    },
  },

  // ---------- Comércio (Distrito Espada Alta) ----------
  {
    nome: "Goram",
    titulo: "ferreiro da Forja do Dragão",
    tiers: [1, 2, 3, 4],
    motivos: {
      matar: [
        "Essas pestes estão assustando os carroceiros que trazem meu ferro.",
        "Tragam as partes mais duras da criatura. Quero testar no fogo.",
      ],
      coletar: [
        "Preciso de {alvo} para temperar uma lâmina nova. E nada de material porco.",
      ],
      resgatar: [
        "Meu aprendiz foi buscar carvão e não voltou. Moleque teimoso.",
      ],
    },
  },
  {
    nome: "Harlan e Elian",
    titulo: "alquimistas do Caldeirão do Mártir",
    tiers: [1, 2, 3, 4],
    motivos: {
      coletar: [
        "Precisamos de {alvo} para uma fórmula nova. Frescos, por favor!",
        "Harlan derrubou o estoque inteiro de novo. Precisamos de {alvo}.",
        "Uma encomenda especial exige {alvo}. Pagamos bem pela qualidade.",
      ],
      matar: [
        "Precisamos de partes frescas da criatura para uma poção. Inteiras, se possível.",
      ],
    },
  },
  {
    nome: "Mara",
    titulo: "dona do Armazém do Explorador",
    tiers: [1, 2, 3],
    motivos: {
      resgatar: [
        "Um dos meus carregadores não voltou da última entrega.",
        "Vendi mapas a um grupo que já devia ter voltado. Isso não é bom para os negócios.",
      ],
      coletar: [
        "Meu estoque de {alvo} acabou e há uma expedição saindo em breve.",
      ],
      matar: [
        "Minhas caravanas de suprimentos estão sendo atacadas no caminho.",
      ],
    },
  },
  {
    nome: "Borin",
    titulo: "caçador do Mercado Central",
    tiers: [1, 2, 3],
    motivos: {
      matar: [
        "Essa praga está espantando toda a caça das florestas. Ajudem um velho caçador.",
        "Conheço essas matas como a palma da mão, e isso não devia estar lá.",
      ],
      coletar: [
        "Preciso de {alvo} para curtir as peles desta estação.",
      ],
    },
  },
  {
    nome: "Orin",
    titulo: "herborista do Mercado Central",
    tiers: [1, 2, 3],
    motivos: {
      coletar: [
        "Minhas prateleiras de {alvo} estão vazias, e os doentes não esperam.",
        "Colham {alvo} com cuidado, sem arrancar pela raiz. A natureza agradece.",
      ],
      resgatar: [
        "Meu ajudante foi colher ervas e não voltou. Ele conhece o caminho...",
      ],
    },
  },
  {
    nome: "Talia",
    titulo: "vendedora de tecidos do Mercado Central",
    tiers: [1, 2],
    motivos: {
      coletar: [
        "Preciso de {alvo} para tingir um lote de tecidos. Rápido, que a feira é amanhã!",
      ],
      resgatar: [
        "Minha irmã foi entregar uma encomenda e não voltou.",
      ],
    },
  },
  {
    nome: "Rurik",
    titulo: "mercador de gemas do Mercado Central",
    tiers: [2, 3, 4],
    motivos: {
      coletar: [
        "Pago bem por {alvo}. Sem perguntas, sem testemunhas.",
        "Um cliente muito especial quer {alvo}. Discrição é parte do pagamento.",
      ],
      matar: [
        "Essa coisa guarda um veio de cristais que me interessa. Livrem-se dela.",
      ],
    },
  },
  {
    nome: "Ichi",
    titulo: "dona da Relíquias do Passado",
    tiers: [2, 3],
    motivos: {
      resgatar: [
        "Um fornecedor me deve peças e sumiu. Quero ele de volta inteiro.",
      ],
      coletar: [
        "Preciso de {alvo} para restaurar uma relíquia antiga.",
      ],
    },
  },

  // ---------- Templo e nobreza (Distrito Céu Dourado) ----------
  {
    nome: "Lyra",
    titulo: "sacerdotisa do Templo Dourado",
    tiers: [1, 2, 3, 4],
    motivos: {
      resgatar: [
        "Um fiel do templo desapareceu. O Clero Dourado recompensará... após a devida doação.",
        "Tragam de volta esta alma devota. Os deuses (e o templo) serão gratos.",
      ],
      coletar: [
        "O templo precisa de {alvo} para os rituais de cura. Doações também são aceitas.",
      ],
      matar: [
        "Essa abominação afasta os peregrinos e, com eles, as oferendas.",
      ],
    },
  },
  {
    nome: "Conselho do Céu Dourado",
    titulo: "em nome dos nobres da cidade",
    tiers: [3, 4],
    motivos: {
      resgatar: [
        "Exige-se o retorno imediato e discreto. Nenhuma palavra a ninguém.",
        "A família oferece generosa recompensa e espera absoluto sigilo.",
      ],
      matar: [
        "A ameaça às rotas comerciais com os Quatro Reinos não será tolerada.",
      ],
    },
  },
  {
    nome: "Miranda",
    titulo: "do Refúgio das Estrelas",
    tiers: [2, 3],
    motivos: {
      resgatar: [
        "Um frequentador da biblioteca desapareceu. Ele sabia coisas demais para sumir assim.",
      ],
      coletar: [
        "Um cliente generoso deseja {alvo}. Eu sempre atendo meus clientes.",
      ],
    },
  },

  // ---------- Estudiosos ----------
  {
    nome: "Elysia",
    titulo: "exploradora de ruínas",
    tiers: [2, 3, 4],
    motivos: {
      coletar: [
        "Amostras de {alvo} podem revelar a idade das catacumbas. Tragam com cuidado.",
      ],
      matar: [
        "Algo tomou as ruínas que estudo. Limpem o caminho; os ossos da terra esperam.",
      ],
      resgatar: [
        "Meu assistente de escavação não voltou das ruínas.",
      ],
    },
  },
  {
    nome: "Kael",
    titulo: "mago errante, freguês do Refúgio das Estrelas",
    tiers: [2, 3, 4],
    motivos: {
      coletar: [
        "Preciso de {alvo} para um velho experimento. Não perguntem qual.",
      ],
      matar: [
        "Eu deveria cuidar disso. Já cuidei de coisa pior, antes... Paguem uma bebida a quem conseguir.",
      ],
    },
  },

  // ---------- Povo da cidade (Distrito Pata do Dragão e portões) ----------
  {
    nome: "Guarda do Portão Verde",
    titulo: "vigia da estrada do sul",
    tiers: [1, 2, 3],
    motivos: {
      matar: [
        "Viajantes chegam feridos pela estrada do sul. Precisamos de reforço.",
        "A guarda não pode deixar o portão. Contratamos quem possa.",
      ],
      resgatar: [
        "Alguém atravessou o portão ao entardecer e não voltou. Lembram da criança de anos atrás?",
      ],
    },
  },
  {
    nome: "Guarda do Portão do Escudo",
    titulo: "posto do leste",
    tiers: [2, 3, 4],
    motivos: {
      matar: [
        "Ataques perto das casas mais pobres do leste. O povo está com medo.",
      ],
    },
  },
  {
    nome: "Moradores da Pata do Dragão",
    titulo: "vizinhança do distrito residencial",
    tiers: [1, 2],
    motivos: {
      resgatar: [
        "Juntamos o que pudemos. Por favor, tragam nosso vizinho de volta.",
        "A família está desesperada. Toda a rua contribuiu com a recompensa.",
      ],
      matar: [
        "As crianças já não podem brincar fora dos muros. Ajudem-nos.",
      ],
      coletar: [
        "Precisamos de {alvo} para o festival do bairro.",
      ],
    },
  },
];

// =====================================================================
//  HABITANTES — gente comum da cidade
// =====================================================================
//  Moradores que também pregam contratos, sem tanta descrição.
//  Aparecem em missões de tier 1 a 3 (em cerca de metade delas,
//  no lugar de um dos contratantes acima).
//  "titulo" é opcional: sem ele, o cartaz mostra só o nome.
//  Os motivos são gerais e servem para qualquer habitante.
// =====================================================================

export const habitantes = [
  { nome: "Bram", titulo: "padeiro" },
  { nome: "Hilda", titulo: "lavadeira" },
  { nome: "Tobias" },
  { nome: "Wenna", titulo: "costureira" },
  { nome: "Osric", titulo: "estivador da Espada Alta" },
  { nome: "Marta" },
  { nome: "Fennick", titulo: "aprendiz de escriba" },
  { nome: "Ilse", titulo: "criadora de cabras" },
  { nome: "Garrick" },
  { nome: "Nell", titulo: "ajudante de cozinha" },
  { nome: "Doran", titulo: "carroceiro" },
  { nome: "Sabine" },
  { nome: "Corwin", titulo: "sapateiro" },
  { nome: "Petra", titulo: "parteira" },
  { nome: "Aldo" },
  { nome: "Yara", titulo: "vendedora de flores" },
  { nome: "Thorvald", titulo: "mineiro aposentado" },
  { nome: "Joaquim", titulo: "pescador" },
  { nome: "Inês" },
  { nome: "Rosalina", titulo: "dona de pensão" },
  { nome: "Benedito", titulo: "sineiro" },
  { nome: "Jory" },
  { nome: "Uma mãe aflita" },
  { nome: "Um vizinho preocupado" },
  { nome: "Anônimo" },
  { nome: "Assinado apenas com um X" },
];

export const motivosHabitantes = {
  resgatar: [
    "Por favor, ajudem. Não sei mais a quem recorrer.",
    "Saiu de manhã e não voltou. Não é do feitio.",
    "Pago o que tiver, só tragam de volta.",
    "Já faz dois dias. A guarda não fez nada.",
  ],
  matar: [
    "Não aguento mais esse barulho à noite.",
    "Levou minhas galinhas. Todas.",
    "Meus filhos têm medo de sair de casa.",
    "Pago em moedas e numa boa refeição.",
  ],
  coletar: [
    "Preciso de {alvo}. É para um remédio da minha mãe.",
    "Quem trouxer {alvo} primeiro leva a recompensa.",
    "Encomenda de {alvo}, entregar na Pata do Dragão.",
    "Minha receita de família leva {alvo}.",
  ],
};
