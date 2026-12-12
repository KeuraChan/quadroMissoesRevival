// Locais onde as missões acontecem (cada um tem a mesma chance).
// Escreva já com a preposição ("nas montanhas", "em uma caverna"),
// pois o texto aparece direto no cartaz.
// Ao criar um local novo, adicione também uma frase para ele em
// js/dados_frases.js (sem frase, o cartaz usa uma genérica).
export const locais = [
  "nas florestas próximas",
  "nas montanhas",
  "em uma caverna",
  "nas estradas",
  "nos túneis",
  "em ruínas nas montanhas",
  "no topo de uma colina",
  "na beira de um rio",
  "na floresta densa",
  "no templo antigo",
  "em um acampamento próximo",
  "nas cavernas subterrâneas",
  "no cemitério de espadas",
  "no campo de batalha antigo",

  // Arredores da Cidade Taverna do Dragão Dormente
  "além do Portão Verde",
  "nas rotas do Portão da Espada",
  "nas Montanhas dos Sussurros",

  // Dentro da cidade (prazo sempre de 1 dia: ver locaisNaCidade abaixo)
  "nos subterrâneos da taverna",
  "nas catacumbas sob a cidade",
  "na mansão esquecida da Pata do Dragão",
  "perto do Poço dos Sussurros",
  "nos becos da Pata do Dragão",
  "nos armazéns da Espada Alta",
  "nos esgotos da cidade",
  "na Praça Central",
];

// Locais que ficam DENTRO dos muros da cidade.
// Missões nesses lugares têm prazo de apenas 1 dia de tempo livre.
// Ao criar um local novo dentro da cidade, coloque-o nas duas listas.
export const locaisNaCidade = [
  "nos subterrâneos da taverna",
  "nas catacumbas sob a cidade",
  "na mansão esquecida da Pata do Dragão",
  "perto do Poço dos Sussurros",
  "nos becos da Pata do Dragão",
  "nos armazéns da Espada Alta",
  "nos esgotos da cidade",
  "na Praça Central",
];
