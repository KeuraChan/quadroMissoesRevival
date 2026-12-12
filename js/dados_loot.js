// =====================================================================
//  ITENS EXTRAS (LOOT)
// =====================================================================
//  Listas de onde sai o item bônus das missões (ver js/recompensas.js):
//    - lootCaca ............. missões de caça (por tier: 1 a 4)
//    - lootResgate .......... missões de resgate (por tier: 1 a 4)
//    - suprimentosAlquimia .. missões de coleta
//
//  Caça dá coisas ÚTEIS para o personagem: consumíveis (poções, venenos,
//  frascos, pergaminhos) e partes de monstro com valor de venda claro.
//  Resgate dá o "agradecimento" da família: gemas e obras de arte do
//  Guia do Mestre (DMG p. 134–135), com o valor de venda entre parênteses.
//    tier 1: gemas de 10 po
//    tier 2: gemas de 50 po e obras de arte de 25 po
//    tier 3: gemas de 100 po e obras de arte de 25 po
//    tier 4: gemas de 100 po e, raramente, obras de arte de 250 po
//
//  A CHANCE de cada item é dada pela quantidade de vezes que ele aparece
//  na lista. Ex.: um item repetido 4 vezes sai 4 vezes mais que um item
//  que aparece só 1 vez. Para deixar algo mais raro, apague repetições;
//  para deixar mais comum, repita a linha.
// =====================================================================

// Repete um item n vezes (atalho para dar peso sem copiar linhas).
const x = (n, item) => Array(n).fill(item);

// ---------------------------------------------------------------------
//  CAÇA — consumíveis e partes de monstro
// ---------------------------------------------------------------------
export const lootCaca = {
  1: [
    ...x(4, "Presas e garras da fera (vende por 1 po)"),
    ...x(4, "Couro curtido da fera (vende por 2 po)"),
    ...x(3, "Frasco de Óleo (arremessável, +5 de fogo se aceso)"),
    ...x(3, "Antitoxina (vantagem contra veneno por 1 hora)"),
    ...x(2, "Frasco de Ácido (2d6 de dano ácido)"),
    ...x(2, "Veneno Básico (+1d4 de veneno na lâmina por 1 min)"),
    ...x(1, "Poção de Cura (2d4+2 PV)"),
  ],
  2: [
    ...x(4, "Poção de Cura (2d4+2 PV)"),
    ...x(3, "Frasco de Ácido (2d6 de dano ácido)"),
    ...x(3, "Fogo Alquímico (1d4 de fogo por turno)"),
    ...x(3, "Veneno Básico (+1d4 de veneno na lâmina por 1 min)"),
    ...x(2, "Antitoxina (vantagem contra veneno por 1 hora)"),
    ...x(2, "Poção de Escalada (deslocamento de escalada por 1 hora)"),
    ...x(2, "Glândula de veneno da criatura (vende por 10 po)"),
    ...x(1, "Pergaminho de Magia de 1º círculo"),
  ],
  3: [
    ...x(3, "2x Poção de Cura (2d4+2 PV)"),
    ...x(3, "Poção de Cura Maior (4d4+4 PV)"),
    ...x(2, "Poção de Resistência (um tipo de dano, 1 hora)"),
    ...x(2, "Veneno de Serpente (3d6 de veneno, CD 11 Con)"),
    ...x(2, "Óleo Escorregadio (efeito de Movimentação Livre por 8 h)"),
    ...x(2, "Pergaminho de Magia de 2º círculo"),
    ...x(1, "Poção de Força de Gigante da Colina (For 21 por 1 hora)"),
    ...x(1, "Escamas da criatura (vende por 50 po)"),
  ],
  4: [
    ...x(3, "Poção de Cura Maior (4d4+4 PV)"),
    ...x(2, "Poção de Cura Superior (8d4+8 PV)"),
    ...x(2, "Poção de Heroísmo (10 PV temporários e Bênção por 1 hora)"),
    ...x(2, "Pergaminho de Magia de 3º círculo"),
    ...x(2, "Poção de Resistência (um tipo de dano, 1 hora)"),
    ...x(1, "Poção de Invulnerabilidade (resistência a todo dano por 1 min)"),
    ...x(1, "Elixir de Saúde (cura doenças e condições)"),
    ...x(1, "Coração da criatura (vende por 100 po)"),
  ],
};

// ---------------------------------------------------------------------
//  RESGATE — gemas e obras de arte (DMG)
// ---------------------------------------------------------------------
const gemas10 = [
  "Azurita (gema, 10 po)", "Ágata Listrada (gema, 10 po)", "Quartzo Azul (gema, 10 po)",
  "Ágata Olho (gema, 10 po)", "Hematita (gema, 10 po)", "Lápis-lazúli (gema, 10 po)",
  "Malaquita (gema, 10 po)", "Ágata Musgo (gema, 10 po)", "Obsidiana (gema, 10 po)",
  "Rodocrosita (gema, 10 po)", "Olho de Tigre (gema, 10 po)", "Turquesa (gema, 10 po)",
];
const gemas50 = [
  "Heliotrópio (gema, 50 po)", "Cornalina (gema, 50 po)", "Calcedônia (gema, 50 po)",
  "Crisoprásio (gema, 50 po)", "Citrino (gema, 50 po)", "Jaspe (gema, 50 po)",
  "Pedra da Lua (gema, 50 po)", "Ônix (gema, 50 po)", "Quartzo (gema, 50 po)",
  "Sardônica (gema, 50 po)", "Quartzo Rosa Estrela (gema, 50 po)", "Zircão (gema, 50 po)",
];
const gemas100 = [
  "Âmbar (gema, 100 po)", "Ametista (gema, 100 po)", "Crisoberilo (gema, 100 po)",
  "Coral (gema, 100 po)", "Granada (gema, 100 po)", "Jade (gema, 100 po)",
  "Azeviche (gema, 100 po)", "Pérola (gema, 100 po)", "Espinela (gema, 100 po)",
  "Turmalina (gema, 100 po)",
];
const arte25 = [
  "Jarro de prata (arte, 25 po)", "Estatueta de osso entalhado (arte, 25 po)",
  "Pequeno bracelete de ouro (arte, 25 po)", "Vestes de tecido de ouro (arte, 25 po)",
  "Máscara de veludo negro bordada em prata (arte, 25 po)",
  "Cálice de cobre com filigrana de prata (arte, 25 po)",
  "Par de dados de osso gravados (arte, 25 po)",
  "Espelho pequeno em moldura de madeira pintada (arte, 25 po)",
  "Lenço de seda bordado (arte, 25 po)",
  "Medalhão de ouro com retrato pintado (arte, 25 po)",
];
const arte250 = [
  "Anel de ouro com heliotrópios (arte, 250 po)", "Estatueta de marfim entalhado (arte, 250 po)",
  "Bracelete grande de ouro (arte, 250 po)", "Colar de prata com pingente de gema (arte, 250 po)",
  "Coroa de bronze (arte, 250 po)", "Manto de seda bordado a ouro (arte, 250 po)",
  "Tapeçaria grande e bem-feita (arte, 250 po)", "Caneca de latão com incrustação de jade (arte, 250 po)",
  "Caixa de estatuetas de animais em turquesa (arte, 250 po)",
  "Gaiola de ouro com filigrana de electrum (arte, 250 po)",
];

export const lootResgate = {
  1: [...gemas10],
  2: [...gemas50, ...arte25],
  3: [...gemas100, ...arte25],
  4: [...gemas100, ...gemas100, ...arte250],
};

// ---------------------------------------------------------------------
//  COLETA — ingredientes de alquimia
// ---------------------------------------------------------------------
export const suprimentosAlquimia = [
  // Ingredientes comuns (mais chances)
  "Flor de Sangue (Poção de Cura)",
  "Flor de Sangue (Poção de Cura)",
  "Flor de Sangue (Poção de Cura)",
  "Flor de Sangue (Poção de Cura)",
  "Flor de Sangue (Poção de Cura)",
  "Folhas de Eldoria (Poção de Cura)",
  "Folhas de Eldoria (Poção de Cura)",
  "Folhas de Eldoria (Poção de Cura)",
  "Folhas de Eldoria (Poção de Cura)",
  "Folhas de Eldoria (Poção de Cura)",
  "Musgo Dourado (Poção de Resistência)",
  "Musgo Dourado (Poção de Resistência)",
  "Musgo Dourado (Poção de Resistência)",
  "Musgo Dourado (Poção de Resistência)",
  "Musgo Dourado (Poção de Resistência)",
  "Musgo Dourado (Poção de Resistência)",

  // Ingredientes incomuns (menos chances)
  "Raiz de Mandrágora (Poção de Força de Gigante)",
  "Raiz de Mandrágora (Poção de Força de Gigante)",
  "Raiz de Mandrágora (Poção de Força de Gigante)",
  "Pétalas de Fogo (Poção de Sopro de Fogo)",
  "Pétalas de Fogo (Poção de Sopro de Fogo)",
  "Pétalas de Fogo (Poção de Sopro de Fogo)",
  "Raiz de Dragão (Elixir de Vitalidade)",
  "Raiz de Dragão (Elixir de Vitalidade)",
  "Raiz de Dragão (Elixir de Vitalidade)",
  "Erva Sombria (Poção de Visão Noturna)",
  "Erva Sombria (Poção de Visão Noturna)",
  "Erva Sombria (Poção de Visão Noturna)",
  "Pólen de Alvorada (Poção de Resistência a Fogo)",
  "Pólen de Alvorada (Poção de Resistência a Fogo)",
  "Pólen de Alvorada (Poção de Resistência a Fogo)",
  "Flor de Cristal (Poção de Magia)",
  "Flor de Cristal (Poção de Magia)",
  "Flor de Cristal (Poção de Magia)",

  // Ingredientes Raros
  "2x Flor de Sangue (Poção de Cura)",
  "2x Flor de Sangue (Poção de Cura)",
  "Raiz de Chifre-de-Águia (Poção de Voo)",
  "Raiz de Chifre-de-Águia (Poção de Voo)",
  "Flor da Lua (Poção de Invisibilidade)",
  "Flor da Lua (Poção de Invisibilidade)",
  "1x Poção de Cura",
  "1x Poção de Cura",
  "Erva-dos-Ventos (Poção de Velocidade)",
  "Erva-dos-Ventos (Poção de Velocidade)",
  "Cacto Espinhoso (Poção de Regeneração)",
  "Cacto Espinhoso (Poção de Regeneração)",
  "Cascas de Fungo Negro (Antídoto)",
  "Cascas de Fungo Negro (Antídoto)",

  // Poções de Ultra Raras
  "1x Poção de Cura Maior",
  "2x Poções de Cura",
  "1x Elixir de Resistência"

]
