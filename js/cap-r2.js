// Result 2, "A third of repositories have no latest image."
// 4,800 squares, one for each repository drawn at random. Each one is opened to see what its latest tag holds,
// then the squares slide into blocks by outcome. The counts are the paper's (Methodology, Reachability): 2,879
// scanned, 1,673 with no latest tag, and 248 that could not be scanned (113 cannot be pulled, 42 denied,
// 36 for another architecture only, 57 did not finish). The order of the squares inside a block is arbitrary.

const TXT = {
  en: {
    alt: 'A grid of 4,800 squares, one for each repository drawn at random from 12.7 million. Every square is opened to see what the latest tag holds, then the squares sort into blocks. 2,879 repositories, 60.0%, were scanned. 1,673, 34.9%, have no latest tag and are mostly dormant, with a median last push in 2023. The other 248 could not be scanned. 113 cannot be pulled, 42 were denied, 36 exist only for another architecture and 57 did not finish.',
    head: '{nD} repositories drawn at random from {mF} million',
    lbA: 'scanned',
    lbB: 'no latest tag',
    legA: 'Scanned, {nA} repositories',
    legB: 'No latest tag, {nB} repositories. Mostly dormant, with a median last push in 2023.',
    legC: 'Could not be scanned, {nC} repositories. {n1} cannot be pulled, {n2} were denied (private or deleted), {n3} exist only for another architecture and {n4} did not finish.',
    tA: 'Scanned',
    tB: 'No latest tag',
    t1: 'Cannot be pulled',
    t2: 'Denied, private or deleted',
    t3: 'Another architecture only',
    t4: 'Did not finish scanning',
    cap0: 'We drew {nD} repositories at random.',
    cap1: 'We tried to pull and scan the latest image of each one.',
    cap2: 'Then we sorted them by what we found.',
    cap3: 'A third have no latest image, and those are mostly dormant.',
    note: 'Each square is one repository. Their places inside a block are arbitrary.',
    replay: 'Replay',
    fonte: 'Paper, Results, Reachability.',
  },
  pt: {
    alt: 'Uma grade de 4.800 quadrados, um para cada repositório sorteado entre 12,7 milhões. Cada quadrado é aberto para ver o que a tag latest guarda, e depois os quadrados se separam em blocos. 2.879 repositórios, 60,0%, foram escaneados. 1.673, 34,9%, não têm a tag latest e na maioria estão parados, com a mediana do último push em 2023. Os outros 248 não puderam ser escaneados. 113 não podem ser baixados, 42 foram negados, 36 existem só para outra arquitetura e 57 não terminaram.',
    head: '{nD} repositórios sorteados entre {mF} milhões',
    lbA: 'escaneados',
    lbB: 'sem a tag latest',
    legA: 'Escaneados, {nA} repositórios',
    legB: 'Sem a tag latest, {nB} repositórios. Na maioria parados, com a mediana do último push em 2023.',
    legC: 'Não puderam ser escaneados, {nC} repositórios. {n1} não podem ser baixados, {n2} foram negados (privados ou apagados), {n3} existem só para outra arquitetura e {n4} não terminaram.',
    tA: 'Escaneado',
    tB: 'Sem a tag latest',
    t1: 'Não pode ser baixado',
    t2: 'Negado, privado ou apagado',
    t3: 'Só outra arquitetura',
    t4: 'Não terminou o scan',
    cap0: 'Sorteamos {nD} repositórios.',
    cap1: 'Tentamos baixar e escanear a imagem latest de cada um.',
    cap2: 'Depois separamos pelo que encontramos.',
    cap3: 'Um terço não tem imagem latest, e esses na maioria estão parados.',
    note: 'Cada quadrado é um repositório. A posição dentro de um bloco é arbitrária.',
    replay: 'Repetir',
    fonte: 'Artigo, Resultados, Alcance.',
  },
  es: {
    alt: 'Una cuadrícula de 4.800 cuadrados, uno por cada repositorio elegido al azar entre 12,7 millones. Cada cuadrado se abre para ver qué guarda la etiqueta latest, y luego los cuadrados se separan en bloques. 2.879 repositorios, 60,0%, se escanearon. 1.673, 34,9%, no tienen la etiqueta latest y en su mayoría están inactivos, con una mediana del último push en 2023. Los otros 248 no pudieron escanearse. 113 no pueden descargarse, 42 fueron denegados, 36 existen solo para otra arquitectura y 57 no terminaron.',
    head: '{nD} repositorios elegidos al azar entre {mF} millones',
    lbA: 'escaneados',
    lbB: 'sin etiqueta latest',
    legA: 'Escaneados, {nA} repositorios',
    legB: 'Sin etiqueta latest, {nB} repositorios. En su mayoría inactivos, con una mediana del último push en 2023.',
    legC: 'No pudieron escanearse, {nC} repositorios. {n1} no pueden descargarse, {n2} fueron denegados (privados o eliminados), {n3} existen solo para otra arquitectura y {n4} no terminaron.',
    tA: 'Escaneado',
    tB: 'Sin etiqueta latest',
    t1: 'No puede descargarse',
    t2: 'Denegado, privado o eliminado',
    t3: 'Solo otra arquitectura',
    t4: 'No terminó el escaneo',
    cap0: 'Elegimos {nD} repositorios al azar.',
    cap1: 'Intentamos descargar y escanear la imagen latest de cada uno.',
    cap2: 'Luego los separamos por lo que encontramos.',
    cap3: 'Un tercio no tiene imagen latest, y esos en su mayoría están inactivos.',
    note: 'Cada cuadrado es un repositorio. Su lugar dentro de un bloque es arbitrario.',
    replay: 'Repetir',
    fonte: 'Artículo, Resultados, Alcance.',
  },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sai = (t) => 1 - Math.pow(1 - t, 3);
const suave = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// timeline, in seconds
const T_ABRE0 = 1.5, D_ABRE = 1.9;
const T_MOVE0 = 4.3, D_MOVE = 0.9;
const T_ROT = 6.0;
const T_FIM = 7.8;
const FASES = [0.1, T_ABRE0, T_MOVE0, T_ROT];

export async function iniciar(figura, site) {
  await site.css('cap-r2');
  const F = site.fatos.reach, S = site.fatos.sample;
  const N = S.drawn;                                                  // 4,800
  const estilo = getComputedStyle(document.documentElement);
  const COR = {
    tinta: estilo.getPropertyValue('--nanquim').trim() || '#12545a',
    sepia: estilo.getPropertyValue('--sepia').trim() || '#3e6b6b',
    clara: estilo.getPropertyValue('--sepia-clara').trim() || '#6f9290',
    vermelho: estilo.getPropertyValue('--vermelho').trim() || '#b0262b',
    ouro: estilo.getPropertyValue('--ouro').trim() || '#c9952f',
    papel: estilo.getPropertyValue('--papel').trim() || '#f6f5ee',
  };
  // outcome groups, in the order they sort. 'k' is the legend entry they belong to
  const G = [
    { id: 'A', n: F.scanned, k: 'A', t: 'tA', fill: COR.tinta, stroke: null },
    { id: 'B', n: F.noLatest, k: 'B', t: 'tB', fill: 'rgba(201,149,47,0.2)', stroke: COR.ouro },
    { id: '1', n: F.unpullable, k: 'C', t: 't1', fill: '#6f9290', stroke: null },
    { id: '2', n: F.denied, k: 'C', t: 't2', fill: '#92aeab', stroke: null },
    { id: '3', n: F.otherArch, k: 'C', t: 't3', fill: '#b3c6c3', stroke: null },
    { id: '4', n: F.didNotFinish, k: 'C', t: 't4', fill: '#4d7b7b', stroke: null },
  ];

  figura.innerHTML = `
  <div class="r2">
    <div class="r2-topo">
      <p class="r2-head" data-k="head"></p>
      <button type="button" class="r2-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    </div>
    <div class="r2-rotulos" aria-hidden="true">
      <div class="r2-rot r2-rot-a"><b data-v="pA"></b><span data-k="lbA"></span></div>
      <div class="r2-rot r2-rot-b"><b data-v="pB"></b><span data-k="lbB"></span></div>
    </div>
    <div class="r2-campo">
      <canvas class="r2-tela" aria-hidden="true"></canvas>
      <div class="r2-dica" role="status"></div>
    </div>
    <p class="r2-cap" aria-hidden="true"><span data-k="cap0"></span></p>
    <ul class="r2-leg">
      <li><button type="button" data-g="A"><i class="r2-sw r2-sw-a"></i><span data-k="legA"></span></button></li>
      <li><button type="button" data-g="B"><i class="r2-sw r2-sw-b"></i><span data-k="legB"></span></button></li>
      <li><button type="button" data-g="C"><i class="r2-sw r2-sw-c"></i><span data-k="legC"></span></button></li>
    </ul>
    <p class="r2-nota" data-k="note"></p>
  </div>
  <figcaption data-k="fonte"></figcaption>`;

  const raiz = figura.querySelector('.r2');
  const campo = figura.querySelector('.r2-campo');
  const tela = figura.querySelector('.r2-tela');
  const ctx = tela.getContext('2d');
  const dica = figura.querySelector('.r2-dica');
  const capEl = figura.querySelector('.r2-cap > span');
  const rotA = figura.querySelector('.r2-rot-a'), rotB = figura.querySelector('.r2-rot-b');
  const vA = figura.querySelector('[data-v="pA"]'), vB = figura.querySelector('[data-v="pB"]');
  const botoes = [...figura.querySelectorAll('.r2-leg button')];

  // ---------- the 4,800 repositories ----------
  const rnd = sorteio(4800);
  const grupo = new Uint8Array(N);                                     // group of each square, in drawing order
  {
    const v = [];
    G.forEach((g, gi) => { for (let k = 0; k < g.n; k++) v.push(gi); });
    for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
    for (let i = 0; i < N; i++) grupo[i] = v[i];
  }
  const rank = new Int32Array(N);                                      // place of each square once sorted
  const porRank = new Int32Array(N);
  {
    const ord = Array.from({ length: N }, (_, i) => i).sort((a, b) => (grupo[a] - grupo[b]) || (a - b));
    ord.forEach((i, r) => { rank[i] = r; porRank[r] = i; });
  }
  const jit = new Float32Array(N);
  for (let i = 0; i < N; i++) jit[i] = rnd();

  let lingua = site.lingua;
  let T = 0, raf = 0, ultimo = 0, visivel = false, comecou = false, congelado = false, faseAtual = -1;
  let W = 0, H = 0, dpr = 1, COLS = 96, ROWS = 50, cel = 0, lado = 0;
  let quente = null;                                                   // legend key or group index under the pointer
  let tAp = null;

  // ---------- text ----------
  function vars() {
    const f = site.fmt;
    return {
      nD: f(N), mF: f(S.frameMillions, 1), nA: f(F.scanned), nB: f(F.noLatest), nC: f(F.others),
      n1: f(F.unpullable), n2: f(F.denied), n3: f(F.otherArch), n4: f(F.didNotFinish),
    };
  }
  function rotular() {
    const t = TXT[lingua], v = vars();
    for (const e of figura.querySelectorAll('[data-k]')) {
      if (e.dataset.k === 'cap0') continue;
      e.innerHTML = (t[e.dataset.k] || '').replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
    }
    figura.setAttribute('aria-label', t.alt); figura.setAttribute('role', 'group');
    figura.querySelector('.r2-replay').setAttribute('aria-label', t.replay);
    faseAtual = -1;
  }
  function legendar() {
    let f = 0;
    for (let i = 0; i < FASES.length; i++) if (T >= FASES[i]) f = i;
    if (f === faseAtual) return;
    faseAtual = f;
    capEl.textContent = TXT[lingua]['cap' + f].replace('{nD}', site.fmt(N));
    if (!site.reduzido) { capEl.classList.remove('entra'); void capEl.offsetWidth; capEl.classList.add('entra'); }
  }
  function numeros() {
    const p = site.reduzido ? 1 : sai(clamp((T - T_ROT) / 1.1));
    vA.textContent = site.fmt(F.scannedPct * p, 1) + '%';
    vB.textContent = site.fmt(F.noLatestPct * p, 1) + '%';
    raiz.classList.toggle('r2-on-rot', T >= T_ROT - 0.05);
    raiz.classList.toggle('r2-on-leg', T >= T_ROT + 0.6);
  }

  // ---------- layout ----------
  function medir() {
    const largura = Math.round(campo.getBoundingClientRect().width);
    if (largura < 60) return;
    W = largura;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    COLS = W >= 560 ? 96 : 64; ROWS = N / COLS;
    cel = W / COLS; lado = Math.max(2, cel - Math.max(1, cel * 0.16));
    H = Math.round(cel * ROWS);
    tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
    tela.style.height = H + 'px';
    tAp = new Float32Array(N);
    for (let i = 0; i < N; i++) tAp[i] = 0.05 + ((i % COLS) / COLS) * 0.55 + (Math.floor(i / COLS) / ROWS) * 0.3 + jit[i] * 0.12;
    // where the labels sit: over the middle of each block (columns are filled top to bottom)
    const colA = (G[0].n / ROWS), colB = G[0].n / ROWS + G[1].n / ROWS;
    rotA.style.left = (colA / 2 / COLS * 100) + '%';
    rotB.style.left = ((colA + colB) / 2 / COLS * 100) + '%';
    desenhar();
  }
  new ResizeObserver(medir).observe(campo);

  // ---------- drawing ----------
  function desenhar() {
    if (!W || !tAp) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, tela.width, tela.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const reduz = site.reduzido;
    const Tn = reduz ? T_FIM : T;
    const foco = quente;                                                // dim everything but the focused outcome
    for (let i = 0; i < N; i++) {
      const a = reduz ? 1 : sai(clamp((Tn - tAp[i]) / 0.4));
      if (a <= 0) continue;
      const g = grupo[i], gr = G[g];
      const f = reduz ? 1 : clamp((Tn - (T_ABRE0 + (i / N) * D_ABRE + jit[i] * 0.12)) / 0.3);
      const m = reduz ? 1 : suave(clamp((Tn - (T_MOVE0 + (rank[i] / N) * 0.8 + jit[i] * 0.1)) / D_MOVE));
      const x0 = (i % COLS) + 0.5, y0 = Math.floor(i / COLS) + 0.5;
      const r = rank[i];
      const x1 = Math.floor(r / ROWS) + 0.5, y1 = (r % ROWS) + 0.5;
      const cx = lerp(x0, x1, m) * cel, cy = lerp(y0, y1, m) * cel;
      let sx = 1;
      if (f > 0 && f < 1) sx = Math.abs(Math.cos(Math.PI * f));
      const abre = f >= 0.5;
      const esc = (0.55 + 0.45 * a) * (m > 0 && m < 1 ? 1 + 0.35 * Math.sin(Math.PI * m) : 1);
      const w = lado * sx * esc, h = lado * esc;
      let alfa = a;
      if (foco && abre && m >= 1) {
        const k = gr.k;
        alfa *= (foco === k || foco === gr.id) ? 1 : 0.2;
      }
      ctx.globalAlpha = alfa;
      // a square at rest sits on whole device pixels, so the grid shows no moire
      let xa = cx - w / 2, ya = cy - h / 2, xb = cx + w / 2, yb = cy + h / 2;
      if (a >= 1 && m >= 1 && f >= 1) {
        xa = Math.round(xa * dpr) / dpr; ya = Math.round(ya * dpr) / dpr;
        xb = Math.max(xa + 1 / dpr, Math.round(xb * dpr) / dpr); yb = Math.max(ya + 1 / dpr, Math.round(yb * dpr) / dpr);
      }
      const ww = xb - xa, hh = yb - ya;
      if (!abre) {
        ctx.fillStyle = 'rgba(255,252,244,0.9)'; ctx.strokeStyle = 'rgba(18,84,90,0.5)'; ctx.lineWidth = 1;
        ctx.fillRect(xa, ya, ww, hh);
        ctx.strokeRect(xa + 0.5, ya + 0.5, ww - 1, hh - 1);
      } else {
        ctx.fillStyle = gr.fill;
        ctx.fillRect(xa, ya, ww, hh);
        if (gr.stroke) {
          ctx.strokeStyle = gr.stroke; ctx.lineWidth = Math.max(1, cel * 0.16);
          ctx.strokeRect(xa + 0.5, ya + 0.5, ww - 1, hh - 1);
        }
      }
    }
    ctx.globalAlpha = 1;
    legendar();
    numeros();
  }

  // ---------- pointer ----------
  function sobre(x, y) {
    if (T < T_MOVE0 + D_MOVE + 1 && !site.reduzido) return -1;
    const c = Math.floor(x / cel), r = Math.floor(y / cel);
    if (c < 0 || r < 0 || r >= ROWS || c >= COLS) return -1;
    const rk = c * ROWS + r;
    if (rk >= N) return -1;
    return grupo[porRank[rk]];
  }
  tela.addEventListener('pointermove', (e) => {
    const b = tela.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width * W, y = (e.clientY - b.top) / b.height * H;
    const g = sobre(x, y);
    if (g < 0) { definirFoco(null); dica.classList.remove('on'); tela.style.cursor = ''; return; }
    definirFoco(G[g].id === '1' || G[g].id === '2' || G[g].id === '3' || G[g].id === '4' ? G[g].id : G[g].k);
    const t = TXT[lingua];
    dica.textContent = `${t[G[g].t]}, ${site.fmt(G[g].n)}`;
    dica.style.left = clamp(e.clientX - b.left, 70, b.width - 70) + 'px';
    dica.style.top = (e.clientY - b.top - 12) + 'px';
    dica.classList.add('on');
    tela.style.cursor = 'help';
  });
  tela.addEventListener('pointerleave', () => { definirFoco(null); dica.classList.remove('on'); });
  function definirFoco(k) {
    if (quente === k) return;
    quente = k;
    botoes.forEach(b => b.classList.toggle('quente', k !== null && (b.dataset.g === k || (b.dataset.g === 'C' && '1234'.includes(k)))));
    if (!raf) desenhar();
  }
  botoes.forEach(b => {
    b.addEventListener('pointerenter', () => definirFoco(b.dataset.g));
    b.addEventListener('pointerleave', () => definirFoco(null));
    b.addEventListener('focus', () => definirFoco(b.dataset.g));
    b.addEventListener('blur', () => definirFoco(null));
  });

  // ---------- clock ----------
  function quadro(agora) {
    raf = 0;
    if (!visivel || document.hidden) return;
    const dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    T += dt;
    desenhar();
    if (T < T_FIM) raf = requestAnimationFrame(quadro);
  }
  function acordar() {
    if (raf || congelado || !visivel || document.hidden || T >= T_FIM || site.reduzido) return;
    ultimo = performance.now();
    raf = requestAnimationFrame(quadro);
  }
  function recomecar() {
    if (site.reduzido) { T = T_FIM; desenhar(); return; }
    T = 0; faseAtual = -1;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    desenhar();
    acordar();
  }
  figura.querySelector('.r2-replay').addEventListener('click', recomecar);
  document.addEventListener('visibilitychange', acordar);
  new IntersectionObserver((es) => {
    visivel = es[0].isIntersecting;
    if (visivel && !comecou) { comecou = true; T = site.reduzido ? T_FIM : 0; desenhar(); }
    acordar();
  }, { threshold: 0.3 }).observe(figura);

  site.aoTrocarLingua((l) => { lingua = l; rotular(); desenhar(); });
  figura.irPara = (t) => { congelado = true; comecou = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } T = t; desenhar(); };   // for checking single frames

  T = site.reduzido ? T_FIM : 0;
  rotular();
  medir();
}
