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
  ],
  "nas montanhas": [
    "O vento cortante das encostas não perdoa os desprevenidos.",
    "Leve corda e mantas: as noites nas alturas são geladas.",
  ],
  "em uma caverna": [
    "A escuridão da caverna esconde mais do que pedras.",
    "Leve tochas de sobra; a boca da caverna engole a luz.",
  ],
  "nas estradas": [
    "As caravanas pedem escolta e olhos atentos pelo caminho.",
    "Marcas de carroça e sangue seco foram vistas na estrada.",
  ],
  "nos túneis": [
    "Os túneis são estreitos; armas longas serão um estorvo.",
    "Ecos sem dono ressoam pelos túneis à noite.",
  ],
  "em ruínas nas montanhas": [
    "As ruínas guardam pedras antigas e segredos mais antigos ainda.",
    "Dizem que as ruínas desmoronam sobre quem não pisa com cuidado.",
  ],
  "no topo de uma colina": [
    "Do alto da colina se vê tudo, e tudo pode te ver.",
    "A subida é íngreme, mas a vista vale o esforço.",
  ],
  "na beira de um rio": [
    "A correnteza anda forte desde as últimas chuvas.",
    "Os pescadores evitam aquela margem depois do anoitecer.",
  ],
  "na floresta densa": [
    "Na floresta densa, a luz do sol mal toca o chão.",
    "É fácil se perder entre as árvores; marque o caminho.",
  ],
  "no templo antigo": [
    "Os sinos do templo tocam sozinhos em noites de lua nova.",
    "Pise com respeito: o templo ainda tem seus guardiões.",
  ],
  "em um acampamento próximo": [
    "O acampamento foi abandonado às pressas, sem explicação.",
    "Fogueiras apagadas ainda fumegam no acampamento.",
  ],
  "nas cavernas subterrâneas": [
    "As cavernas descem mais fundo do que qualquer mapa conhece.",
    "O ar lá embaixo é pesado e cheira a mofo e ferro.",
  ],
  "no cemitério de espadas": [
    "Mil lâminas fincadas no chão marcam os que ali tombaram.",
    "Os mortos do cemitério de espadas não descansam em paz.",
  ],
  "no campo de batalha antigo": [
    "Ossos e armaduras enferrujadas ainda cobrem o campo.",
    "Os bardos dizem que a batalha ainda não terminou por lá.",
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
    ],
    [
      "Há sinais de que não está sozinho por lá.",
      "O caminho tem seus perigos; vá preparado.",
    ],
    [
      "Captores armados foram avistados nas redondezas.",
      "O tempo corre contra o desaparecido; cada hora conta.",
    ],
    [
      "Muitos já tentaram e nenhum retornou.",
      "Somente heróis de renome devem aceitar este resgate.",
    ],
  ],
  matar: [
    [
      "Uma praga incômoda, nada além disso.",
      "Bom serviço para quem está começando.",
    ],
    [
      "A ameaça cresce a cada dia; não a subestime.",
      "Já feriu alguns caçadores que tentaram antes.",
    ],
    [
      "Uma criatura feroz, que exige aço e coragem.",
      "Caçadores experientes recusaram este contrato.",
    ],
    [
      "Fala-se em algo muito maior do que parece.",
      "Apenas os mais fortes devem se aproximar.",
    ],
  ],
  coletar: [
    [
      "Coleta tranquila, quase um passeio.",
      "Qualquer aprendiz de herbalista daria conta.",
    ],
    [
      "O material é escasso e precisa ser procurado com cuidado.",
      "Animais selvagens rondam os pontos de coleta.",
    ],
    [
      "O lugar é traiçoeiro e o material, delicado.",
      "Outros coletores voltaram de mãos vazias.",
    ],
    [
      "Diz-se que o material é guardado por algo antigo.",
      "Só um especialista sabe onde e como colher.",
    ],
  ],
};
