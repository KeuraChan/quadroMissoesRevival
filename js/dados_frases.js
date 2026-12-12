// Frases dos contratos.
// - frasesLocal: uma frase de ambientação para cada local de dados_locais.js
//   (a chave precisa ser exatamente igual ao texto do local).
// - frasesDificuldade: um aviso por tipo de missão e faixa de dificuldade.
//   Faixas pela CD: 1 = CD 6–9, 2 = CD 10–13, 3 = CD 14–17, 4 = CD 18–20.
// Para adicionar mais frases, basta acrescentar itens nas listas.

export const frasesLocal = {
  "nas florestas próximas": [
    "As trilhas da mata ficam a meio dia de caminhada da taverna.",
    "Lenhadores relatam movimentos estranhos entre as árvores.",
    "Foi por essas matas que a criança do Portão Verde sumiu, dizem.",
  ],
  "nas montanhas": [
    "O vento cortante das encostas não perdoa os desprevenidos.",
    "Leve corda e mantas: as noites nas alturas são geladas.",
    "Do alto, a cidade murada parece um brinquedo de pedra.",
  ],
  "em uma caverna": [
    "A escuridão da caverna esconde mais do que pedras.",
    "Leve tochas de sobra; a boca da caverna engole a luz.",
    "Os anões da cidade juram que ouviram picaretas lá dentro.",
  ],
  "nas estradas": [
    "As caravanas pedem escolta e olhos atentos pelo caminho.",
    "Marcas de carroça e sangue seco foram vistas na estrada.",
    "As rotas para os Quatro Reinos não podem parar.",
  ],
  "nos túneis": [
    "Os túneis são estreitos; armas longas serão um estorvo.",
    "Ecos sem dono ressoam pelos túneis à noite.",
    "Há quem diga que esses túneis chegam até a cidade.",
  ],
  "em ruínas nas montanhas": [
    "As ruínas guardam pedras antigas e segredos mais antigos ainda.",
    "Dizem que as ruínas desmoronam sobre quem não pisa com cuidado.",
    "Elysia pagaria caro por um mapa dessas ruínas.",
  ],
  "no topo de uma colina": [
    "Do alto da colina se vê tudo, e tudo pode te ver.",
    "A subida é íngreme, mas a vista vale o esforço.",
    "Dali se avista a torre de vigia da taverna.",
  ],
  "na beira de um rio": [
    "A correnteza anda forte desde as últimas chuvas.",
    "Os pescadores evitam aquela margem depois do anoitecer.",
    "Os pescadores trazem histórias estranhas daquelas águas.",
  ],
  "na floresta densa": [
    "Na floresta densa, a luz do sol mal toca o chão.",
    "É fácil se perder entre as árvores; marque o caminho.",
    "Borin diz que nem ele caça por lá depois do pôr do sol.",
  ],
  "no templo antigo": [
    "Os sinos do templo tocam sozinhos em noites de lua nova.",
    "Pise com respeito: o templo ainda tem seus guardiões.",
    "O Clero Dourado nega que esse templo exista.",
  ],
  "em um acampamento próximo": [
    "O acampamento foi abandonado às pressas, sem explicação.",
    "Fogueiras apagadas ainda fumegam no acampamento.",
    "Pode ser coisa de contrabandistas.",
  ],
  "nas cavernas subterrâneas": [
    "As cavernas descem mais fundo do que qualquer mapa conhece.",
    "O ar lá embaixo é pesado e cheira a mofo e ferro.",
    "Dizem que o calor lá embaixo vem do velho covil do dragão.",
  ],
  "no cemitério de espadas": [
    "Mil lâminas fincadas no chão marcam os que ali tombaram.",
    "Os mortos do cemitério de espadas não descansam em paz.",
    "Ninguém sabe a quem pertenceram tantas lâminas.",
  ],
  "no campo de batalha antigo": [
    "Ossos e armaduras enferrujadas ainda cobrem o campo.",
    "Os bardos dizem que a batalha ainda não terminou por lá.",
    "Bardos da taverna ainda cantam essa batalha.",
  ],
  "nos subterrâneos da taverna": [
    "A porta atrás do balcão de Elkas leva a túneis que ninguém mapeou por inteiro.",
    "Os restos do dragão repousam lá embaixo. Algo mais também.",
    "Dizem que o ovo do dragão ainda está escondido nos subterrâneos.",
  ],
  "nas catacumbas sob a cidade": [
    "O túnel secreto da Pata do Dragão desce direto até aqui.",
    "Ossos antigos, inscrições esquecidas e um silêncio que pesa.",
    "Contrabandistas ainda usariam essas passagens, segundo os boatos.",
  ],
  "na mansão esquecida da Pata do Dragão": [
    "Sombras surgem nas janelas de madrugada.",
    "A família nobre sumiu numa noite sem lua, e ninguém que entrou voltou.",
    "As trepadeiras cobrem tudo, até a porta da frente.",
  ],
  "perto do Poço dos Sussurros": [
    "O poço sussurra segredos a quem se aproxima. Nem todos são bons.",
    "Dizem que a magia antiga do dragão ecoa lá dentro.",
    "Num canto esquecido da cidade, onde poucos se atrevem a ir.",
  ],
  "além do Portão Verde": [
    "A estrada do sul começa tranquila. Depois, nem tanto.",
    "Os guardas do Portão Verde contam os viajantes que saem e os que voltam.",
    "Foi ali que a criança desapareceu, há muitos anos.",
  ],
  "nas rotas do Portão da Espada": [
    "O portão mais movimentado da cidade, rumo às montanhas.",
    "Caravanas de aço e madeira chegam por ali todos os dias.",
    "Mercadores pagam bem por rotas seguras.",
  ],
  "nas Montanhas dos Sussurros": [
    "Os elfos da cidade buscam artefatos perdidos nessas montanhas.",
    "O vento por lá carrega vozes que não são de ninguém.",
    "Missões do antigo conselho élfico passaram por estas trilhas.",
  ],
  "nos becos da Pata do Dragão": [
    "Os becos do distrito residencial são estreitos e mal iluminados.",
    "Os vizinhos ouvem barulhos estranhos depois do toque de recolher.",
    "Perto dali fica o túnel secreto que ninguém admite conhecer.",
  ],
  "nos armazéns da Espada Alta": [
    "Caixas de aço e barris de cerveja empilhados até o teto.",
    "Os mercadores do distrito querem tudo resolvido antes da feira.",
    "Ratos, ladrões e contrabandistas adoram esses armazéns.",
  ],
  "nos esgotos da cidade": [
    "O cheiro é ruim; o que vive lá embaixo é pior.",
    "Os esgotos se ligam às catacumbas em algum ponto.",
    "Leve tochas e um lenço para o nariz.",
  ],
  "na Praça Central": [
    "Bem à sombra da Estátua do Dragão Caído.",
    "Entre uma feira e outra, sempre há confusão na praça.",
    "Todo mundo vê tudo na praça, e ninguém viu nada.",
  ],
};

// Usada se um local novo for adicionado sem frase própria
export const fraseLocalPadrao = [
  "Os detalhes serão dados pelo taverneiro a quem aceitar.",
  "Poucos conhecem bem aquelas paragens.",
];

export const frasesDificuldade = {
  resgatar: [
    [
      "Tarefa simples: basta encontrar e trazer de volta.",
      "Provavelmente só se perdeu; nada que um novato não resolva.",
      "Provavelmente só se assustou; nada que uma caneca na taverna não resolva.",
    ],
    [
      "Há sinais de que não está sozinho por lá.",
      "O caminho tem seus perigos; vá preparado.",
      "Rastros de luta foram vistos no caminho.",
    ],
    [
      "Captores armados foram avistados nas redondezas.",
      "O tempo corre contra o desaparecido; cada hora conta.",
      "Pedem resgate, e não pretendem esperar muito.",
    ],
    [
      "Muitos já tentaram e nenhum retornou.",
      "Somente heróis de renome devem aceitar este resgate.",
      "Nem Amargo apostaria nesse retorno.",
    ],
  ],
  matar: [
    [
      "Uma praga incômoda, nada além disso.",
      "Bom serviço para quem está começando.",
      "Tão perigoso quanto um ganso bravo.",
    ],
    [
      "A ameaça cresce a cada dia; não a subestime.",
      "Já feriu alguns caçadores que tentaram antes.",
      "Já levou alguns animais das fazendas.",
    ],
    [
      "Uma criatura feroz, que exige aço e coragem.",
      "Caçadores experientes recusaram este contrato.",
      "Os bardos já começaram a cantar sobre essa fera.",
    ],
    [
      "Fala-se em algo muito maior do que parece.",
      "Apenas os mais fortes devem se aproximar.",
      "Dizem que nem os Heróis do Sussurro a enfrentariam sem preparo.",
    ],
  ],
  coletar: [
    [
      "Coleta tranquila, quase um passeio.",
      "Qualquer aprendiz de herbalista daria conta.",
      "O caminho é curto e conhecido.",
    ],
    [
      "O material é escasso e precisa ser procurado com cuidado.",
      "Animais selvagens rondam os pontos de coleta.",
      "É preciso saber reconhecer o material verdadeiro.",
    ],
    [
      "O lugar é traiçoeiro e o material, delicado.",
      "Outros coletores voltaram de mãos vazias.",
      "Só cresce em lugares que ninguém visita por vontade própria.",
    ],
    [
      "Diz-se que o material é guardado por algo antigo.",
      "Só um especialista sabe onde e como colher.",
      "Harlan e Elian dariam tudo para ter isto nas prateleiras.",
    ],
  ],
};
