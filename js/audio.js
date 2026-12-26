// Música da taverna e efeitos sonoros

// Músicas da pasta /music. Para adicionar outra, coloque o .mp3 lá e inclua o nome aqui.
const MUSICAS = [
  "music/kaazoom-embers-on-the-flagstone-full-version-medieval-tavern-rpg-music-616112.mp3",
  "music/turning_pages-pure-tavern-not-lo-fi-483972.mp3",
  "music/Bad Romance (Bardcore Medieval Style Cover).mp3",
  "music/Creep (Bardcore Medieval Style with Vocals).mp3",
  "music/Metallica - Nothing Else Matters - Medieval Style - Bardcore.mp3",
  "music/My Chemical Romance - I'm Not Okay (I Promise) [Medieval Style Cover Bardcore].mp3",
  "music/Pumped Up Kicks (Bardcore Medieval Style with Vocals - Original by Cornelius Link).mp3",
  "music/System of a Down - Toxicity - Medieval Style - Bardcore.mp3",
];

// Volume da música (0 a 1), lembrado entre visitas
const CHAVE_VOLUME = "quadroMissoes.volumeMusica";
let volumeMusica = 0.35;
try {
  const salvo = parseFloat(localStorage.getItem(CHAVE_VOLUME));
  if (salvo >= 0 && salvo <= 1) volumeMusica = salvo;
} catch (e) {}

// Volume dos efeitos (papel rasgando) em relação ao da música: 0.63 = 63% dele.
// Assim os efeitos sobem e descem junto com a barra de volume.
const PROPORCAO_EFEITOS = 0.63;

let musica = null;
let idEntrada = null;
let ultimaFaixa = -1;
let mudo = false;

function sortearFaixa() {
  if (MUSICAS.length === 1) return 0;
  let i;
  do {
    i = Math.floor(Math.random() * MUSICAS.length);
  } while (i === ultimaFaixa);
  ultimaFaixa = i;
  return i;
}

// Toca uma faixa. Se pontoAleatorio, começa em um ponto qualquer da música
function tocarFaixa(pontoAleatorio) {
  musica.src = MUSICAS[sortearFaixa()];
  musica.volume = 0;

  if (pontoAleatorio) {
    musica.addEventListener(
      "loadedmetadata",
      () => {
        if (isFinite(musica.duration)) {
          // evita os últimos 20% para não cair logo no final
          musica.currentTime = Math.random() * musica.duration * 0.8;
        }
      },
      { once: true }
    );
  }

  const tentativa = musica.play();
  if (tentativa) tentativa.catch(() => {}); // navegador pode bloquear; sem erro na tela
  aumentarVolume();
}

// Entrada suave do som
function aumentarVolume() {
  clearInterval(idEntrada);
  let n = 0;
  idEntrada = setInterval(() => {
    n++;
    musica.volume = Math.min(volumeMusica, (volumeMusica / 30) * n);
    if (n >= 30) clearInterval(idEntrada);
  }, 60);
}

export function obterVolume() {
  return volumeMusica;
}

export function definirVolume(v) {
  volumeMusica = Math.min(1, Math.max(0, v));
  clearInterval(idEntrada); // se mexer no volume durante a entrada suave, vale o novo
  if (musica) musica.volume = volumeMusica;
  try {
    localStorage.setItem(CHAVE_VOLUME, String(volumeMusica));
  } catch (e) {}
}

// Chamar dentro do clique em "Adentrar a Taverna"
export function iniciarMusica() {
  if (!musica) {
    musica = new Audio();
    musica.preload = "auto";
    // quando uma música acaba, entra outra do começo
    musica.addEventListener("ended", () => tocarFaixa(false));
  }
  tocarFaixa(true);
}

export function alternarMudo() {
  mudo = !mudo;
  if (musica) musica.muted = mudo;
  return mudo;
}

export function estaMudo() {
  return mudo;
}

// ---------- som de papel sendo arrancado (gerado na hora) ----------

let ctx = null;

export function somArrancar() {
  const volumeEfeitos = volumeMusica * PROPORCAO_EFEITOS;
  if (mudo || volumeEfeitos === 0) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();

    const dur = 0.45;
    const taxa = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, Math.floor(taxa * dur), taxa);
    const dados = buffer.getChannelData(0);

    // ruído "crepitante": estalos irregulares, mais fortes no começo
    for (let i = 0; i < dados.length; i++) {
      const t = i / dados.length;
      const estalo = Math.random() < 0.08 ? 1 : 0.25;
      dados[i] = (Math.random() * 2 - 1) * estalo * Math.pow(1 - t, 1.6);
    }

    const fonte = ctx.createBufferSource();
    fonte.buffer = buffer;

    const filtro = ctx.createBiquadFilter();
    filtro.type = "bandpass";
    filtro.Q.value = 0.8;
    filtro.frequency.setValueAtTime(1800, ctx.currentTime);
    filtro.frequency.exponentialRampToValueAtTime(4200, ctx.currentTime + dur);

    const ganho = ctx.createGain();
    ganho.gain.value = volumeEfeitos;

    // "pop" do prego saindo
    const prego = ctx.createOscillator();
    const ganhoPrego = ctx.createGain();
    prego.type = "triangle";
    prego.frequency.setValueAtTime(900, ctx.currentTime);
    prego.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.06);
    ganhoPrego.gain.setValueAtTime(volumeEfeitos * 0.3, ctx.currentTime);
    ganhoPrego.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    fonte.connect(filtro).connect(ganho).connect(ctx.destination);
    prego.connect(ganhoPrego).connect(ctx.destination);

    fonte.start();
    prego.start();
    prego.stop(ctx.currentTime + 0.1);
  } catch (e) {
    // sem áudio disponível: segue sem som
  }
}
