// Opening figure, "Picked at random, a Docker Hub image is as vulnerable as the highest-exposure ones."
// A city of repositories seen from above. Block height stands for exposure (the pulls an image reaches), so a few
// towers rise over a plain of low houses. The earlier study took the tallest ones (gold diamonds). This study
// draws images uniformly at random (ink pins). A scanner sweeps the city and the images with a critical
// vulnerability turn red, about nine in ten in both groups. The city is a schematic. The two rates, the two
// sample sizes and the sentence on random drawing come from the paper (Table 2, Methodology).

const TXT = {
  en: {
    alt: 'A schematic city of Docker Hub repositories. Taller blocks have more exposure. A few towers, the highest-exposure images, are picked by the earlier study (gold diamonds). This study picks 2,879 images uniformly at random (pins) across the whole city. A scanner sweeps over both groups and almost every picked block turns red, a critical vulnerability. 93.4% of the 52,895 exposure-ranked images and 94.4% of the 2,879 random images carry one.',
    chipRanked: 'Exposure-ranked, {nR} images',
    chipRandom: 'Random, {nA} images',
    chipRed: 'critical vulnerability found',
    chipClean: 'no critical vulnerability',
    cap0: 'Docker Hub is a city of repositories. A taller block means more exposure, the pulls an image reaches.',
    cap1: 'The earlier study took the highest-exposure images.',
    cap2: 'This study draws images at random, so every repository has the same chance.',
    cap3: 'Both samples go through the same six scanners.',
    cap4: 'The random images are as red as the towers.',
    mRanked: 'Exposure-ranked',
    mRandom: 'Random',
    mSub: 'Share of images with a critical vulnerability',
    n: '{n} images',
    schem: 'Schematic',
    schemNote: 'Block height stands for exposure. A block is not one repository.',
    replay: 'Replay',
    fonte: 'Paper, Table 2.',
    tipRanked: 'Exposure-ranked image',
    tipRandom: 'Random image',
    tipWait: 'not scanned yet',
    tipRed: 'critical vulnerability found',
    tipClean: 'no critical vulnerability',
  },
  pt: {
    alt: 'Uma cidade esquemática de repositórios do Docker Hub. Quanto mais alto o bloco, maior a exposição. O estudo anterior escolhe algumas torres, as imagens de maior exposição (losangos dourados). Este estudo escolhe 2.879 imagens ao acaso, de forma uniforme (alfinetes), em toda a cidade. Um scanner varre os dois grupos e quase todo bloco escolhido fica vermelho, uma vulnerabilidade crítica. 93,4% das 52.895 imagens ordenadas por exposição e 94,4% das 2.879 imagens sorteadas têm uma.',
    chipRanked: 'Ordenadas por exposição, {nR} imagens',
    chipRandom: 'Sorteadas, {nA} imagens',
    chipRed: 'vulnerabilidade crítica encontrada',
    chipClean: 'sem vulnerabilidade crítica',
    cap0: 'O Docker Hub é uma cidade de repositórios. Bloco mais alto quer dizer mais exposição, os pulls que uma imagem alcança.',
    cap1: 'O estudo anterior pegou as imagens de maior exposição.',
    cap2: 'Este estudo sorteia imagens, e todo repositório tem a mesma chance.',
    cap3: 'As duas amostras passam pelas mesmas seis ferramentas.',
    cap4: 'As imagens sorteadas estão tão vermelhas quanto as torres.',
    mRanked: 'Ordenadas por exposição',
    mRandom: 'Sorteadas',
    mSub: 'Parcela das imagens com vulnerabilidade crítica',
    n: '{n} imagens',
    schem: 'Esquema',
    schemNote: 'A altura do bloco representa a exposição. Um bloco não é um repositório.',
    replay: 'Repetir',
    fonte: 'Artigo, Tabela 2.',
    tipRanked: 'Imagem ordenada por exposição',
    tipRandom: 'Imagem sorteada',
    tipWait: 'ainda não escaneada',
    tipRed: 'vulnerabilidade crítica encontrada',
    tipClean: 'sem vulnerabilidade crítica',
  },
  es: {
    alt: 'Una ciudad esquemática de repositorios de Docker Hub. Cuanto más alto el bloque, mayor la exposición. El estudio anterior elige unas pocas torres, las imágenes de mayor exposición (rombos dorados). Este estudio elige 2.879 imágenes al azar, de forma uniforme (alfileres), en toda la ciudad. Un escáner recorre los dos grupos y casi todo bloque elegido se pone rojo, una vulnerabilidad crítica. El 93,4% de las 52.895 imágenes ordenadas por exposición y el 94,4% de las 2.879 imágenes al azar tienen una.',
    chipRanked: 'Ordenadas por exposición, {nR} imágenes',
    chipRandom: 'Al azar, {nA} imágenes',
    chipRed: 'vulnerabilidad crítica encontrada',
    chipClean: 'sin vulnerabilidad crítica',
    cap0: 'Docker Hub es una ciudad de repositorios. Un bloque más alto significa más exposición, los pulls que alcanza una imagen.',
    cap1: 'El estudio anterior tomó las imágenes de mayor exposición.',
    cap2: 'Este estudio elige imágenes al azar, y todo repositorio tiene la misma probabilidad.',
    cap3: 'Las dos muestras pasan por los mismos seis escáneres.',
    cap4: 'Las imágenes al azar están tan rojas como las torres.',
    mRanked: 'Ordenadas por exposición',
    mRandom: 'Al azar',
    mSub: 'Proporción de imágenes con vulnerabilidad crítica',
    n: '{n} imágenes',
    schem: 'Esquema',
    schemNote: 'La altura del bloque representa la exposición. Un bloque no es un repositorio.',
    replay: 'Repetir',
    fonte: 'Artículo, Tabla 2.',
    tipRanked: 'Imagen ordenada por exposición',
    tipRandom: 'Imagen al azar',
    tipWait: 'todavía sin escanear',
    tipRed: 'vulnerabilidad crítica encontrada',
    tipClean: 'sin vulnerabilidad crítica',
  },
};

// timeline, in seconds
const T_RANK0 = 2.8, D_RANK = 1.5;
const T_RAND0 = 4.9, D_RAND = 1.6;
const T_SCAN0 = 7.2, D_SCAN = 3.0;
const T_END = T_SCAN0 + D_SCAN + 0.8;
const FASES = [0.15, 2.6, 4.8, T_SCAN0, T_SCAN0 + D_SCAN + 0.2];

const N_RANKED = 61, N_RANDOM = 90;                      // marks in the picture (a schematic, not the sample sizes)
const D = 1.62;                                       // depth of the back row, in front-row units
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sai = (t) => 1 - Math.pow(1 - t, 3);
const volta = (t) => { const c = 1.5, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };

function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// colours of the three faces of a block in each state: [top, front, side]
const PAL = {
  base:  [[252, 251, 245], [237, 239, 229], [222, 226, 214]],
  ink:   [[78, 130, 131], [18, 84, 90], [11, 58, 63]],
  red:   [[208, 82, 85], [176, 38, 43], [132, 26, 30]],
  clean: [[126, 164, 162], [62, 107, 107], [44, 80, 80]],
};
const rgb = (c) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const FIXO = {};
for (const k of Object.keys(PAL)) FIXO[k] = PAL[k].map(rgb);

function gerar(C, R) {
  const rnd = sorteio(2879);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
  const ocup = new Uint8Array(C * R);
  const lista = [];
  // towers, 2 by 2 cells, kept apart from each other and out of the nearest rows
  const nTorres = Math.max(4, Math.round(C * R / 52));
  const torres = [];
  for (let t = 0; t < 4000 && torres.length < nTorres; t++) {
    const c = 1 + Math.floor(rnd() * (C - 3)), r = 2 + Math.floor(rnd() * (R - 7));
    if (torres.some(o => Math.hypot(o.c - c, (o.r - r) * 1.5) < Math.max(4, C / 8))) continue;
    torres.push({ c, r });
  }
  for (const { c, r } of torres) {
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) ocup[(r + j) * C + c + i] = 1;
    lista.push({ c0: c, r0: r, wc: 2, dc: 2, h: 6.2 + rnd() * 5.6, torre: true });
  }
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    if (ocup[r * C + c]) continue;
    const h = clamp(Math.exp(-0.45 + 0.6 * gauss()), 0.3, 2.7);
    lista.push({ c0: c, r0: r, wc: 1, dc: 1, h, torre: false });
  }
  // the earlier study took the tallest, this study draws at random from the rest
  const porAltura = lista.map((_, i) => i).sort((a, b) => lista[b].h - lista[a].h);
  const cels = C * R;
  const nR = Math.max(10, Math.round(N_RANKED * Math.min(1, cels / 1000)));
  const nA = Math.max(14, Math.round(N_RANDOM * Math.min(1, cels / 1000)));
  const ranked = porAltura.slice(0, nR);
  const resto = porAltura.slice(nR);
  for (let i = resto.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [resto[i], resto[j]] = [resto[j], resto[i]]; }
  const random = resto.slice(0, nA);
  const nVR = Math.round(0.934 * nR), nVA = Math.round(0.944 * nA);   // the two rates of Table 2
  const embaralhar = (v) => { const o = v.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  ranked.forEach((id, k) => {
    const b = lista[id]; b.grupo = 'ranked';
    b.tp = T_RANK0 + (k / nR) * D_RANK + rnd() * 0.05;
  });
  embaralhar(ranked).forEach((id, k) => { lista[id].vuln = k < nVR; });
  random.forEach((id, k) => {
    const b = lista[id]; b.grupo = 'random';
    b.tp = T_RAND0 + (k / nA) * D_RAND + rnd() * 0.05;
  });
  embaralhar(random).forEach((id, k) => { lista[id].vuln = k < nVA; });
  for (const b of lista) {
    // rising: wave from the left, towers a little later
    b.atraso = (b.c0 / C) * 0.85 + rnd() * 0.35 + (b.torre ? 0.4 : 0);
    b.dur = b.torre ? 0.9 : 0.6;
  }
  // painter's order: far rows first, then from the sides toward the middle
  lista.sort((a, b) => ((b.r0 + b.dc) - (a.r0 + a.dc)) || (Math.abs(b.c0 + b.wc / 2 - C / 2) - Math.abs(a.c0 + a.wc / 2 - C / 2)));
  return { lista, nR, nA, nVR, nVA };
}

export async function iniciar(figura, site) {
  await site.css('cap-abertura');
  const estilo = getComputedStyle(document.documentElement);
  const COR = {
    tinta: estilo.getPropertyValue('--nanquim').trim() || '#12545a',
    sepia: estilo.getPropertyValue('--sepia').trim() || '#3e6b6b',
    clara: estilo.getPropertyValue('--sepia-clara').trim() || '#6f9290',
    vermelho: estilo.getPropertyValue('--vermelho').trim() || '#b0262b',
    ouro: estilo.getPropertyValue('--ouro').trim() || '#c9952f',
    papel: estilo.getPropertyValue('--papel').trim() || '#f6f5ee',
  };
  const icoOuro = `<svg class="ab-ico" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 1.8 18 10l-8 8.2L2 10z" fill="${COR.ouro}" stroke="${COR.tinta}" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  const icoPino = `<svg class="ab-ico" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 18.4C6.2 13.6 4.2 10.8 4.2 7.8a5.8 5.8 0 0 1 11.6 0c0 3-2 5.8-5.8 10.6z" fill="${COR.tinta}"/><circle cx="10" cy="7.8" r="2.1" fill="${COR.papel}"/></svg>`;
  const icoVerm = `<svg class="ab-ico" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="14" height="14" fill="${COR.vermelho}" stroke="${COR.vermelho}"/><path d="M3 15 15 3M3 10 10 3M8 17 17 8M13 17 17 13" stroke="${COR.papel}" stroke-width="1" opacity=".55"/></svg>`;
  const icoLimpo = `<svg class="ab-ico" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="14" height="14" fill="${rgb(PAL.clean[1])}"/></svg>`;

  figura.innerHTML = `
  <div class="ab">
    <div class="ab-topo">
      <ul class="ab-fichas">
        <li class="ab-ficha ab-f-ranked">${icoOuro}<span data-k="chipRanked"></span></li>
        <li class="ab-ficha ab-f-random">${icoPino}<span data-k="chipRandom"></span></li>
        <li class="ab-ficha ab-f-red">${icoVerm}<span data-k="chipRed"></span></li>
        <li class="ab-ficha ab-f-clean">${icoLimpo}<span data-k="chipClean"></span></li>
      </ul>
      <button type="button" class="ab-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
    </div>
    <div class="ab-quadro">
      <canvas class="ab-tela" aria-hidden="true"></canvas>
      <div class="ab-dica" role="status" aria-live="polite"></div>
    </div>
    <p class="ab-legenda" aria-hidden="true"><span data-k="cap0"></span></p>
    <div class="ab-med">
      <p class="ab-med-sub" data-k="mSub"></p>
      <div class="ab-linha ab-m-ranked">
        <span class="ab-m-ic">${icoOuro}</span>
        <span class="ab-m-rot"><b data-k="mRanked"></b><small data-k="nRankedTxt"></small></span>
        <span class="ab-pista" aria-hidden="true"><i></i></span>
        <b class="ab-val" data-v="ranked"></b>
      </div>
      <div class="ab-linha ab-m-random">
        <span class="ab-m-ic">${icoPino}</span>
        <span class="ab-m-rot"><b data-k="mRandom"></b><small data-k="nRandomTxt"></small></span>
        <span class="ab-pista" aria-hidden="true"><i></i></span>
        <b class="ab-val" data-v="random"></b>
      </div>
    </div>
    <p class="ab-esquema"><span class="ab-selo" data-k="schem"></span><span data-k="schemNote"></span></p>
  </div>
  <figcaption data-k="fonte"></figcaption>`;

  const raiz = figura.querySelector('.ab');
  const quadro = figura.querySelector('.ab-quadro');
  const tela = figura.querySelector('.ab-tela');
  const ctx = tela.getContext('2d');
  const dica = figura.querySelector('.ab-dica');
  const legenda = figura.querySelector('.ab-legenda > span');
  const barRanked = figura.querySelector('.ab-m-ranked .ab-pista i');
  const barRandom = figura.querySelector('.ab-m-random .ab-pista i');
  const valRanked = figura.querySelector('[data-v="ranked"]');
  const valRandom = figura.querySelector('[data-v="random"]');
  const F = site.fatos.compare;

  let lingua = site.lingua;
  let T = 0, raf = 0, ultimo = 0, visivel = false, comecou = false, faseAtual = -1, congelado = false;
  let W = 0, H = 0, dpr = 1, C = 0, R = 0, wF = 0, hk = 0, cx = 0, yH = 0, yG = 0;
  let cidade = null;
  let pontos = [];                                         // screen box of each picked block, for the pointer
  let quente = null;

  // ---------- text ----------
  function vars() {
    return { nR: site.fmt(F.rankedImages), nA: site.fmt(F.randomImages) };
  }
  function rotular() {
    const t = TXT[lingua], v = vars();
    for (const el of figura.querySelectorAll('[data-k]')) {
      const k = el.dataset.k;
      if (k === 'nRankedTxt') { el.textContent = t.n.replace('{n}', v.nR); continue; }
      if (k === 'nRandomTxt') { el.textContent = t.n.replace('{n}', v.nA); continue; }
      if (k === 'cap0') continue;                                      // the caption follows the phase
      el.innerHTML = (t[k] || '').replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
    }
    figura.setAttribute('aria-label', t.alt);
    figura.setAttribute('role', 'group');
    figura.querySelector('.ab-replay').setAttribute('aria-label', t.replay);
    legendar(true);
    medidores();
  }
  function legendar(forcar) {
    let f = 0;
    for (let i = 0; i < FASES.length; i++) if (T >= FASES[i]) f = i;
    if (f === faseAtual && !forcar) return;
    const mudou = f !== faseAtual;
    faseAtual = f;
    legenda.textContent = TXT[lingua]['cap' + f];
    if (mudou && !site.reduzido) { legenda.classList.remove('entra'); void legenda.offsetWidth; legenda.classList.add('entra'); }
  }
  function medidores() {
    const p = clamp((T - T_SCAN0) / D_SCAN);
    const e = site.reduzido ? 1 : sai(p);
    barRanked.style.width = (F.critical.ranked * e).toFixed(2) + '%';
    barRandom.style.width = (F.critical.random * e).toFixed(2) + '%';
    const ver = site.reduzido || T >= T_SCAN0;
    valRanked.textContent = ver ? site.fmt(F.critical.ranked * e, 1) + '%' : '\u00a0';
    valRandom.textContent = ver ? site.fmt(F.critical.random * e, 1) + '%' : '\u00a0';
    const marcos = [[T_RANK0 - 0.1, 'ab-on-ranked'], [T_RAND0 - 0.1, 'ab-on-random'], [T_SCAN0 - 0.2, 'ab-on-scan'], [T_SCAN0 + D_SCAN * 0.35, 'ab-on-red']];
    for (const [q, cls] of marcos) raiz.classList.toggle(cls, T >= q);
  }

  // ---------- geometry ----------
  function proj(gx, gy, e) {                               // grid point (cells) and height (px at the front) to the screen
    const d = 1 + (R - gy) / R * (D - 1);
    return [cx + (gx - C / 2) * wF / d, yH + (yG - yH - e) / d];
  }
  function medir() {
    const largura = Math.round(quadro.getBoundingClientRect().width);
    if (largura < 40) return;
    W = largura;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    H = Math.round(W < 640 ? W * 0.78 : clamp(W * 0.4, 300, 600));
    const C2 = clamp(Math.round(W / 31), 16, 46), R2 = clamp(Math.round(C2 * 0.33), 8, 15);
    if (C2 !== C || R2 !== R || !cidade) { C = C2; R = R2; cidade = gerar(C, R); fazerNevoa(); }
    tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
    tela.style.height = H + 'px';
    wF = W * 0.97 / C; cx = W / 2; yG = H * 0.95; yH = -H * 0.5;
    hk = Math.min(0.82 * wF, 0.04 * H);                    // pixels for one unit of height, so the towers always fit
    // when each block is crossed by the scanner
    const x0 = W * 0.015, x1 = W * 0.985;
    for (const b of cidade.lista) {
      const [xc] = proj(b.c0 + b.wc / 2, b.r0 + b.dc - 0.1, 0);
      b.ts = T_SCAN0 + clamp((xc - x0) / (x1 - x0)) * D_SCAN;
    }
    desenhar();
  }
  new ResizeObserver(medir).observe(quadro);

  // ---------- drawing ----------
  function face(pts, fill, traco, larg) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    if (traco) { ctx.strokeStyle = traco; ctx.lineWidth = larg; ctx.lineJoin = 'round'; ctx.stroke(); }
  }
  let nevoa = [];                                          // the plain blocks fade toward the paper with distance, opaque
  function fazerNevoa() {
    nevoa = [];
    for (let r = 0; r < R; r++) {
      const s = 1 / (1 + (R - (r + 1)) / R * (D - 1));
      const f = 0.45 * (1 - s) / (1 - 1 / D);
      nevoa.push(PAL.base.map(c => rgb(mix(c, [246, 245, 238], f))));
    }
  }
  function cores(b) {
    // base -> ink when picked -> red or clean when scanned
    const a1 = b.grupo ? clamp((T - b.tp - 0.25) / 0.35) : 0;
    const a2 = b.grupo ? clamp((T - b.ts) / 0.32) : 0;
    if (a1 <= 0) return nevoa[Math.min(R - 1, b.r0 + b.dc - 1)];
    const fin = b.vuln ? 'red' : 'clean';
    if (a2 >= 1) return FIXO[fin];
    if (a2 <= 0 && a1 >= 1) return FIXO.ink;
    return PAL.base.map((_, i) => rgb(a2 > 0 ? mix(PAL.ink[i], PAL[fin][i], a2) : mix(PAL.base[i], PAL.ink[i], a1)));
  }
  function marcador(b, x, y, s, esc) {
    // x, y is the middle of the roof
    if (esc <= 0 || T < b.tp) return;
    const r = Math.max(5, 9.4 * s) * esc;
    if (b.grupo === 'ranked') {
      const t = clamp((T - b.tp) / 0.4);
      // a beam of light from above, then the diamond
      if (t < 1) {
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.75;
        ctx.strokeStyle = COR.ouro; ctx.lineWidth = Math.max(1.5, 2.4 * s);
        ctx.beginPath(); ctx.moveTo(x, -10); ctx.lineTo(x, y); ctx.stroke();
        ctx.restore();
      }
      const yy = y - 11 * s - r * 1.2 - (1 - sai(t)) * 40 * s;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, yy + r * 0.9);
      ctx.strokeStyle = COR.tinta; ctx.lineWidth = Math.max(1, 1.3 * s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, yy - r); ctx.lineTo(x + r * 0.82, yy); ctx.lineTo(x, yy + r); ctx.lineTo(x - r * 0.82, yy); ctx.closePath();
      ctx.fillStyle = COR.ouro; ctx.fill();
      ctx.strokeStyle = COR.tinta; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.lineJoin = 'round'; ctx.stroke();
    } else {
      const t = clamp((T - b.tp) / 0.5);
      const caida = (1 - sai(Math.min(1, t * 1.15))) * 190 * s;
      const rebote = t > 0.8 ? Math.sin((t - 0.8) / 0.2 * Math.PI) * 3 * s : 0;
      const yy = y - caida - rebote;
      const rr = r * 1.05;
      const ch = rr * 2.1;                       // height of the pin
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.bezierCurveTo(x - rr * 1.25, yy - ch * 0.55, x - rr, yy - ch - rr * 0.15, x, yy - ch - rr * 0.15);
      ctx.bezierCurveTo(x + rr, yy - ch - rr * 0.15, x + rr * 1.25, yy - ch * 0.55, x, yy);
      ctx.closePath();
      ctx.fillStyle = COR.tinta; ctx.fill();
      ctx.strokeStyle = COR.papel; ctx.lineWidth = Math.max(0.8, 1.2 * s); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, yy - ch * 0.62, rr * 0.36, 0, Math.PI * 2); ctx.fillStyle = COR.papel; ctx.fill();
      if (t > 0.78 && t < 1) {                   // ripple where it lands
        const q = (t - 0.78) / 0.22;
        ctx.save(); ctx.globalAlpha = 1 - q; ctx.strokeStyle = COR.tinta; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(x, y, rr * (0.6 + q * 2.2), rr * (0.6 + q * 2.2) * 0.38, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }
  }

  function desenhar() {
    if (!cidade || !W) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, tela.width, tela.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // the ground, a plate with its street grid
    const [gl0, gy0] = proj(0, 0, 0), [gr0] = proj(C, 0, 0), [gl1, gy1] = proj(0, R, 0), [gr1] = proj(C, R, 0);
    ctx.beginPath(); ctx.moveTo(gl0, gy0); ctx.lineTo(gr0, gy0); ctx.lineTo(gr1, gy1); ctx.lineTo(gl1, gy1); ctx.closePath();
    ctx.fillStyle = 'rgba(18, 84, 90, 0.045)'; ctx.fill();
    ctx.strokeStyle = 'rgba(18, 84, 90, 0.4)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = 'rgba(18, 84, 90, 0.12)'; ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (let c = 0; c <= C; c += 2) { const a = proj(c, 0, 0), b = proj(c, R, 0); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    for (let r = 0; r <= R; r += 2) { const a = proj(0, r, 0), b = proj(C, r, 0); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.stroke();

    pontos = [];
    const ins = 0.14;
    for (const b of cidade.lista) {
      const q = clamp((T - b.atraso) / b.dur);
      if (q <= 0) continue;
      const e = b.torre ? volta(q) : sai(q);
      const hpx = b.h * hk * e;
      const xa = b.c0 + ins, xb = b.c0 + b.wc - ins, ya = b.r0 + ins, yb = b.r0 + b.dc - ins;
      const s = 1 / (1 + (R - yb) / R * (D - 1));
      const cs = cores(b);
      const tracoFino = b.grupo ? 'rgba(10, 52, 57, 0.85)' : 'rgba(18, 84, 90, 0.5)';
      const lw = Math.max(0.6, 1.05 * s + 0.1);
      const fa = proj(xa, yb, 0), fb = proj(xb, yb, 0), ft = proj(xb, yb, hpx), fu = proj(xa, yb, hpx);
      const ba = proj(xa, ya, hpx), bb = proj(xb, ya, hpx);
      // the side that faces the middle of the street
      if (xb < C / 2) {
        const sb = proj(xb, ya, 0);
        face([fb, sb, bb, ft], cs[2], tracoFino, lw);
      } else if (xa > C / 2) {
        const sa = proj(xa, ya, 0);
        face([sa, fa, fu, ba], cs[2], tracoFino, lw);
      }
      face([fa, fb, ft, fu], cs[1], tracoFino, lw);
      // floors on the tall ones, hatching on the vulnerable ones
      if (hpx > 26 * s) {
        ctx.strokeStyle = b.grupo ? 'rgba(246, 245, 238, 0.26)' : 'rgba(18, 84, 90, 0.16)';
        ctx.lineWidth = Math.max(0.5, 0.8 * s);
        ctx.beginPath();
        const paso = 13 * s;
        for (let y = fa[1] - paso; y > fu[1] + 2; y -= paso) { ctx.moveTo(fa[0], y); ctx.lineTo(fb[0], y); }
        ctx.stroke();
      }
      if (b.grupo && cs === FIXO.red) {
        ctx.save();
        ctx.beginPath(); ctx.rect(fa[0], fu[1], fb[0] - fa[0], fa[1] - fu[1]); ctx.clip();
        ctx.strokeStyle = 'rgba(246, 245, 238, 0.3)'; ctx.lineWidth = Math.max(0.6, 0.9 * s);
        ctx.beginPath();
        const w = fb[0] - fa[0], h2 = fa[1] - fu[1], pa = 6 * Math.max(0.7, s);
        for (let k = -h2; k < w; k += pa) { ctx.moveTo(fa[0] + k, fa[1]); ctx.lineTo(fa[0] + k + h2, fu[1]); }
        ctx.stroke();
        ctx.restore();
      }
      face([fu, ft, bb, ba], cs[0], tracoFino, lw);
      if (b.grupo) {
        const mx = (fu[0] + ft[0]) / 2, my = (fu[1] + ba[1]) / 2;
        marcador(b, mx, my, s, 1);
        pontos.push({ b, x0: Math.min(fa[0], fb[0]) - 3, x1: Math.max(fa[0], fb[0]) + 3, y0: Math.min(ba[1], fu[1]) - 30 * s - 6, y1: fa[1] });
      }
    }

    // the scanner sweeps the city
    const p = (T - T_SCAN0) / D_SCAN;
    if (p > -0.05 && p < 1.04) {
      const sx = lerp(W * 0.015, W * 0.985, clamp(p));
      const fade = clamp((p + 0.05) / 0.08) * clamp((1.04 - p) / 0.06);
      ctx.save();
      ctx.globalAlpha = fade;
      const g = ctx.createLinearGradient(sx - 90, 0, sx + 3, 0);
      g.addColorStop(0, 'rgba(18, 84, 90, 0)'); g.addColorStop(1, 'rgba(18, 84, 90, 0.2)');
      ctx.fillStyle = g; ctx.fillRect(sx - 90, H * 0.02, 93, yG - H * 0.02 + 8);
      ctx.strokeStyle = COR.tinta; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(sx, H * 0.02); ctx.lineTo(sx, yG + 8); ctx.stroke();
      ctx.fillStyle = COR.tinta;
      ctx.beginPath(); ctx.moveTo(sx - 8, H * 0.02); ctx.lineTo(sx + 8, H * 0.02); ctx.lineTo(sx, H * 0.02 + 11); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(sx - 8, yG + 8); ctx.lineTo(sx + 8, yG + 8); ctx.lineTo(sx, yG - 3); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    legendar();
    medidores();
  }

  // ---------- pointer ----------
  function dicaEm(e) {
    if (T < FASES[1]) { dica.classList.remove('on'); return; }
    const r = tela.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    let achou = null;
    for (let i = pontos.length - 1; i >= 0; i--) { const q = pontos[i]; if (x >= q.x0 && x <= q.x1 && y >= q.y0 && y <= q.y1 && T >= q.b.tp) { achou = q.b; break; } }
    if (achou === quente) return;
    quente = achou;
    if (!achou) { dica.classList.remove('on'); tela.style.cursor = ''; return; }
    const t = TXT[lingua];
    const est = T < achou.ts ? t.tipWait : (achou.vuln ? t.tipRed : t.tipClean);
    dica.textContent = `${achou.grupo === 'ranked' ? t.tipRanked : t.tipRandom}, ${est}`;
    dica.classList.add('on');
    tela.style.cursor = 'help';
  }
  tela.addEventListener('pointermove', (e) => { dicaEm(e); if (dica.classList.contains('on')) { const r = quadro.getBoundingClientRect(); dica.style.left = clamp(e.clientX - r.left, 80, r.width - 80) + 'px'; dica.style.top = (e.clientY - r.top - 14) + 'px'; } });
  tela.addEventListener('pointerleave', () => { quente = null; dica.classList.remove('on'); });

  // ---------- clock ----------
  function quadroAnim(agora) {
    raf = 0;
    if (!visivel || document.hidden) return;
    const dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    T += dt;
    desenhar();
    if (T < T_END) raf = requestAnimationFrame(quadroAnim);
  }
  function acordar() {
    if (raf || congelado || !visivel || document.hidden || T >= T_END || site.reduzido) return;
    ultimo = performance.now();
    raf = requestAnimationFrame(quadroAnim);
  }
  function recomecar() {
    if (site.reduzido) { T = T_END; desenhar(); return; }
    T = 0;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    desenhar();
    acordar();
  }
  figura.querySelector('.ab-replay').addEventListener('click', recomecar);
  document.addEventListener('visibilitychange', acordar);
  new IntersectionObserver((es) => {
    visivel = es[0].isIntersecting;
    if (visivel && !comecou) { comecou = true; T = site.reduzido ? T_END : 0; desenhar(); }
    acordar();
  }, { threshold: 0.25 }).observe(figura);

  site.aoTrocarLingua((l) => { lingua = l; quente = null; dica.classList.remove('on'); rotular(); desenhar(); });

  figura.irPara = (t) => { congelado = true; comecou = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } T = t; desenhar(); };   // jumps the clock and holds it, for checking single frames
  T = site.reduzido ? T_END : 0;
  rotular();
  medir();
}
