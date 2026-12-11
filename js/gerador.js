import { alvos } from "./dados_alvos.js?v=1.2";
import { locais } from "./dados_locais.js?v=1.2";
import { partesDeMonstros, suprimentosAlquimia } from "./dados_loot.js?v=1.2";

// PRNG
export function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Tiers pela dificuldade (CD = dificuldade + 5):
// tier 1 = CD 6–9, tier 2 = CD 10–13, tier 3 = CD 14–17, tier 4 = CD 18–20
export function tierDaDificuldade(dificuldade) {
  if (dificuldade <= 4) return 1;
  if (dificuldade <= 8) return 2;
  if (dificuldade <= 12) return 3;
  return 4;
}

// Multiplicador de recompensa por tier
const BONUS_TIER = { 1: 1, 2: 1, 3: 1.15, 4: 1.3 };

function formatarMoedas(valor) {
  const po = Math.floor(valor / 10);
  const pp = valor % 10;

  let resultado = [];
  if (po > 0) resultado.push(`${po} po`);
  if (pp > 0) resultado.push(`${pp} pp`);

  return resultado.join(", ");
}

export function gerarMissao(rand) {
  const tipos = ["resgatar", "matar", "coletar"];
  const tipo = tipos[Math.floor(rand() * tipos.length)];

  // 🎯 Dificuldade
  const dificuldades = [1, 1, 1, 1, 1, 1, 1, 1, 
                        2, 2, 2, 2, 2, 2, 2, 2,
                        3, 3, 3, 3, 3, 3,
                        4, 4, 4, 4, 4, 4,
                        5, 5, 5, 5, 5,
                        6, 6, 6, 6, 6,
                        7, 7, 7, 7,
                        8, 8, 8, 8,
                        9, 9, 9,
                        10, 10, 10,
                        11, 11,
                        12, 12,
                        13, 13,
                        14, 14,
                        15];
  const dificuldade =
    dificuldades[Math.floor(rand() * dificuldades.length)];

  // 🏷️ Tier: define quais alvos podem aparecer e o bônus de recompensa
  const tier = tierDaDificuldade(dificuldade);

  const listaAlvos = alvos[tipo][tier];
  const alvo = listaAlvos[Math.floor(rand() * listaAlvos.length)];
  const local = locais[Math.floor(rand() * locais.length)];

  const dias = dificuldade;

  // 💰 Recompensas (valor base em prata)
  let valor = 0;
  let recompensaExtra = null;

  if (tipo === "matar") {
    valor = Math.floor(rand() * 10) + 10;
    recompensaExtra =
      partesDeMonstros[Math.floor(rand() * partesDeMonstros.length)];
  }

  if (tipo === "coletar") {
    valor = Math.floor(rand() * 5) + 5;
    recompensaExtra =
      suprimentosAlquimia[Math.floor(rand() * suprimentosAlquimia.length)];
  }

  if (tipo === "resgatar") {
    valor = Math.floor(rand() * 20) + 20;
  }

  // Escala por dias
  let modificador = dias === 1 ? 1 : dias * 0.9;
  // Bônus para as missões mais difíceis
  modificador *= BONUS_TIER[tier];
  valor = Math.floor(valor * modificador);

  return {
    tipo,
    alvo,
    local,
    dificuldade,
    tier,
    dias,
    ouro: formatarMoedas(valor),
    recompensaExtra
  };
}



