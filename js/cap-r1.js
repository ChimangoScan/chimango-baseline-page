// Result 1, "Almost every random image carries a critical vulnerability."
// Three pairs of rates from Table 2, one pair per severity. The random sample is the red hatched bar and the
// exposure-ranked sample is the gold diamond. At full scale (0 to 100%) the two end in almost the same place.
// The axis then zooms into 90 to 100% and the two are still within one percentage point. The reader can switch
// between the two scales. The rates and the two sample sizes come from the paper (Table 2).

const TXT = {
  en: {
    alt: 'Three pairs of rates, for images with at least one critical, one high, or one vulnerability of any severity. A red bar is the random sample and a gold diamond is the exposure-ranked sample. At full scale, 0 to 100%, each pair ends in almost the same place. Zoomed in on 90 to 100%, every pair still differs by at most one percentage point. Critical, 94.4% of random images against 93.4% of exposure-ranked images. High, 96.1% against 95.5%. Any severity, 96.8% against 96.3%.',
    legRandom: 'Random, {nA} images',
    legRanked: 'Exposure-ranked, {nR} images',
    rowC: 'At least one critical vulnerability',
    rowH: 'At least one high vulnerability',
    rowA: 'At least one vulnerability of any severity',
    zFull: 'Full scale, 0 to 100%',
    zZoom: 'Zoomed in, 90 to 100%',
    zGroup: 'Scale of the axis',
    axis: 'Share of images, in percent',
    cap0: 'At full scale, the two samples end in almost the same place.',
    cap1: 'Zoomed in on 90 to 100%, the gap is still small.',
    cap2: 'Every pair of rates differs by at most one percentage point.',
    replay: 'Replay',
    fonte: 'Paper, Table 2.',
  },
  pt: {
    alt: 'Três pares de taxas, para imagens com ao menos uma vulnerabilidade crítica, uma alta ou uma de qualquer gravidade. A barra vermelha é a amostra sorteada e o losango dourado é a amostra ordenada por exposição. Na escala completa, de 0 a 100%, cada par termina quase no mesmo ponto. Ampliando de 90 a 100%, cada par ainda difere em no máximo um ponto percentual. Crítica, 94,4% das imagens sorteadas contra 93,4% das ordenadas por exposição. Alta, 96,1% contra 95,5%. Qualquer gravidade, 96,8% contra 96,3%.',
    legRandom: 'Sorteadas, {nA} imagens',
    legRanked: 'Ordenadas por exposição, {nR} imagens',
    rowC: 'Ao menos uma vulnerabilidade crítica',
    rowH: 'Ao menos uma vulnerabilidade alta',
    rowA: 'Ao menos uma vulnerabilidade, de qualquer gravidade',
    zFull: 'Escala completa, 0 a 100%',
    zZoom: 'Ampliada, 90 a 100%',
    zGroup: 'Escala do eixo',
    axis: 'Parcela das imagens, em porcentagem',
    cap0: 'Na escala completa, as duas amostras terminam quase no mesmo ponto.',
    cap1: 'Ampliando de 90 a 100%, a diferença continua pequena.',
    cap2: 'Cada par de taxas difere em no máximo um ponto percentual.',
    replay: 'Repetir',
    fonte: 'Artigo, Tabela 2.',
  },
  es: {
    alt: 'Tres pares de tasas, para imágenes con al menos una vulnerabilidad crítica, una alta o una de cualquier gravedad. La barra roja es la muestra al azar y el rombo dorado es la muestra ordenada por exposición. En la escala completa, de 0 a 100%, cada par termina casi en el mismo punto. Ampliando de 90 a 100%, cada par todavía difiere en como máximo un punto porcentual. Crítica, 94,4% de las imágenes al azar frente a 93,4% de las ordenadas por exposición. Alta, 96,1% frente a 95,5%. Cualquier gravedad, 96,8% frente a 96,3%.',
    legRandom: 'Al azar, {nA} imágenes',
    legRanked: 'Ordenadas por exposición, {nR} imágenes',
    rowC: 'Al menos una vulnerabilidad crítica',
    rowH: 'Al menos una vulnerabilidad alta',
    rowA: 'Al menos una vulnerabilidad, de cualquier gravedad',
    zFull: 'Escala completa, 0 a 100%',
    zZoom: 'Ampliada, 90 a 100%',
    zGroup: 'Escala del eje',
    axis: 'Proporción de imágenes, en porcentaje',
    cap0: 'En la escala completa, las dos muestras terminan casi en el mismo punto.',
    cap1: 'Ampliando de 90 a 100%, la diferencia sigue siendo pequeña.',
    cap2: 'Cada par de tasas difiere en como máximo un punto porcentual.',
    replay: 'Repetir',
    fonte: 'Artículo, Tabla 2.',
  },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sai = (t) => 1 - Math.pow(1 - t, 3);
const suave = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const T_ZOOM = 2.9;                       // when the axis starts to zoom by itself
const T_FIM = T_ZOOM + 1.7;
const LINHAS = [
  { id: 'C', chave: 'critical' },
  { id: 'H', chave: 'high' },
  { id: 'A', chave: 'any' },
];
const V0 = [0, 20, 40, 60, 80, 100], V1 = [90, 92, 94, 96, 98, 100];

export async function iniciar(figura, site) {
  await site.css('cap-r1');
  const F = site.fatos.compare;
  const estilo = getComputedStyle(document.documentElement);
  const COR = {
    tinta: estilo.getPropertyValue('--nanquim').trim() || '#12545a',
    vermelho: estilo.getPropertyValue('--vermelho').trim() || '#b0262b',
    ouro: estilo.getPropertyValue('--ouro').trim() || '#c9952f',
  };
  const icoBarra = `<svg class="r1-ico" viewBox="0 0 22 14" width="22" height="14" aria-hidden="true"><rect x="1" y="1" width="20" height="12" fill="rgba(176,38,43,0.1)" stroke="${COR.vermelho}"/><path d="M-2 14 6 0M3 14 11 0M8 14 16 0M13 14 21 0M18 14 26 0" stroke="${COR.vermelho}" stroke-width="1.4" clip-path="inset(1px)"/></svg>`;
  const icoLosango = `<svg class="r1-ico" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 1.8 18 10l-8 8.2L2 10z" fill="${COR.ouro}" stroke="${COR.tinta}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

  figura.innerHTML = `
  <div class="r1">
    <div class="r1-topo">
      <ul class="r1-leg">
        <li>${icoBarra}<span data-k="legRandom"></span></li>
        <li>${icoLosango}<span data-k="legRanked"></span></li>
      </ul>
      <div class="r1-ctl">
        <div class="r1-zoom" role="group" data-ta="zGroup">
          <button type="button" data-z="0" aria-pressed="false"><span data-k="zFull"></span></button>
          <button type="button" data-z="1" aria-pressed="false">${site.icone('scan-search', 15)}<span data-k="zZoom"></span></button>
        </div>
        <button type="button" class="r1-replay">${site.icone('rotate-ccw', 15)}<span data-k="replay"></span></button>
      </div>
    </div>
    <div class="r1-corpo">
      ${LINHAS.map(l => `
      <div class="r1-linha" data-l="${l.id}">
        <p class="r1-rot" data-k="row${l.id}"></p>
        <div class="r1-par">
          <svg class="r1-trilha" aria-hidden="true"></svg>
          <div class="r1-nums" aria-hidden="true">
            <span class="r1-n"><i>${icoBarra}</i><b data-n="${l.id}a"></b></span>
            <span class="r1-n"><i>${icoLosango}</i><b data-n="${l.id}b"></b></span>
          </div>
        </div>
      </div>`).join('')}
      <div class="r1-linha r1-eixo-linha">
        <div class="r1-par">
          <svg class="r1-eixo" aria-hidden="true"></svg>
          <div class="r1-nums"></div>
        </div>
        <p class="r1-eixo-rot" data-k="axis"></p>
      </div>
    </div>
    <p class="r1-cap" aria-hidden="true"><span data-k="cap0"></span></p>
  </div>
  <figcaption data-k="fonte"></figcaption>`;

  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, pai) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (pai) pai.appendChild(e); return e; };
  const botoesZ = [...figura.querySelectorAll('.r1-zoom button')];
  const capEl = figura.querySelector('.r1-cap > span');
  const linhas = LINHAS.map(l => {
    const box = figura.querySelector(`.r1-linha[data-l="${l.id}"]`);
    return { ...l, box, svg: box.querySelector('.r1-trilha'), na: box.querySelector(`[data-n="${l.id}a"]`), nb: box.querySelector(`[data-n="${l.id}b"]`), v: F[l.chave] };
  });
  const eixoSvg = figura.querySelector('.r1-eixo');

  let lingua = site.lingua;
  let T = 0, raf = 0, ultimo = 0, visivel = false, comecou = false, congelado = false;
  let z = 0, zDe = 0, zPara = 0, zT0 = 0, zDur = 1200, zAtivo = false, zAutoFeito = false;
  let W = 0, X0 = 0, X1 = 0, faseCap = -1, d0 = 0;
  const H_TRILHA = 46;

  // ---------- svg parts, built once ----------
  function grade(g, valores) {
    for (const v of valores) el('line', { x1: 0, x2: 0, y1: 0, y2: H_TRILHA, stroke: 'rgba(18,84,90,0.17)', 'stroke-width': 1, 'stroke-dasharray': '2 3', 'data-v': v }, g);
  }
  linhas.forEach((l, i) => {
    const s = l.svg;
    const defs = el('defs', {}, s);
    const pat = el('pattern', { id: `r1h${i}`, width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(28)' }, defs);
    el('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: COR.vermelho, 'stroke-width': 2 }, pat);
    const cp = el('clipPath', { id: `r1c${i}` }, defs);
    l.clipRect = el('rect', { x: 0, y: 0, width: 10, height: H_TRILHA }, cp);
    l.pista = el('rect', { x: 0, y: H_TRILHA / 2 - 11, width: 0, height: 22, fill: 'rgba(255,252,244,0.5)', stroke: 'rgba(18,84,90,0.35)', 'stroke-width': 1 }, s);
    l.area = el('g', { 'clip-path': `url(#r1c${i})` }, s);
    l.grade0 = el('g', {}, l.area); grade(l.grade0, V0);
    l.grade1 = el('g', {}, l.area); grade(l.grade1, V1);
    l.caixa = el('rect', { x: 0, y: H_TRILHA / 2 - 10, width: 0, height: 20, fill: 'rgba(176,38,43,0.1)' }, l.area);
    l.barra = el('rect', { x: 0, y: H_TRILHA / 2 - 10, width: 0, height: 20, fill: `url(#r1h${i})`, stroke: COR.vermelho, 'stroke-width': 1.2 }, l.area);
    l.fio = el('line', { x1: 0, x2: 0, y1: 2, y2: H_TRILHA - 2, stroke: COR.tinta, 'stroke-width': 1, opacity: 0 }, l.area);
    l.dia = el('path', { d: '', fill: COR.ouro, stroke: COR.tinta, 'stroke-width': 1.6, 'stroke-linejoin': 'round', opacity: 0 }, l.area);
  });
  // axis: tick labels for both scales, and the mark that says the axis does not start at zero
  const eixoLinha = el('line', { x1: 0, x2: 0, y1: 2, y2: 2, stroke: COR.tinta, 'stroke-width': 1 }, eixoSvg);
  const eixoG0 = el('g', {}, eixoSvg), eixoG1 = el('g', {}, eixoSvg);
  const mkTick = (g, v) => ({ v, t: el('text', { 'text-anchor': 'middle', y: 24, class: 'r1-tk' }, g), l: el('line', { y1: 2, y2: 8, stroke: COR.tinta, 'stroke-width': 1 }, g) });
  const tick0 = V0.map(v => mkTick(eixoG0, v)), tick1 = V1.map(v => mkTick(eixoG1, v));

  const xDe = (v) => X0 + (v - d0) / (100 - d0) * (X1 - X0);

  function medir() {
    const w = Math.round(linhas[0].svg.getBoundingClientRect().width);
    if (w < 60) return;
    W = w; X0 = 6; X1 = W - 10;
    for (const l of linhas) {
      l.svg.setAttribute('width', W); l.svg.setAttribute('height', H_TRILHA); l.svg.setAttribute('viewBox', `0 0 ${W} ${H_TRILHA}`);
      l.clipRect.setAttribute('width', X1 - X0 + 2); l.clipRect.setAttribute('x', X0 - 1);
      l.pista.setAttribute('x', X0); l.pista.setAttribute('width', X1 - X0);
    }
    eixoSvg.setAttribute('width', W); eixoSvg.setAttribute('height', 32); eixoSvg.setAttribute('viewBox', `0 0 ${W} 32`);
    desenhar();
  }
  new ResizeObserver(medir).observe(linhas[0].svg.parentElement);

  // ---------- text ----------
  function rotular() {
    const t = TXT[lingua];
    const v = { nR: site.fmt(F.rankedImages), nA: site.fmt(F.randomImages) };
    for (const e of figura.querySelectorAll('[data-k]')) {
      if (e.dataset.k === 'cap0') continue;
      e.innerHTML = (t[e.dataset.k] || '').replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
    }
    for (const e of figura.querySelectorAll('[data-ta]')) e.setAttribute('aria-label', t[e.dataset.ta]);
    figura.setAttribute('aria-label', t.alt); figura.setAttribute('role', 'group');
    figura.querySelector('.r1-replay').setAttribute('aria-label', t.replay);
    faseCap = -1;
  }
  function legendar() {
    let f = z > 0.97 ? 2 : (z > 0.02 || T >= T_ZOOM) ? 1 : 0;
    if (site.reduzido) f = 2;
    if (f === faseCap) return;
    faseCap = f;
    capEl.textContent = TXT[lingua]['cap' + f];
    if (!site.reduzido) { capEl.classList.remove('entra'); void capEl.offsetWidth; capEl.classList.add('entra'); }
  }

  // ---------- drawing ----------
  function posicionar(k, esconder) {
    const x = xDe(k.v);
    k.t.setAttribute('x', x); k.l.setAttribute('x1', x); k.l.setAttribute('x2', x);
    const vis = (x < X0 - 1 || esconder) ? 'hidden' : 'visible';
    k.t.setAttribute('visibility', vis); k.l.setAttribute('visibility', vis);
  }
  function desenhar() {
    if (!W) return;
    d0 = 90 * suave(z);
    const o0 = 1 - clamp(z * 1.7), o1 = clamp(z * 1.7 - 0.7);
    linhas.forEach((l, i) => {
      const g = site.reduzido ? 1 : sai(clamp((T - 0.3 - i * 0.22) / 1.1));
      const xa = xDe(l.v.random * g), xb = xDe(l.v.ranked * g);
      const wA = Math.max(0, xa - X0);
      l.caixa.setAttribute('x', X0); l.caixa.setAttribute('width', wA);
      l.barra.setAttribute('x', X0 - 2); l.barra.setAttribute('width', wA + 2);
      l.fio.setAttribute('x1', xb); l.fio.setAttribute('x2', xb); l.fio.setAttribute('opacity', g > 0.02 ? 1 : 0);
      const cy = H_TRILHA / 2, r = 11;
      l.dia.setAttribute('d', `M${xb} ${cy - r}L${xb + r * 0.82} ${cy}L${xb} ${cy + r}L${xb - r * 0.82} ${cy}Z`);
      l.dia.setAttribute('opacity', g > 0.02 ? 1 : 0);
      l.grade0.setAttribute('opacity', o0); l.grade1.setAttribute('opacity', o1);
      for (const ln of l.grade0.children) { const x = xDe(+ln.dataset.v); ln.setAttribute('x1', x); ln.setAttribute('x2', x); }
      for (const ln of l.grade1.children) { const x = xDe(+ln.dataset.v); ln.setAttribute('x1', x); ln.setAttribute('x2', x); }
      l.na.textContent = site.fmt(l.v.random * g, 1) + '%';
      l.nb.textContent = site.fmt(l.v.ranked * g, 1) + '%';
    });
    eixoLinha.setAttribute('x1', X0); eixoLinha.setAttribute('x2', X1);
    eixoG0.setAttribute('opacity', o0); eixoG1.setAttribute('opacity', o1);
    for (const k of tick0) { k.t.textContent = site.fmt(k.v) + (k.v === 100 ? '%' : ''); posicionar(k, o0 <= 0); }
    for (const k of tick1) { k.t.textContent = site.fmt(k.v) + (k.v === 100 ? '%' : ''); posicionar(k, o1 <= 0); }
    botoesZ.forEach(b => b.setAttribute('aria-pressed', String((z > 0.5) === (b.dataset.z === '1'))));
    legendar();
  }

  // ---------- clock ----------
  function definirZ(alvo) {
    zDe = z; zPara = alvo; zT0 = performance.now(); zDur = site.reduzido ? 0 : 1200;
    if (zDur === 0) { z = alvo; zAtivo = false; desenhar(); return; }
    zAtivo = true;
    acordar(true);
  }
  function quadro(agora) {
    raf = 0;
    if (!visivel || document.hidden) return;
    const dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    if (T < T_FIM) T += dt;
    if (!zAutoFeito && T >= T_ZOOM) { zAutoFeito = true; zDe = z; zPara = 1; zT0 = agora; zDur = 1500; zAtivo = true; }
    if (zAtivo) {
      const q = clamp((agora - zT0) / zDur);
      z = zDe + (zPara - zDe) * q;
      if (q >= 1) zAtivo = false;
    }
    desenhar();
    if (T < T_FIM || zAtivo) raf = requestAnimationFrame(quadro);
  }
  function acordar(forca) {
    if (raf || congelado || !visivel || document.hidden || site.reduzido) return;
    if (!forca && T >= T_FIM && !zAtivo) return;
    ultimo = performance.now();
    raf = requestAnimationFrame(quadro);
  }
  function recomecar() {
    if (site.reduzido) { T = T_FIM; z = 1; desenhar(); return; }
    T = 0; z = 0; zAtivo = false; zAutoFeito = false; faseCap = -1;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    desenhar();
    acordar(true);
  }
  figura.querySelector('.r1-replay').addEventListener('click', recomecar);
  botoesZ.forEach(b => b.addEventListener('click', () => {
    zAutoFeito = true;                                   // the reader took over the scale
    definirZ(+b.dataset.z);
  }));
  document.addEventListener('visibilitychange', () => acordar());
  new IntersectionObserver((es) => {
    visivel = es[0].isIntersecting;
    if (visivel && !comecou) { comecou = true; if (site.reduzido) { T = T_FIM; z = 1; } desenhar(); }
    acordar();
  }, { threshold: 0.3 }).observe(figura);

  site.aoTrocarLingua((l) => { lingua = l; rotular(); desenhar(); });
  figura.irPara = (t, zz) => { congelado = true; comecou = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } T = t; z = zz ?? (t >= T_ZOOM + 1.5 ? 1 : 0); zAutoFeito = true; desenhar(); };   // for checking single frames

  if (site.reduzido) { T = T_FIM; z = 1; zAutoFeito = true; }
  rotular();
  medir();
}
