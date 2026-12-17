// Result 3, "Scanners disagree, and secret alarms mislead."
// Panel A, scanners. A thousand dots are image and CVE pairs. Three circles are the three vulnerability scanners
// (Trivy, Grype, OSV-Scanner). Each scanner lights the dots it reports. 70.5% of the pairs sit in one circle only
// and 11.1% in all three (Results, Tooling). The dots are a schematic (705, 111 and the rest in two circles).
// Panel B, secrets. The 1,100 detections we labeled by hand fall through a sieve. 1,095 are not credentials and pile
// up by kind in six columns (shares from Figure 3c). 5 plausible credentials stay in the sieve, so 99.5% of the
// detections are false positives (Results, False positives in secret detection).

const TXT = {
  en: {
    alt: 'Two drawings. First, a thousand dots, each an image and CVE pair, inside three overlapping circles for the scanners Trivy, Grype and OSV-Scanner. Most dots sit in one circle only, 70.5% of the pairs appear in only one scanner, and 11.1% appear in all three. Second, the 1,100 secret detections we labeled by hand fall through a sieve. TruffleHog flags secrets in 82.4% of images, but only 5 of the 1,100 detections were genuine credentials, a 99.5% false-positive rate. The rest were package hashes, placeholders, lock files, binaries, test fixtures and bare hashes.',
    hA: 'Scanners disagree',
    hB: 'Secret alarms mislead',
    vOne: 'of image and CVE pairs appear in only one of three scanners',
    vAll: 'appear in all three',
    noteA: 'Each dot is a pair of an image and a CVE, a publicly known vulnerability. The dots are a schematic.',
    schem: 'Schematic',
    aHold: 'Pairs the scanners report',
    pctLbl: 'of images get a secret alarm from TruffleHog',
    labeled: '{n} of {t} detections labeled by hand',
    kHash: 'Package hash',
    kPlace: 'Placeholder',
    kLock: 'Dependency lock file',
    kBin: 'Binary or asset',
    kFix: 'Test fixture',
    kBare: 'Bare hash',
    sieve: 'Plausible credentials',
    resGen: 'genuine',
    resOf: 'of {t} detections',
    resFp: 'false positives',
    capB0: 'TruffleHog raises an alarm, and we read 1,100 detections by hand.',
    capB1: 'Almost all of them fall through, mostly package hashes and placeholders.',
    capB2: 'Only 5 were plausible credentials.',
    tipKey: 'A plausible credential',
    replay: 'Replay',
    fonte: 'Paper, Results, Tooling and False positives in secret detection.',
  },
  pt: {
    alt: 'Dois desenhos. Primeiro, mil pontos, cada um um par de imagem e CVE, dentro de três círculos que se sobrepõem, para os scanners Trivy, Grype e OSV-Scanner. A maioria dos pontos está em um círculo só, 70,5% dos pares aparecem em apenas um scanner e 11,1% aparecem nos três. Segundo, as 1.100 detecções de segredo que rotulamos à mão caem por uma peneira. O TruffleHog aponta segredos em 82,4% das imagens, mas só 5 das 1.100 detecções eram credenciais genuínas, uma taxa de 99,5% de falsos positivos. O resto eram hashes de pacote, placeholders, arquivos de lock, binários, arquivos de teste e hashes soltos.',
    hA: 'Os scanners discordam',
    hB: 'Os alarmes de segredo enganam',
    vOne: 'dos pares imagem e CVE aparecem em apenas um de três scanners',
    vAll: 'aparecem nos três',
    noteA: 'Cada ponto é um par de imagem e CVE, uma vulnerabilidade conhecida publicamente. Os pontos são um esquema.',
    schem: 'Esquema',
    aHold: 'Pares que os scanners reportam',
    pctLbl: 'das imagens recebem um alarme de segredo do TruffleHog',
    labeled: '{n} de {t} detecções rotuladas à mão',
    kHash: 'Hash de pacote',
    kPlace: 'Placeholder',
    kLock: 'Arquivo de lock de dependências',
    kBin: 'Binário ou recurso',
    kFix: 'Arquivo de teste',
    kBare: 'Hash solto',
    sieve: 'Credenciais prováveis',
    resGen: 'genuínas',
    resOf: 'de {t} detecções',
    resFp: 'de falsos positivos',
    capB0: 'O TruffleHog dispara um alarme, e lemos 1.100 detecções à mão.',
    capB1: 'Quase todas caem pela peneira, na maioria hashes de pacote e placeholders.',
    capB2: 'Só 5 eram credenciais prováveis.',
    tipKey: 'Uma credencial provável',
    replay: 'Repetir',
    fonte: 'Artigo, Resultados, ferramentas e falsos positivos na detecção de segredos.',
  },
  es: {
    alt: 'Dos dibujos. Primero, mil puntos, cada uno un par de imagen y CVE, dentro de tres círculos que se superponen, para los escáneres Trivy, Grype y OSV-Scanner. La mayoría de los puntos está en un solo círculo, el 70,5% de los pares aparece en un solo escáner y el 11,1% aparece en los tres. Segundo, las 1.100 detecciones de secretos que etiquetamos a mano caen por un tamiz. TruffleHog marca secretos en el 82,4% de las imágenes, pero solo 5 de las 1.100 detecciones eran credenciales genuinas, una tasa de falsos positivos del 99,5%. El resto eran hashes de paquetes, placeholders, archivos de lock, binarios, archivos de prueba y hashes sueltos.',
    hA: 'Los escáneres discrepan',
    hB: 'Las alarmas de secretos engañan',
    vOne: 'de los pares imagen y CVE aparece en solo uno de tres escáneres',
    vAll: 'aparecen en los tres',
    noteA: 'Cada punto es un par de imagen y CVE, una vulnerabilidad conocida públicamente. Los puntos son un esquema.',
    schem: 'Esquema',
    aHold: 'Pares que reportan los escáneres',
    pctLbl: 'de las imágenes reciben una alarma de secretos de TruffleHog',
    labeled: '{n} de {t} detecciones etiquetadas a mano',
    kHash: 'Hash de paquete',
    kPlace: 'Placeholder',
    kLock: 'Archivo de lock de dependencias',
    kBin: 'Binario o recurso',
    kFix: 'Archivo de prueba',
    kBare: 'Hash suelto',
    sieve: 'Credenciales plausibles',
    resGen: 'genuinas',
    resOf: 'de {t} detecciones',
    resFp: 'de falsos positivos',
    capB0: 'TruffleHog dispara una alarma, y leímos 1.100 detecciones a mano.',
    capB1: 'Casi todas caen por el tamiz, en su mayoría hashes de paquetes y placeholders.',
    capB2: 'Solo 5 eran credenciales plausibles.',
    tipKey: 'Una credencial plausible',
    replay: 'Repetir',
    fonte: 'Artículo, Resultados, herramientas y falsos positivos en la detección de secretos.',
  },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sai = (t) => 1 - Math.pow(1 - t, 3);
const entra = (t) => t * t;
const suave = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const volta = (t) => { const c = 1.6, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };

function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- panel A: the circles ----------
const CIRC = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]];              // centres in units of the radius
const mascaraEm = (x, y) => { let m = 0; for (let k = 0; k < 3; k++) if (Math.hypot(x - CIRC[k][0], y - CIRC[k][1]) <= 1) m |= 1 << k; return m; };
const pop = (m) => (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1);
const T_A_CIRC = [1.0, 2.1, 3.2], D_CIRC = 0.8;
const T_A_RES = 4.6, T_A_FIM = 5.8;

function gerarPontos() {
  const rnd = sorteio(1000);
  const alvo = [[7, 111], [3, 61], [5, 61], [6, 62], [1, 235], [2, 235], [4, 235]];   // 705 in one circle, 184 in two, 111 in all three
  const pts = [];
  let dmin = 0.064;
  for (const [m, n] of alvo) {
    let feitos = 0, falhas = 0;
    while (feitos < n) {
      const x = -1 + rnd() * 3, y = -1 + rnd() * 2.87;
      if (mascaraEm(x, y) !== m) continue;
      let ok = true;
      for (const p of pts) if ((p.x - x) * (p.x - x) + (p.y - y) * (p.y - y) < dmin * dmin) { ok = false; break; }
      if (!ok) { if (++falhas > 4000) { dmin *= 0.95; falhas = 0; } continue; }
      pts.push({ x, y, m, j: rnd() });
      feitos++;
    }
  }
  return pts;
}

// ---------- panel B: the flakes ----------
const KINDS = [
  { id: 'hash', k: 'kHash', cor: '#12545a' },
  { id: 'placeholder', k: 'kPlace', cor: '#5a6aa0' },
  { id: 'lock', k: 'kLock', cor: '#a58a5a' },
  { id: 'binary', k: 'kBin', cor: '#6f9290' },
  { id: 'fixture', k: 'kFix', cor: '#8d7a96' },
  { id: 'barehash', k: 'kBare', cor: '#9aa5a4' },
];
const T_B_REL0 = 1.0, D_B_REL = 3.4;
const T_B_RES = 5.6, T_B_FIM = 7.0;

// small clock for each panel: it starts when the panel comes into view and rests at the end
function criarRelogio(el, site, fim, desenhar) {
  const r = { T: 0, raf: 0, ultimo: 0, visivel: false, comecou: false, congelado: false };
  function quadro(agora) {
    r.raf = 0;
    if (!r.visivel || document.hidden) return;
    const dt = Math.min(0.05, (agora - r.ultimo) / 1000);
    r.ultimo = agora;
    r.T += dt;
    desenhar(r.T);
    if (r.T < fim) r.raf = requestAnimationFrame(quadro);
  }
  r.acordar = () => {
    if (r.raf || r.congelado || !r.visivel || document.hidden || r.T >= fim || site.reduzido) return;
    r.ultimo = performance.now();
    r.raf = requestAnimationFrame(quadro);
  };
  r.recomecar = () => {
    if (site.reduzido) { r.T = fim; desenhar(r.T); return; }
    r.T = 0;
    if (r.raf) { cancelAnimationFrame(r.raf); r.raf = 0; }
    desenhar(0);
    r.acordar();
  };
  r.irPara = (t) => { r.congelado = true; r.comecou = true; if (r.raf) { cancelAnimationFrame(r.raf); r.raf = 0; } r.T = t; desenhar(t); };
  document.addEventListener('visibilitychange', r.acordar);
  new IntersectionObserver((es) => {
    r.visivel = es[0].isIntersecting;
    if (r.visivel && !r.comecou) { r.comecou = true; r.T = site.reduzido ? fim : 0; desenhar(r.T); }
    r.acordar();
  }, { threshold: 0.35 }).observe(el);
  r.T = site.reduzido ? fim : 0;
  return r;
}

export async function iniciar(figura, site) {
  await site.css('cap-r3');
  const FT = site.fatos.tools, FS = site.fatos.secrets;
  const estilo = getComputedStyle(document.documentElement);
  const COR = {
    tinta: estilo.getPropertyValue('--nanquim').trim() || '#12545a',
    sepia: estilo.getPropertyValue('--sepia').trim() || '#3e6b6b',
    clara: estilo.getPropertyValue('--sepia-clara').trim() || '#6f9290',
    vermelho: estilo.getPropertyValue('--vermelho').trim() || '#b0262b',
    ouro: estilo.getPropertyValue('--ouro').trim() || '#c9952f',
    papel: estilo.getPropertyValue('--papel').trim() || '#f6f5ee',
    ind: '#5a6aa0',
  };
  const CORES = [COR.tinta, COR.ouro, COR.ind];                       // Trivy, Grype, OSV-Scanner
  const NOMES = ['Trivy', 'Grype', 'OSV-Scanner'];
  const NK = 1100, NG = FS.genuine, NM = NK - NG;                       // 1,100 labeled, 5 genuine, 1,095 not
  const bell = `<svg class="r3-bell" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.4 7.4 2.4 8.4H3.6C3.6 16.4 6 15 6 9z" fill="${COR.tinta}"/><path d="M10 20.4a2.2 2.2 0 0 0 4 0" fill="none" stroke="${COR.tinta}" stroke-width="1.8" stroke-linecap="round"/></svg>`;

  figura.innerHTML = `
  <div class="r3">
    <section class="r3-a" aria-label="">
      <header class="r3-cab"><h4 data-k="hA"></h4><button type="button" class="r3-replay" data-r="a">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button></header>
      <div class="r3-a-corpo">
        <div class="r3-venn">
          <canvas class="r3-tela-a" aria-hidden="true"></canvas>
          ${NOMES.map((n, k) => `<span class="r3-nome r3-nome-${k}"><i style="background:${CORES[k]}"></i>${n}</span>`).join('')}
        </div>
        <div class="r3-info">
          <button type="button" class="r3-num r3-um" data-f="um"><b data-v="um"></b><span data-k="vOne"></span></button>
          <button type="button" class="r3-num r3-tres" data-f="tres"><b data-v="tres"></b><span data-k="vAll"></span></button>
          <p class="r3-nota"><span class="r3-selo" data-k="schem"></span><span data-k="noteA"></span></p>
        </div>
      </div>
    </section>
    <section class="r3-b" aria-label="">
      <header class="r3-cab"><h4 data-k="hB"></h4><button type="button" class="r3-replay" data-r="b">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button></header>
      <div class="r3-alarme">
        <span class="r3-sino">${bell}</span>
        <b class="r3-82" data-v="p82"></b>
        <span class="r3-82t" data-k="pctLbl"></span>
        <span class="r3-barra" aria-hidden="true"><i></i></span>
      </div>
      <p class="r3-lido" data-v="lido"></p>
      <div class="r3-campo">
        <canvas class="r3-tela-b" aria-hidden="true"></canvas>
        <span class="r3-peneira" data-k="sieve"></span>
        <div class="r3-dica" role="status"></div>
      </div>
      <ul class="r3-colunas">
        ${KINDS.map((k, i) => `<li data-i="${i}" style="--c:${k.cor}"><b data-v="c${i}"></b><span data-k="${k.k}"></span></li>`).join('')}
      </ul>
      <p class="r3-cap" aria-hidden="true"><span data-k="capB0"></span></p>
      <div class="r3-res">
        <p><b data-v="gen"></b><span><i data-k="resGen"></i> <em data-k="resOf"></em></span></p>
        <p><b data-v="fp"></b><span data-k="resFp"></span></p>
      </div>
    </section>
  </div>
  <figcaption data-k="fonte"></figcaption>`;

  const raiz = figura.querySelector('.r3');
  const secA = figura.querySelector('.r3-a'), secB = figura.querySelector('.r3-b');
  const vennBox = figura.querySelector('.r3-venn');
  const telaA = figura.querySelector('.r3-tela-a'), ctxA = telaA.getContext('2d');
  const telaB = figura.querySelector('.r3-tela-b'), ctxB = telaB.getContext('2d');
  const campoB = figura.querySelector('.r3-campo');
  const dica = figura.querySelector('.r3-dica');
  const peneira = figura.querySelector('.r3-peneira');
  const vUm = figura.querySelector('[data-v="um"]'), vTres = figura.querySelector('[data-v="tres"]');
  const v82 = figura.querySelector('[data-v="p82"]'), vLido = figura.querySelector('[data-v="lido"]');
  const vGen = figura.querySelector('[data-v="gen"]'), vFp = figura.querySelector('[data-v="fp"]');
  const barra82 = figura.querySelector('.r3-barra i');
  const sino = figura.querySelector('.r3-bell');
  const capB = figura.querySelector('.r3-cap > span');
  const btns = [...figura.querySelectorAll('.r3-num')];
  const colLi = [...figura.querySelectorAll('.r3-colunas li')];
  let lingua = site.lingua;
  let foco = null;                                                    // 'um' or 'tres' while the reader points at a figure

  // ---------- text ----------
  function rotular() {
    const t = TXT[lingua], f = site.fmt;
    const v = { n: f(NK), t: f(NK) };
    for (const e of figura.querySelectorAll('[data-k]')) {
      const k = e.dataset.k;
      if (k === 'capB0') continue;
      if (k === 'labeled') continue;
      e.innerHTML = (t[k] || '').replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
    }
    figura.setAttribute('aria-label', t.alt); figura.setAttribute('role', 'group');
    secA.setAttribute('aria-label', t.hA); secB.setAttribute('aria-label', t.hB);
    for (const b of figura.querySelectorAll('.r3-replay')) b.setAttribute('aria-label', t.replay);
    capBFase = -1;
  }
  let capBFase = -1;

  // =========================================================== panel A
  const pontos = gerarPontos();
  let WA = 0, HA = 0, dprA = 1, rA = 0, oxA = 0, oyA = 0, spritesA = null;
  function fazerSpritesA() {
    const rad = Math.max(1.7, rA * 0.027);
    const lado = Math.ceil((rad * 2 + 3) * dprA);
    const mk = (cores) => {
      const c = document.createElement('canvas'); c.width = c.height = lado;
      const g = c.getContext('2d');
      g.translate(lado / 2, lado / 2);
      const n = cores.length;
      for (let i = 0; i < n; i++) {
        g.beginPath(); g.moveTo(0, 0);
        g.arc(0, 0, rad * dprA, -Math.PI / 2 + (i / n) * Math.PI * 2, -Math.PI / 2 + ((i + 1) / n) * Math.PI * 2);
        g.closePath(); g.fillStyle = cores[i]; g.fill();
      }
      g.beginPath(); g.arc(0, 0, rad * dprA, 0, Math.PI * 2); g.strokeStyle = 'rgba(246,245,238,0.9)'; g.lineWidth = Math.max(0.6, dprA * 0.7); g.stroke();
      return c;
    };
    spritesA = { lado: lado / dprA, rad, 0: mk(['#b7c1c0']) };
    for (let m = 1; m < 8; m++) spritesA[m] = mk(CORES.filter((_, k) => m & (1 << k)));
  }
  function medirA() {
    const w = Math.round(vennBox.getBoundingClientRect().width);
    if (w < 120) return;
    WA = w; dprA = Math.min(2, window.devicePixelRatio || 1);
    rA = Math.min(108, (WA / 2 - 72) / 1.5);
    HA = Math.round(rA * 2.87 + 18);
    telaA.width = Math.round(WA * dprA); telaA.height = Math.round(HA * dprA);
    telaA.style.height = HA + 'px';
    oxA = WA / 2 - 0.5 * rA; oyA = HA / 2 - 0.433 * rA + 0;       // pixel of the unit origin
    vennBox.style.height = HA + 'px';
    const px = (u) => oxA + u * rA, py = (u) => oyA + u * rA;
    const n0 = vennBox.querySelector('.r3-nome-0'), n1 = vennBox.querySelector('.r3-nome-1'), n2 = vennBox.querySelector('.r3-nome-2');
    n0.style.left = (px(-1) - 10) + 'px'; n0.style.top = py(0) + 'px'; n0.style.transform = 'translate(-100%, -50%)';
    n1.style.left = (px(2) + 10) + 'px'; n1.style.top = py(0) + 'px'; n1.style.transform = 'translate(0, -50%)';
    n2.style.left = (px(1.5) + 8) + 'px'; n2.style.top = py(1.32) + 'px'; n2.style.transform = 'translate(0, -50%)';
    fazerSpritesA();
    desenharA(relA.T);
  }
  function desenharA(T) {
    if (!WA || !spritesA) return;
    const reduz = site.reduzido, Tn = reduz ? T_A_FIM : T;
    ctxA.setTransform(1, 0, 0, 1, 0, 0);
    ctxA.clearRect(0, 0, telaA.width, telaA.height);
    ctxA.setTransform(dprA, 0, 0, dprA, 0, 0);
    // circles: a faint tint, then the outline drawn around once
    for (let k = 0; k < 3; k++) {
      const p = clamp((Tn - T_A_CIRC[k]) / D_CIRC);
      const cx = oxA + CIRC[k][0] * rA, cy = oyA + CIRC[k][1] * rA;
      if (p > 0) {
        ctxA.globalAlpha = 0.07 * sai(p);
        ctxA.fillStyle = CORES[k]; ctxA.beginPath(); ctxA.arc(cx, cy, rA, 0, Math.PI * 2); ctxA.fill();
        ctxA.globalAlpha = 1;
        ctxA.strokeStyle = CORES[k]; ctxA.lineWidth = 2.2; ctxA.lineCap = 'round';
        ctxA.beginPath(); ctxA.arc(cx, cy, rA, -Math.PI / 2, -Math.PI / 2 + sai(p) * Math.PI * 2); ctxA.stroke();
      }
    }
    // dots
    const { lado, rad } = spritesA;
    const gris = reduz ? 1 : 0;
    for (const d of pontos) {
      const a = reduz ? 1 : sai(clamp((Tn - 0.05 - (Math.hypot(d.x - 0.5, d.y - 0.43) / 2) * 0.6 - d.j * 0.25) / 0.35));
      if (a <= 0) continue;
      let m = 0, pop0 = 0;
      for (let k = 0; k < 3; k++) {
        if (!(d.m & (1 << k))) continue;
        const dist = Math.hypot(d.x - CIRC[k][0], d.y - CIRC[k][1]);
        const tk = T_A_CIRC[k] + 0.25 + dist * 0.55 + d.j * 0.12;
        if (Tn >= tk) { m |= 1 << k; pop0 = Math.max(pop0, clamp((Tn - tk) / 0.3)); }
      }
      const x = oxA + d.x * rA, y = oyA + d.y * rA;
      let alfa = a;
      if (foco === 'um') alfa *= pop(d.m) === 1 ? 1 : 0.16;
      else if (foco === 'tres') alfa *= d.m === 7 ? 1 : 0.16;
      let esc = 0.5 + 0.5 * a;
      if (m && pop0 < 1) esc *= 1 + 0.45 * Math.sin(Math.PI * pop0);
      const s = lado * esc;
      ctxA.globalAlpha = alfa;
      ctxA.drawImage(spritesA[m], x - s / 2, y - s / 2, s, s);
    }
    ctxA.globalAlpha = 1;
    // numbers
    const q = reduz ? 1 : sai(clamp((Tn - T_A_RES) / 0.9));
    vUm.textContent = q > 0 ? site.fmt(FT.onlyOnePct * q, 1) + '%' : '\u00a0';
    vTres.textContent = q > 0 ? site.fmt(FT.allThreePct * q, 1) + '%' : '\u00a0';
    secA.classList.toggle('r3-a-res', Tn >= T_A_RES - 0.1);
    for (let k = 0; k < 3; k++) vennBox.querySelector('.r3-nome-' + k).classList.toggle('on', Tn >= T_A_CIRC[k] - 0.1);
  }
  const relA = criarRelogio(secA, site, T_A_FIM, (T) => desenharA(T));
  new ResizeObserver(medirA).observe(vennBox);
  btns.forEach(b => {
    const on = () => { foco = b.dataset.f; b.classList.add('quente'); if (!relA.raf) desenharA(relA.T); };
    const off = () => { foco = null; b.classList.remove('quente'); if (!relA.raf) desenharA(relA.T); };
    b.addEventListener('pointerenter', on); b.addEventListener('pointerleave', off);
    b.addEventListener('focus', on); b.addEventListener('blur', off);
  });

  // =========================================================== panel B
  const rndB = sorteio(1100);
  // each of the 1,095 flakes gets a kind, in the shares of Figure 3c, and a moment of release
  const totKinds = FS.kinds.reduce((s, k) => s + k.pct, 0);
  const cont = FS.kinds.map(k => Math.round(k.pct / totKinds * NM));
  cont[0] += NM - cont.reduce((s, c) => s + c, 0);
  const flocos = [];
  cont.forEach((n, ci) => { for (let i = 0; i < n; i++) flocos.push({ c: ci }); });
  for (let i = flocos.length - 1; i > 0; i--) { const j = Math.floor(rndB() * (i + 1)); [flocos[i], flocos[j]] = [flocos[j], flocos[i]]; }
  flocos.forEach((f) => { f.tr = T_B_REL0 + rndB() * D_B_REL; f.dx = rndB() - 0.5; f.j = rndB(); });
  flocos.sort((a, b) => a.tr - b.tr);
  const pilha = cont.map(() => 0);
  flocos.forEach((f) => { f.slot = pilha[f.c]++; });
  const chaves = Array.from({ length: NG }, (_, i) => ({ tr: T_B_REL0 + 0.5 + (i + rndB() * 0.6) * (D_B_REL / NG) * 0.92, dx: (i - (NG - 1) / 2) / (NG - 1) }));

  let WB = 0, HB = 0, dprB = 1, SB = 4, perRow = 10, colW = 0, mx = 0, yS = 0, yBase = 0, xS = 0, sw = 0;
  const flakeGeom = (f) => {                                          // where a flake lands
    const col = f.c, linha = Math.floor(f.slot / perRow), k = f.slot % perRow;
    return [mx + col * colW + (colW - perRow * SB) / 2 + (k + 0.5) * SB, yBase - (linha + 0.5) * SB];
  };
  function medirB() {
    const w = Math.round(campoB.getBoundingClientRect().width);
    if (w < 120) return;
    WB = w; dprB = Math.min(2, window.devicePixelRatio || 1);
    HB = Math.round(clamp(WB * 0.56, 300, 470));
    telaB.width = Math.round(WB * dprB); telaB.height = Math.round(HB * dprB);
    telaB.style.height = HB + 'px';
    mx = WB * 0.04; colW = (WB - 2 * mx) / KINDS.length; xS = WB / 2; sw = clamp(WB * 0.17, 56, 140);
    yS = Math.round(HB * 0.3); yBase = HB - 4;
    const livre = yBase - (yS + 44);
    for (SB = 7; SB > 2; SB -= 0.5) {
      perRow = Math.max(1, Math.floor((colW - 8) / SB));
      if (Math.ceil(Math.max(...cont) / perRow) * SB <= livre) break;
    }
    perRow = Math.max(1, Math.floor((colW - 8) / SB));
    peneira.style.left = (xS + sw + 10) + 'px'; peneira.style.top = (yS - 4) + 'px';
    figura.querySelector('.r3-colunas').style.padding = `0 ${mx}px`;
    desenharB(relB.T);
  }
  function chavePath(g, x, y, s, rot) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.beginPath(); g.arc(-s * 0.55, 0, s * 0.42, 0, Math.PI * 2);
    g.moveTo(-s * 0.13, 0); g.lineTo(s * 0.95, 0);
    g.moveTo(s * 0.55, 0); g.lineTo(s * 0.55, s * 0.36);
    g.moveTo(s * 0.8, 0); g.lineTo(s * 0.8, s * 0.28);
    g.stroke(); g.restore();
  }
  function desenharB(T) {
    if (!WB) return;
    const reduz = site.reduzido, Tn = reduz ? T_B_FIM : T;
    ctxB.setTransform(1, 0, 0, 1, 0, 0);
    ctxB.clearRect(0, 0, telaB.width, telaB.height);
    ctxB.setTransform(dprB, 0, 0, dprB, 0, 0);

    // the baseline and column dividers
    ctxB.strokeStyle = 'rgba(18,84,90,0.5)'; ctxB.lineWidth = 1;
    ctxB.beginPath(); ctxB.moveTo(mx, yBase + 0.5); ctxB.lineTo(WB - mx, yBase + 0.5); ctxB.stroke();
    ctxB.strokeStyle = 'rgba(18,84,90,0.12)'; ctxB.beginPath();
    for (let c = 0; c <= KINDS.length; c++) { const x = mx + c * colW; ctxB.moveTo(x, yS + 60); ctxB.lineTo(x, yBase); }
    ctxB.stroke();

    // the alarm bell
    const soando = Tn > 0.4 && Tn < T_B_REL0 + D_B_REL + 0.6;
    const ang = soando ? Math.sin(Tn * 16) * 0.2 * (reduz ? 0 : 1) : 0;
    ctxB.save(); ctxB.translate(xS, 22); ctxB.rotate(ang);
    ctxB.fillStyle = COR.tinta; ctxB.beginPath();
    ctxB.moveTo(-11, 9); ctxB.bezierCurveTo(-11, -14, 11, -14, 11, 9); ctxB.lineTo(14, 13); ctxB.lineTo(-14, 13); ctxB.closePath(); ctxB.fill();
    ctxB.beginPath(); ctxB.arc(0, 15, 3.2, 0, Math.PI); ctxB.fill();
    ctxB.restore();
    if (soando && !reduz) {
      for (let k = 0; k < 2; k++) {
        const p = ((Tn * 1.4 + k * 0.5) % 1);
        ctxB.strokeStyle = COR.tinta; ctxB.globalAlpha = (1 - p) * 0.6; ctxB.lineWidth = 1.4;
        ctxB.beginPath(); ctxB.arc(xS, 22, 20 + p * 22, -Math.PI * 0.85, -Math.PI * 0.15); ctxB.stroke();
        ctxB.beginPath(); ctxB.arc(xS, 22, 20 + p * 22, Math.PI * 0.15, Math.PI * 0.85); ctxB.stroke();
      }
      ctxB.globalAlpha = 1;
    }

    // flakes
    let lidos = 0;
    const yTopo = 42;
    for (const f of flocos) {
      const u = Tn - f.tr;
      if (u < 0) continue;
      lidos++;
      const kd = KINDS[f.c];
      const [xf, yf] = flakeGeom(f);
      const xr = xS + f.dx * sw * 1.3;
      const d1 = 0.5, d2 = 0.55 + f.j * 0.25;
      let x, y;
      if (u < d1) { x = xr; y = lerp(yTopo, yS, entra(u / d1)); }
      else if (u < d1 + d2) { const q = (u - d1) / d2; x = lerp(xr, xf, sai(q)); y = lerp(yS, yf, entra(q)); }
      else { x = xf; y = yf; }
      ctxB.fillStyle = kd.cor;
      ctxB.fillRect(x - SB / 2 + 0.4, y - SB / 2 + 0.4, SB - 0.8, SB - 0.8);
    }
    // the sieve: a shallow bowl with its mesh, drawn over the falling flakes
    ctxB.strokeStyle = COR.tinta; ctxB.lineWidth = 2.4; ctxB.lineCap = 'round';
    ctxB.beginPath(); ctxB.moveTo(xS - sw, yS - 6); ctxB.quadraticCurveTo(xS, yS + 12, xS + sw, yS - 6); ctxB.stroke();
    ctxB.lineWidth = 1; ctxB.strokeStyle = 'rgba(18,84,90,0.55)';
    ctxB.beginPath();
    for (let x = xS - sw + 5; x <= xS + sw - 5; x += 6) { const q = (x - xS) / sw; const y = yS - 6 + 18 * (1 - q * q) * 0.5 + 1; ctxB.moveTo(x, y); ctxB.lineTo(x, y + 5); }
    ctxB.stroke();
    // the plausible credentials stay in the sieve
    ctxB.strokeStyle = COR.vermelho; ctxB.lineWidth = Math.max(1.6, SB * 0.32);
    let genuinas = 0;
    for (let i = 0; i < chaves.length; i++) {
      const c = chaves[i], u = Tn - c.tr;
      if (u < 0) continue;
      const q = clamp(u / 0.7);
      const xk = xS + c.dx * sw * 1.2, qq = (xk - xS) / sw;
      const yk = yS - 6 + 9 * (1 - qq * qq) - 8;                       // resting on the bowl
      const y = lerp(yTopo, yk, entra(q)) + (q >= 1 ? Math.sin(clamp((u - 0.7) / 0.35) * Math.PI) * -4 : 0);
      if (q >= 1) genuinas++;
      const s = 13;
      chavePath(ctxB, xk, y, s, -0.35 + c.dx * 0.5);
      if (q >= 1 && Tn - c.tr < 1.6) {
        const p = (u - 0.7) / 0.9;
        ctxB.save(); ctxB.globalAlpha = clamp(1 - p) * 0.7; ctxB.lineWidth = 1.4;
        ctxB.beginPath(); ctxB.arc(xk, y, 10 + p * 18, 0, Math.PI * 2); ctxB.stroke(); ctxB.restore();
      }
    }
    // counters and captions
    const f = site.fmt;
    const lidosTot = reduz ? NK : Math.min(NK, lidos + genuinas);
    vLido.textContent = (TXT[lingua].labeled || '').replace('{n}', f(lidosTot)).replace('{t}', f(NK));
    const p82 = reduz ? 1 : sai(clamp((Tn - 0.1) / 1.2));
    v82.textContent = p82 > 0 ? f(FS.flaggedPct * p82, 1) + '%' : '\u00a0';
    barra82.style.width = (FS.flaggedPct * p82) + '%';
    const q = reduz ? 1 : sai(clamp((Tn - T_B_RES) / 0.9));
    vGen.textContent = q > 0 ? f(Math.round(q * NG)) : '\u00a0';
    vFp.textContent = q > 0 ? f(FS.falsePositivePct * q, 1) + '%' : '\u00a0';
    secB.classList.toggle('r3-b-res', Tn >= T_B_RES - 0.1);
    secB.classList.toggle('r3-b-col', Tn >= T_B_REL0 + 0.6);
    // the columns' shares
    FS.kinds.forEach((k, i) => { const e = figura.querySelector(`[data-v="c${i}"]`); e.textContent = f(k.pct) + '%'; });
    const fase = Tn >= T_B_RES - 0.1 ? 2 : Tn >= T_B_REL0 + 1.6 ? 1 : 0;
    if (fase !== capBFase) { capBFase = fase; capB.textContent = TXT[lingua]['capB' + fase]; if (!reduz) { capB.classList.remove('entra'); void capB.offsetWidth; capB.classList.add('entra'); } }
  }
  const relB = criarRelogio(secB, site, T_B_FIM, (T) => desenharB(T));
  new ResizeObserver(medirB).observe(campoB);

  // hover on a column or on a key
  telaB.addEventListener('pointermove', (e) => {
    const b = telaB.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width * WB, y = (e.clientY - b.top) / b.height * HB;
    let txt = null, hot = -1;
    if (relB.T >= T_B_RES - 1.2 || site.reduzido) {
      if (Math.abs(x - xS) < sw * 1.2 + 14 && Math.abs(y - yS) < 26) txt = TXT[lingua].tipKey;
      else if (y > yS + 50 && x > mx && x < WB - mx) { hot = Math.floor((x - mx) / colW); if (hot >= 0 && hot < KINDS.length) txt = `${TXT[lingua][KINDS[hot].k]}, ${site.fmt(FS.kinds[hot].pct)}%`; else hot = -1; }
    }
    colLi.forEach((li, i) => li.classList.toggle('quente', i === hot));
    if (!txt) { dica.classList.remove('on'); telaB.style.cursor = ''; return; }
    dica.textContent = txt;
    dica.style.left = clamp(e.clientX - b.left, 70, b.width - 70) + 'px'; dica.style.top = (e.clientY - b.top - 12) + 'px';
    dica.classList.add('on'); telaB.style.cursor = 'help';
  });
  telaB.addEventListener('pointerleave', () => { dica.classList.remove('on'); colLi.forEach(li => li.classList.remove('quente')); });

  figura.querySelector('.r3-replay[data-r="a"]').addEventListener('click', () => relA.recomecar());
  figura.querySelector('.r3-replay[data-r="b"]').addEventListener('click', () => { capBFase = -1; relB.recomecar(); });
  site.aoTrocarLingua((l) => { lingua = l; rotular(); desenharA(relA.T); capBFase = -1; desenharB(relB.T); });
  figura.irPara = (a, b) => { relA.irPara(a); relB.irPara(b ?? a); };   // for checking single frames

  rotular();
  medirA();
  medirB();
}
