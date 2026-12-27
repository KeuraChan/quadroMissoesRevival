// =====================================================================
//  GERADOR DE MISSÕES
// =====================================================================
//  Monta uma missão sorteando, nesta ordem:
//    tipo → dificuldade → alvo (do tier) → local → recompensa
//
//  Todos os sorteios usam o "rand" do dia, criado em main.js a partir
//  da data. Por isso todos os jogadores veem as mesmas missões no mesmo
//  dia. Mudar a ORDEM dos sorteios (ou a quantidade deles) muda quais
//  missões aparecem; mudar só os valores das listas, não.
//
//  Onde editar cada coisa:
//    - alvos por tipo e tier ........ js/dados_alvos.js
//    - locais ....................... js/dados_locais.js
//    - itens extras (loot) .......... js/dados_loot.js
//    - dinheiro e bônus ............. js/recompensas.js
//    - chance de cada dificuldade ... PESO_DIFICULDADE, abaixo
//    - missões dentro da cidade ..... TIER_MAXIMO_NA_CIDADE, abaixo
// =====================================================================

import { alvos } from "./dados_alvos.js?v=1.2.9";
import { locais, locaisNaCidade } from "./dados_locais.js?v=1.2.9";
import { calcularRecompensa } from "./recompensas.js?v=1.2.9";

// Sorteador com semente (mulberry32): a mesma semente sempre gera a
// mesma sequência de números entre 0 e 1. Não precisa mexer aqui.
export function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Tipos de missão possíveis (cada um tem a mesma chance).
// Os nomes precisam bater com as chaves de dados_alvos.js e recompensas.js.
const TIPOS = ["resgatar", "matar", "coletar"];

// Chance de cada dificuldade: quanto maior o peso, mais vezes ela aparece.
// A CD mostrada no cartaz é dificuldade + 5, e o prazo em dias é igual
// à dificuldade. Ex.: dificuldade 3 → CD 8, prazo de 3 dias.
// Exceção: missões dentro da cidade (locaisNaCidade) duram sempre 1 dia
// e só aparecem até o tier definido em TIER_MAXIMO_NA_CIDADE.
// Hoje: dificuldade 1 aparece 8 vezes mais que a 15 (peso 8 contra 1).
const PESO_DIFICULDADE = {
  1: 8,
  2: 8,
  3: 6,
  4: 6,
  5: 5,
  6: 5,
  7: 4,
  8: 4,
  9: 3,
  10: 3,
  11: 2,
  12: 2,
  13: 2,
  14: 2,
  15: 1,
};

// Lista com cada dificuldade repetida conforme o peso (sorteio ponderado).
const SACO_DE_DIFICULDADES = Object.entries(PESO_DIFICULDADE).flatMap(
  ([dificuldade, peso]) => Array(peso).fill(Number(dificuldade))
);

// Tiers pela dificuldade (CD = dificuldade + 5). Usados para escolher os
// alvos, o bônus de recompensa, a cor do selo e os avisos do cartaz.
//   tier 1 = CD 6–9 | tier 2 = CD 10–13 | tier 3 = CD 14–17 | tier 4 = CD 18–20
export function tierDaDificuldade(dificuldade) {
  if (dificuldade <= 4) return 1;
  if (dificuldade <= 8) return 2;
  if (dificuldade <= 12) return 3;
  return 4;
}

// Até qual tier as missões podem acontecer dentro da cidade. Como lá o
// prazo é de só 1 dia, os serviços difíceis (e bem pagos) ficam fora dos
// muros. Hoje: só tier 1 (CD 6–9). Use 4 para liberar todos os tiers.
const TIER_MAXIMO_NA_CIDADE = 1;

// Locais fora da cidade, usados nos tiers acima do limite.
const locaisForaDaCidade = locais.filter((l) => !locaisNaCidade.includes(l));

// Sorteia um item de uma lista.
const sortear = (lista, rand) => lista[Math.floor(rand() * lista.length)];

// Gera uma missão. Retorna:
//   tipo, alvo, local, dificuldade (1–15), tier (1–4), dias,
//   ouro (texto, ex. "3 po, 7 pp") e recompensaExtra (texto ou null).
export function gerarMissao(rand) {
  const tipo = sortear(TIPOS, rand);

  const dificuldade = sortear(SACO_DE_DIFICULDADES, rand);
  const tier = tierDaDificuldade(dificuldade);

  const alvo = sortear(alvos[tipo][tier], rand);
  const local = sortear(tier <= TIER_MAXIMO_NA_CIDADE ? locais : locaisForaDaCidade, rand);

  // Prazo em dias de tempo livre: dentro da cidade é sempre 1 dia;
  // fora dela, igual à dificuldade.
  const naCidade = locaisNaCidade.includes(local);
  const dias = naCidade ? 1 : dificuldade;

  // O dinheiro segue o prazo: quem gasta mais dias recebe mais
  const { ouro, recompensaExtra } = calcularRecompensa(tipo, dias, tier, rand);

  return {
    tipo,
    alvo,
    local,
    dificuldade,
    tier,
    dias,
    naCidade,
    ouro,
    recompensaExtra,
  };
}
