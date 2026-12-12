// =====================================================================
//  RECOMPENSAS — tudo o que define quanto cada missão paga
// =====================================================================
//
//  Este é o arquivo para ajustar o balanceamento das recompensas.
//  Os itens extras (consumíveis de caça, gemas/arte de resgate e ingredientes) ficam em
//  js/dados_loot.js; aqui só se escolhe QUAL lista cada tipo usa.
//
//  MOEDAS
//  Os valores são contados em peças de prata (pp).
//  10 pp = 1 peça de ouro (po). Ex.: 37 pp aparece como "3 po, 7 pp".
//
//  CÁLCULO (feito em calcularRecompensa, lá embaixo)
//    1. Sorteia um valor base entre "min" e "max" do tipo da missão.
//    2. Multiplica pela dificuldade × ESCALA_POR_DIA
//       (dificuldade 1 não é multiplicada). A dificuldade é o "tamanho"
//       do serviço: fora da cidade ela também é o prazo em dias; dentro
//       da cidade o prazo é sempre 1 dia, mas o pagamento segue a dificuldade.
//    3. Multiplica pelo bônus do tier (BONUS_TIER).
//    4. Arredonda para baixo.
//    5. Se o tipo tiver item extra, sorteia um item da lista indicada.
//
//  TABELA DE REFERÊNCIA (valores atuais, do menor ao maior possível)
//    CD  6 (tier 1) | resgate: 2 po a 3 po 9 pp       | caça: 1 po a 1 po 9 pp         | coleta: 5 pp a 9 pp
//    CD  9 (tier 1) | resgate: 7 po 2 pp a 14 po      | caça: 3 po 6 pp a 6 po 8 pp    | coleta: 1 po 8 pp a 3 po 2 pp
//    CD 10 (tier 2) | resgate: 9 po a 17 po 5 pp      | caça: 4 po 5 pp a 8 po 5 pp    | coleta: 2 po 2 pp a 4 po
//    CD 13 (tier 2) | resgate: 14 po 4 pp a 28 po     | caça: 7 po 2 pp a 13 po 6 pp   | coleta: 3 po 6 pp a 6 po 4 pp
//    CD 14 (tier 3) | resgate: 18 po 6 pp a 36 po 3 pp| caça: 9 po 3 pp a 17 po 6 pp   | coleta: 4 po 6 pp a 8 po 3 pp
//    CD 17 (tier 3) | resgate: 24 po 8 pp a 48 po 4 pp| caça: 12 po 4 pp a 23 po 5 pp  | coleta: 6 po 2 pp a 11 po 1 pp
//    CD 18 (tier 4) | resgate: 30 po 4 pp a 59 po 3 pp| caça: 15 po 2 pp a 28 po 8 pp  | coleta: 7 po 6 pp a 13 po 6 pp
//    CD 20 (tier 4) | resgate: 35 po 1 pp a 68 po 4 pp| caça: 17 po 5 pp a 33 po 3 pp  | coleta: 8 po 7 pp a 15 po 7 pp
//  (Se mudar os números abaixo, esta tabela deixa de valer: é só referência.)
//
//  ATENÇÃO: mudar "min" ou "max" muda o valor das missões, mas não muda
//  quais missões aparecem no dia. Já trocar o item extra de um tipo
//  (ou tirá-lo) muda o sorteio das missões seguintes daquele dia.
// =====================================================================

import { lootCaca, lootResgate, suprimentosAlquimia } from "./dados_loot.js?v=1.2.1";

// Valor base de cada tipo de missão, em pp (o sorteio inclui min e max).
// itemExtra: lista de dados_loot.js de onde sai o item bônus, ou null para nenhum.
//   Pode ser uma lista única ou um objeto com uma lista por tier ({1:[...],...}).
// chanceItem: chance de a missão trazer o item (1 = sempre, 0.5 = metade).
export const RECOMPENSA_BASE = {
  resgatar: { min: 20, max: 39, itemExtra: lootResgate, chanceItem: 0.5 },
  matar: { min: 10, max: 19, itemExtra: lootCaca },
  coletar: { min: 5, max: 9, itemExtra: suprimentosAlquimia },
};

// Quanto cada ponto de dificuldade multiplica o valor base.
// Ex.: dificuldade 6 → base × 6 × 0,9 = base × 5,4.
export const ESCALA_POR_DIA = 0.9;

// Bônus por tier de dificuldade (1 = sem bônus, 1.3 = +30%).
// tier 1 = CD 6–9 | tier 2 = CD 10–13 | tier 3 = CD 14–17 | tier 4 = CD 18–20
export const BONUS_TIER = {
  1: 1,
  2: 1,
  3: 1.15,
  4: 1.3,
};

// Calcula o dinheiro e o item extra de uma missão.
// "rand" é o sorteador do dia (mesma semente para todos os jogadores).
// Mantenha a ordem dos sorteios (primeiro o valor, depois o item):
// trocar a ordem muda as missões do dia.
export function calcularRecompensa(tipo, dificuldade, tier, rand) {
  const base = RECOMPENSA_BASE[tipo];

  // 1. valor base sorteado entre min e max
  let valor = Math.floor(rand() * (base.max - base.min + 1)) + base.min;

  // 5. item extra (sorteado aqui para manter a ordem dos sorteios)
  let recompensaExtra = null;
  if (base.itemExtra) {
    const lista = Array.isArray(base.itemExtra) ? base.itemExtra : base.itemExtra[tier];
    const item = lista[Math.floor(rand() * lista.length)];
    const chance = base.chanceItem ?? 1;
    // a chance só é sorteada quando é menor que 1 (mantém a ordem dos sorteios)
    if (chance >= 1 || rand() < chance) recompensaExtra = item;
  }

  // 2 e 3. multiplicadores de dificuldade e de tier
  let modificador = dificuldade === 1 ? 1 : dificuldade * ESCALA_POR_DIA;
  modificador *= BONUS_TIER[tier];

  // 4. arredonda para baixo
  valor = Math.floor(valor * modificador);

  return { ouro: formatarMoedas(valor), valorEmPrata: valor, recompensaExtra };
}

// Converte pp em texto: 37 → "3 po, 7 pp"; 40 → "4 po"; 8 → "8 pp".
export function formatarMoedas(valor) {
  const po = Math.floor(valor / 10);
  const pp = valor % 10;

  const resultado = [];
  if (po > 0) resultado.push(`${po} po`);
  if (pp > 0) resultado.push(`${pp} pp`);

  return resultado.join(", ");
}
