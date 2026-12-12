// =====================================================================
//  MAIN — monta a página
// =====================================================================
//  - Gera as 9 missões do dia e cria um cartaz para cada uma.
//  - Cuida do cartaz "arrancado" do quadro (clique em uma missão).
//  - Abre as portas da taverna e inicia a música.
//  - Liga o controle de volume e o número da versão.
//
//  Textos fixos dos cartazes (nome do contrato e teste de cada tipo)
//  ficam em TIPOS, logo abaixo.
// =====================================================================

import { mulberry32, gerarMissao } from "./gerador.js?v=1.2.1";
import { VERSAO } from "./versao.js?v=1.2.1";
import { frasesLocal, fraseLocalPadrao, frasesDificuldade } from "./dados_frases.js?v=1.2.1";
import { contratantes, habitantes, motivosHabitantes } from "./dados_contratantes.js?v=1.2.1";
import { iniciarMusica, alternarMudo, somArrancar, obterVolume, definirVolume } from "./audio.js?v=1.2.1";

// Como cada tipo aparece no cartaz e qual teste a regra off-game pede
// Para cada tipo: título do contrato, rótulo do local e o teste das
// regras off-game que aparece no quadro "Prova".
const TIPOS = {
  resgatar: {
    contrato: "Contrato de Resgate",
    onde: "Visto pela última vez",
    teste:
      "5 testes de perícia, um de cada atributo (For, Des, Int, Sab, Car), " +
      "e 1 salvaguarda de Constituição. Com 4 sucessos ou mais, o resgate é concluído.",
  },
  matar: {
    contrato: "Contrato de Caça",
    onde: "Ameaça avistada",
    teste:
      "1 teste de Sabedoria (Sobrevivência) e 1 teste de ataque, " +
      "armado ou com magia.",
  },
  coletar: {
    contrato: "Contrato de Coleta",
    onde: "A colher",
    teste: "1 teste de Inteligência (Natureza) ou Sabedoria (Sobrevivência).",
  },
};

// Primeira letra maiúscula: "rato gigante" → "Rato gigante"
// Escolhe quem pregou o contrato:
//  - nos tiers 1 a 3, em cerca de metade das vezes é um habitante comum;
//  - senão, alguém da lista de contratantes que tenha motivos para esse
//    tipo de missão e que costume aparecer nesse tier.
function escolherContratante(missao, rand) {
  let nome, titulo, motivo;

  const possiveis = contratantes.filter(
    (c) => c.motivos[missao.tipo] && c.tiers.includes(missao.tier)
  );
  const usarHabitante = missao.tier <= 3 && rand() < 0.5;

  if (usarHabitante || possiveis.length === 0) {
    const h = sortear(habitantes, rand);
    nome = h.nome;
    titulo = h.titulo;
    motivo = sortear(motivosHabitantes[missao.tipo], rand);
  } else {
    const c = sortear(possiveis, rand);
    nome = c.nome;
    titulo = c.titulo;
    motivo = sortear(c.motivos[missao.tipo], rand);
  }

  return {
    motivo: motivo.replaceAll("{alvo}", missao.alvo),
    assinatura: titulo ? `${nome}, ${titulo}` : nome,
  };
}

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);
const sortear = (lista, rand) => lista[Math.floor(rand() * lista.length)];

// Cria o HTML de um cartaz de missão.
// "enfeite" é um sorteador separado, só para frases, inclinação, largura
// e giro do lacre; assim mexer na aparência não muda as missões do dia.
function criarCartaz(missao, enfeite) {
  const info = TIPOS[missao.tipo];
  const cd = 12 + (missao.dificuldade - 7); // = dificuldade + 5
  const faixa = missao.tier;

  const fraseLocal = sortear(frasesLocal[missao.local] || fraseLocalPadrao, enfeite);
  const fraseDificuldade = sortear(frasesDificuldade[missao.tipo][faixa - 1], enfeite);
  const contratante = escolherContratante(missao, enfeite);
  const inclinacao = (enfeite() * 3 - 1.5).toFixed(2);
  const largura = Math.round(270 + enfeite() * 80); // 270 a 350 px
  const desnivel = Math.round(enfeite() * 18); // pequeno desalinhamento vertical
  const giroLacre = Math.round(enfeite() * 40 - 20); // lacre carimbado meio torto

  const recompensa = missao.recompensaExtra
    ? `${missao.ouro} e ${missao.recompensaExtra}`
    : missao.ouro;

  const div = document.createElement("article");
  div.className = "missao";
  div.tabIndex = 0;
  div.setAttribute("role", "button");
  div.setAttribute("aria-label", `${info.contrato}: ${missao.alvo}. Abrir contrato`);
  div.style.setProperty("--inclinacao", `${inclinacao}deg`);
  div.style.setProperty("--largura", `${largura}px`);
  div.style.setProperty("--desnivel", `${desnivel}px`);

  div.innerHTML = `
    <div class="selo faixa-${faixa}" title="Classe de Dificuldade">
      <small>CD</small><strong>${cd}</strong>
    </div>
    <p class="missao-tipo">${info.contrato}</p>
    <h2 class="missao-titulo">${capitalizar(missao.alvo)}</h2>
    <p class="missao-chamado">${fraseLocal}</p>
    ${contratante ? `
    <blockquote class="missao-pedido">
      <p>“${contratante.motivo}”</p>
      <cite>— ${contratante.assinatura}</cite>
    </blockquote>` : ""}
    <hr />
    <dl>
      <dt>${info.onde}</dt><dd>${missao.local}</dd>
      <dt>Recompensa</dt><dd>${recompensa}</dd>
      <dt>Prazo</dt><dd>${missao.dias} ${missao.dias === 1 ? "dia" : "dias"} de tempo livre${missao.naCidade ? " (dentro dos muros)" : ""}</dd>
    </dl>
    <p class="missao-aviso faixa-${faixa}">${fraseDificuldade}</p>
    <p class="missao-teste"><strong>Prova:</strong> ${info.teste}</p>
    <div class="lacre" style="--giro: ${giroLacre}deg" aria-hidden="true">
      <img src="img/selo-guilda-cera.png" alt="" />
    </div>
  `;

  return div;
}

// ---------- arrancar o cartaz do quadro e trazer para a frente ----------

const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let aberto = null; // { original, copia }

// Animação de ida: do lugar no quadro até o centro da tela,
// subindo um pouco e girando, como se fosse arrancado do prego.
// O tamanho não muda em nenhum momento.
function animarEntre(el, deRect, paraRect, inclinacaoDe, duracao) {
  const dx = deRect.left + deRect.width / 2 - (paraRect.left + paraRect.width / 2);
  const dy = deRect.top + deRect.height / 2 - (paraRect.top + paraRect.height / 2);
  return el.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) rotate(${inclinacaoDe})` },
      { transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 30}px) rotate(-4deg)`, offset: 0.3 },
      { transform: "translate(0, 0) rotate(0deg)" },
    ],
    { duration: reduzirMovimento ? 1 : duracao, easing: "cubic-bezier(0.3, 0.7, 0.2, 1)" }
  );
}

// Clique em um cartaz: toca o som, deixa o lugar vazio no quadro e
// mostra uma cópia do cartaz na frente, sobre um fundo escuro.
function abrirCartaz(original) {
  if (aberto) return;
  somArrancar();

  const destaque = document.getElementById("destaque");
  const palco = destaque.querySelector(".destaque-palco");

  const copia = original.cloneNode(true);
  copia.classList.add("missao-destaque");
  copia.removeAttribute("role");
  copia.removeAttribute("tabindex");
  copia.style.removeProperty("--inclinacao");
  // mesmo tamanho exato do cartaz no quadro
  copia.style.width = `${original.offsetWidth}px`;
  copia.style.flex = "none";

  const fechar = document.createElement("button");
  fechar.type = "button";
  fechar.className = "destaque-fechar";
  fechar.textContent = "Devolver ao quadro";
  fechar.addEventListener("click", fecharCartaz);

  palco.appendChild(copia);
  palco.appendChild(fechar);
  destaque.hidden = false;
  document.body.classList.add("com-destaque");

  const deRect = original.getBoundingClientRect();
  const paraRect = copia.getBoundingClientRect();
  const inclinacao = getComputedStyle(original).getPropertyValue("--inclinacao").trim() || "0deg";
  original.classList.add("arrancada");

  animarEntre(copia, deRect, paraRect, inclinacao, 650);
  fechar.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduzirMovimento ? 1 : 400, delay: reduzirMovimento ? 0 : 450, fill: "backwards" });
  aberto = { original, copia, fechar };
  fechar.focus({ preventScroll: true });
}

// Devolve o cartaz: a cópia volta voando até o lugar dele e, no último
// frame da animação, o original reaparece no quadro e a cópia some.
function fecharCartaz() {
  if (!aberto) return;
  const { original, copia, fechar } = aberto;
  aberto = null;

  const destaque = document.getElementById("destaque");
  destaque.classList.add("saindo");
  fechar.style.visibility = "hidden";

  const deRect = copia.getBoundingClientRect();
  const paraRect = original.getBoundingClientRect();
  const inclinacao = getComputedStyle(original).getPropertyValue("--inclinacao").trim() || "0deg";

  // anima a cópia de volta até o lugar do cartaz no quadro (sem mudar de tamanho)
  const dx = paraRect.left + paraRect.width / 2 - (deRect.left + deRect.width / 2);
  const dy = paraRect.top + paraRect.height / 2 - (deRect.top + deRect.height / 2);
  const anim = copia.animate(
    [
      { transform: "translate(0, 0) rotate(0deg)" },
      { transform: `translate(${dx}px, ${dy}px) rotate(${inclinacao})` },
    ],
    { duration: reduzirMovimento ? 1 : 420, easing: "cubic-bezier(0.5, 0, 0.3, 1)", fill: "forwards" }
  );

  // o cartaz volta a aparecer no quadro no mesmo frame em que a cópia some
  anim.onfinish = () => {
    original.classList.remove("arrancada");
    copia.remove();
    fechar.remove();
    destaque.hidden = true;
    destaque.classList.remove("saindo");
    document.body.classList.remove("com-destaque");
    original.focus({ preventScroll: true });
  };
}

// ---------- menu principal ----------

// Clique em "Adentrar a Taverna": começa a música, abre as portas e
// aproxima a visão até o quadro (as animações estão no style.css).
function abrirTaverna() {
  const taverna = document.getElementById("taverna");
  const body = document.body;

  iniciarMusica();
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

// Ponto de partida: roda quando a página termina de carregar.
window.onload = () => {
  const container = document.getElementById("missoesContainer");

  const hoje = new Date();
  // Semente do dia no formato DDMMAAAA (ex.: 11122026).
  // Mesma data = mesmas missões para todo mundo.
  const seed = parseInt(
    `${String(hoje.getDate()).padStart(2, "0")}${String(
      hoje.getMonth() + 1
    ).padStart(2, "0")}${hoje.getFullYear()}`
  );

  // Sorteio das missões: mesma sequência das versões anteriores
  const rand = mulberry32(seed);
  // Sorteio separado só para enfeites (frases e inclinação do cartaz),
  // para não alterar as missões do dia
  const enfeite = mulberry32(seed ^ 0x5eed);

  // Quantidade de missões no quadro
  for (let i = 0; i < 9; i++) {
    container.appendChild(criarCartaz(gerarMissao(rand), enfeite));
  }

  // Abrir um cartaz com clique, Enter ou espaço
  container.addEventListener("click", (e) => {
    const cartaz = e.target.closest(".missao");
    if (cartaz) abrirCartaz(cartaz);
  });
  container.addEventListener("keydown", (e) => {
    const cartaz = e.target.closest(".missao");
    if (cartaz && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      abrirCartaz(cartaz);
    }
  });

  // Fechar: clique fora do cartaz ou tecla Esc
  const destaque = document.getElementById("destaque");
  destaque.addEventListener("click", (e) => {
    if (!e.target.closest(".missao-destaque")) fecharCartaz();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharCartaz();
  });

  document.getElementById("dataHoje").textContent =
    "Contratos de " +
    hoje.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

  document.getElementById("versao").textContent = `v${VERSAO}`;

  // Botão ♪ (silenciar) e barra de volume da música
  const btnSom = document.getElementById("btnSom");
  btnSom.addEventListener("click", () => {
    const mudo = alternarMudo();
    btnSom.classList.toggle("mudo", mudo);
    btnSom.setAttribute("aria-pressed", String(mudo));
  });

  const volume = document.getElementById("volume");
  const pintarVolume = () => volume.style.setProperty("--nivel", `${volume.value}%`);
  volume.value = Math.round(obterVolume() * 100);
  pintarVolume();
  volume.addEventListener("input", () => {
    definirVolume(volume.value / 100);
    pintarVolume();
  });

  document.getElementById("btnEntrar").addEventListener("click", abrirTaverna);
};
