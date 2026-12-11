import { mulberry32, gerarMissao } from "./gerador.js?v=1.2";
import { VERSAO } from "./versao.js?v=1.2";

// Como cada tipo aparece no cartaz e qual teste a regra off-game pede
const TIPOS = {
  resgatar: {
    contrato: "Contrato de Resgate",
    onde: "Visto pela última vez",
    teste:
      "5 testes de perícia, um de cada atributo (For, Des, Int, Sab, Car), " +
      "e 1 salvaguarda de Constituição. Com 4 sucessos ou mais, o resgate é concluído.",
    chamados: [
      "Uma família aflita implora por notícias.",
      "Paga-se pelo retorno são e salvo.",
      "Cada dia de demora pesa na balança.",
      "Dizem que ainda há esperança.",
    ],
  },
  matar: {
    contrato: "Contrato de Caça",
    onde: "Ameaça avistada",
    teste:
      "1 teste de Sabedoria (Sobrevivência) e 1 teste de ataque, " +
      "armado ou com magia.",
    chamados: [
      "Os aldeões já não dormem em paz.",
      "Paga-se mediante prova da ameaça abatida.",
      "Que a lâmina ou o feitiço resolvam a questão.",
      "Os viajantes evitam a estrada por medo.",
    ],
  },
  coletar: {
    contrato: "Contrato de Coleta",
    onde: "A colher",
    teste: "1 teste de Inteligência (Natureza) ou Sabedoria (Sobrevivência).",
    chamados: [
      "O boticário da vila aguarda a encomenda.",
      "Exigem-se mãos atentas e olhos treinados.",
      "Paga-se por remessa entregue em bom estado.",
      "Os estoques do herbanário estão no fim.",
    ],
  },
};

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

function faixaDaCD(cd) {
  if (cd <= 9) return 1;
  if (cd <= 13) return 2;
  if (cd <= 17) return 3;
  return 4;
}

function criarCartaz(missao, enfeite) {
  const info = TIPOS[missao.tipo];
  const cd = 12 + (missao.dificuldade - 7);
  const chamado = info.chamados[Math.floor(enfeite() * info.chamados.length)];
  const inclinacao = (enfeite() * 3 - 1.5).toFixed(2);

  const recompensa = missao.recompensaExtra
    ? `${missao.ouro} e ${missao.recompensaExtra}`
    : missao.ouro;

  const div = document.createElement("article");
  div.className = "missao";
  div.style.setProperty("--inclinacao", `${inclinacao}deg`);

  div.innerHTML = `
    <div class="selo faixa-${faixaDaCD(cd)}" title="Classe de Dificuldade">
      <small>CD</small><strong>${cd}</strong>
    </div>
    <p class="missao-tipo">${info.contrato}</p>
    <h2 class="missao-titulo">${capitalizar(missao.alvo)}</h2>
    <p class="missao-chamado">${chamado}</p>
    <hr />
    <dl>
      <dt>${info.onde}</dt><dd>${missao.local}</dd>
      <dt>Recompensa</dt><dd>${recompensa}</dd>
      <dt>Prazo</dt><dd>${missao.dias} ${missao.dias === 1 ? "dia" : "dias"} de tempo livre</dd>
    </dl>
    <p class="missao-teste"><strong>Prova:</strong> ${info.teste}</p>
  `;

  return div;
}

function abrirTaverna() {
  const taverna = document.getElementById("taverna");
  const body = document.body;

  body.classList.add("entrando");
  // um quadro depois, para a transição do zoom já estar valendo
  requestAnimationFrame(() => {
    taverna.classList.add("aberta");
    body.classList.remove("na-taverna");
  });

  const quadro = document.getElementById("quadro");
  const fimDoZoom = (e) => {
    if (e.target !== quadro || e.propertyName !== "transform") return;
    body.classList.remove("entrando");
    quadro.removeEventListener("transitionend", fimDoZoom);
  };
  quadro.addEventListener("transitionend", fimDoZoom);
}

window.onload = () => {
  const container = document.getElementById("missoesContainer");

  const hoje = new Date();
  const seed = parseInt(
    `${String(hoje.getDate()).padStart(2, "0")}${String(
      hoje.getMonth() + 1
    ).padStart(2, "0")}${hoje.getFullYear()}`
  );

  // Sorteio das missões: mesma sequência das versões anteriores
  const rand = mulberry32(seed);
  // Sorteio separado só para enfeites (frase e inclinação do cartaz),
  // para não alterar as missões do dia
  const enfeite = mulberry32(seed ^ 0x5eed);

  for (let i = 0; i < 9; i++) {
    container.appendChild(criarCartaz(gerarMissao(rand), enfeite));
  }

  document.getElementById("dataHoje").textContent =
    "Contratos de " +
    hoje.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

  document.getElementById("versao").textContent = `v${VERSAO}`;

  document.getElementById("btnEntrar").addEventListener("click", abrirTaverna);
};
