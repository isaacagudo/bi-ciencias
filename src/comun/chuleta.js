// Chuleta visual de un tema: mural de notas que resume el tema de un vistazo y sirve de índice.
// Se escribe en el Markdown del mapa, en un bloque propio:
//
//   ::: chuleta
//   [azul] icono · Título corto → destino
//   - viñeta corta (10-12 palabras como mucho)
//   = fórmula clave (una por línea, en negrita al componer)
//   [rojo ancho] trampa · Trucos para el examen → #errores-tipicos
//   :::
//
// Colores: amarillo (idea o concepto), azul (fórmulas y leyes), verde (ejemplos y casos), rojo (trucos para el examen),
// violeta (practicar). «ancho» ocupa dos columnas. Destino: el slug de un apartado (otra página), «#id» (en esta
// página, con desplazamiento suave) o una ruta relativa como «ejercicios/». El icono es una clave de src/iconos.js.
// Uso: const { extraer, html, CSS } = require('../comun/chuleta.js')

const ETIQUETA = { amarillo: 'Idea', azul: 'Fórmulas', verde: 'Ejemplo', rojo: 'Truco', violeta: 'Practicar' };
const LEYENDA = [['amarillo', 'Idea o concepto'], ['azul', 'Fórmulas y leyes'], ['verde', 'Ejemplos y casos'], ['rojo', 'Trucos para el examen'], ['violeta', 'Para practicar']];

// separa el bloque «::: chuleta … :::» del resto del Markdown
function extraer(md) {
  const m = md.match(/^::: chuleta[^\n]*\n([\s\S]*?)^:::\s*$/m);
  if (!m) return { md, notas: null };
  const notas = [];
  for (const l of m[1].split('\n')) {
    const t = l.trim();
    if (!t) continue;
    const c = t.match(/^\[(\w+)( ancho)?\]\s*(\S+)\s*·\s*(.+?)\s*→\s*(\S+)$/);
    if (c) { if (!ETIQUETA[c[1]]) throw new Error(`chuleta: color desconocido «${c[1]}»`); notas.push({ color: c[1], ancho: !!c[2], icono: c[3], titulo: c[4], destino: c[5], vinetas: [], formulas: [] }); continue; }
    const n = notas[notas.length - 1];
    if (!n) throw new Error(`chuleta: línea antes de la primera nota: ${t}`);
    if (t.startsWith('- ')) n.vinetas.push(t.slice(2));
    else if (t.startsWith('= ')) n.formulas.push(t.slice(2));
    else throw new Error(`chuleta: línea que no entiendo: ${t}`);
  }
  for (const n of notas) {
    if (n.vinetas.length > 4) throw new Error(`chuleta «${n.titulo}»: más de 4 viñetas`);
    for (const v of n.vinetas) if (v.replace(/\*\*[^*]*\*\*/g, 'F').split(/\s+/).length > 14) throw new Error(`chuleta «${n.titulo}»: viñeta demasiado larga: ${v}`);
  }
  return { md: md.replace(m[0], ''), notas };
}

// HTML del mural. op: { titulo, icono(clave) -> svg, inline(md) -> html, etiqueta(nota) -> texto o null, href(nota) -> url }
function html(notas, op) {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const nota = (n, i) => {
    const href = (op.href && op.href(n)) || (/^#|[?]|\/$/.test(n.destino) ? n.destino : n.destino + '/');
    const tag = (op.etiqueta && op.etiqueta(n)) || ETIQUETA[n.color];
    const vin = n.vinetas.length ? `<ul>${n.vinetas.map(v => `<li>${op.inline(v)}</li>`).join('')}</ul>` : '';
    const frm = n.formulas.map(f => `<p class="chu-f">${op.inline(`**${f}**`)}</p>`).join('');
    const enPagina = href.startsWith('#');
    return `<a class="chu-nota chu-${n.color}${n.ancho ? ' chu-ancho' : ''}" href="${esc(href)}" style="--giro:${[-0.6, 0.5, -0.3, 0.7, -0.5, 0.3][i % 6]}deg">
<span class="chu-cinta" aria-hidden="true"></span>
<span class="chu-cab"><span class="chu-ico grid-paper" aria-hidden="true">${op.icono(n.icono)}</span><span class="chu-tit">${esc(n.titulo)}</span></span>
<span class="chu-cuerpo">${vin}${frm}</span>
<span class="chu-pie"><span class="chu-tag">${esc(tag)}</span><span>${enPagina ? 'Ver aquí ↓' : n.destino.startsWith('ejercicios') ? 'Ejercicios →' : 'Ir →'}</span></span>
</a>`;
  };
  return `<section class="chuleta" id="chuleta" aria-labelledby="chuleta-tit">
<header class="chu-top">
<div><p class="eyebrow">Resumen visual</p><h2 id="chuleta-tit">${esc(op.titulo)}, de un vistazo</h2><p class="chu-lead">${esc(op.lead || 'Toda la sección en una pantalla. Pulsa una nota para ir a su apartado.')}</p></div>
<div class="chu-ctl"><button type="button" class="btn chu-repaso" aria-pressed="false" title="Tapa el contenido de las notas: intenta recordarlo y pulsa para comprobar"><span class="chu-sw" aria-hidden="true"></span>Modo repaso</button><button type="button" class="btn chu-imprimir" title="Imprime solo el mural en un A4 apaisado"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h12v6H6zM4 9h16a2 2 0 0 1 2 2v6h-4v5H6v-5H2v-6a2 2 0 0 1 2-2zm4 8v3h8v-5H8zm10-5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>Imprimir</button></div>
</header>
<p class="chu-aviso" hidden>Modo repaso: intenta recordar cada nota antes de destaparla. Un toque la destapa y el segundo te lleva a su página; en la tableta, deja el dedo quieto un instante y deslízalo por las notas, como con el ratón.</p>
<ul class="chu-leyenda" aria-label="Colores">${LEYENDA.filter(([c]) => notas.some(n => n.color === c)).map(([c, t]) => `<li><i class="chu-${c}"></i>${t}</li>`).join('')}</ul>
<div class="chu-mural">
${notas.map(nota).join('\n')}
</div>
</section>
<script>
(function () {
  var s = document.getElementById('chuleta'); if (!s) return;
  var b = s.querySelector('.chu-repaso'), aviso = s.querySelector('.chu-aviso'), mural = s.querySelector('.chu-mural'), notas = [].slice.call(s.querySelectorAll('.chu-nota')), clave = 'chuleta:repaso';
  var enRepaso = function () { return s.classList.contains('repaso'); };
  var marcar = function (clase, n) { notas.forEach(function (m) { m.classList.toggle(clase, m === n); }); };
  function modo(on) {
    s.classList.toggle('repaso', on); b.setAttribute('aria-pressed', String(on)); aviso.hidden = !on;
    marcar('vista', null); marcar('mirando', null);
    try { localStorage.setItem(clave, on ? '1' : '0'); } catch (e) {}
  }
  b.addEventListener('click', function () { modo(!enRepaso()); });
  try { if (localStorage.getItem(clave) === '1') modo(true); } catch (e) {}
  // Clic o toque: la primera vez destapa esa nota (y tapa la que estuviera abierta); la segunda, navega
  var sinClic = false;
  notas.forEach(function (n) {
    n.addEventListener('click', function (e) {
      if (!enRepaso()) return;
      if (sinClic) { e.preventDefault(); return; }
      if (!n.classList.contains('vista')) { e.preventDefault(); marcar('vista', n); }
    });
  });
  mural.addEventListener('click', function (e) { if (enRepaso() && !e.target.closest('.chu-nota')) marcar('vista', null); });
  // Pantalla táctil: dejar el dedo quieto un momento y deslizarlo destapa la nota que hay debajo, como el ratón;
  // al soltar se vuelve a tapar. Un deslizamiento rápido sigue moviendo la página.
  var t0 = null;
  var bajo = function (x, y) { var el = document.elementFromPoint(x, y); return el && el.closest ? el.closest('.chu-nota') : null; };
  mural.addEventListener('touchstart', function (e) {
    if (!enRepaso() || e.touches.length !== 1) return;
    var t = e.touches[0];
    t0 = { x: t.clientX, y: t.clientY, mira: false, movido: false };
    t0.reloj = setTimeout(function () { if (t0 && !t0.movido) { t0.mira = true; s.classList.add('deslizando'); marcar('vista', null); marcar('mirando', bajo(t0.x, t0.y)); } }, 160);
  }, { passive: true });
  mural.addEventListener('touchmove', function (e) {
    if (!t0) return;
    var t = e.touches[0];
    if (t0.mira) { if (e.cancelable) e.preventDefault(); marcar('mirando', bajo(t.clientX, t.clientY)); return; }
    if (Math.abs(t.clientX - t0.x) > 8 || Math.abs(t.clientY - t0.y) > 8) { t0.movido = true; clearTimeout(t0.reloj); }
  }, { passive: false });
  var fin = function () {
    if (!t0) return;
    clearTimeout(t0.reloj);
    if (t0.mira) { marcar('mirando', null); s.classList.remove('deslizando'); sinClic = true; setTimeout(function () { sinClic = false; }, 450); }
    t0 = null;
  };
  mural.addEventListener('touchend', fin); mural.addEventListener('touchcancel', fin);
  s.querySelector('.chu-imprimir').addEventListener('click', function () {
    var st = document.createElement('style'); st.textContent = '@page{size:A4 landscape;margin:9mm}';
    document.head.appendChild(st); document.body.classList.add('solo-chuleta');
    var fin = function () { document.body.classList.remove('solo-chuleta'); st.remove(); window.removeEventListener('afterprint', fin); };
    window.addEventListener('afterprint', fin); window.print(); setTimeout(fin, 1500);
  });
})();
</script>`;
}

const CSS = `
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.chu-nota,.chu-cuerpo{transition:none!important}}
.chuleta{--chu-amarillo:var(--c-v);--chu-azul:var(--c-p);--chu-verde:var(--c-n);--chu-rojo:var(--c-fr);--chu-violeta:var(--c-a);
  margin:18px 0 26px;padding:18px 18px 20px;border:1px solid var(--rule);border-radius:16px;
  background-color:var(--paper);background-image:radial-gradient(color-mix(in srgb,var(--ink-2) 28%,transparent) 1.1px,transparent 1.3px);background-size:18px 18px;scroll-margin-top:12px}
.chu-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px 20px;padding-bottom:12px;margin-bottom:12px;border-bottom:2px dashed var(--rule)}
.chu-top h2{font-size:1.35rem}
.chu-lead{margin:4px 0 0;color:var(--ink-2);font-size:14.5px}
.chu-ctl{display:flex;gap:8px;flex-wrap:wrap}
.chu-sw{width:30px;height:18px;border-radius:999px;background:var(--rule);position:relative;transition:background .2s}
.chu-sw::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--sheet);box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform .2s}
.chu-repaso[aria-pressed="true"]{border-color:var(--ink)}
.chu-repaso[aria-pressed="true"] .chu-sw{background:var(--c-n)}
.chu-repaso[aria-pressed="true"] .chu-sw::after{transform:translateX(12px)}
.chu-aviso{margin:0 0 10px;font-size:14px;font-weight:700;color:var(--c-n)}
.chu-leyenda{list-style:none;display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 14px;padding:0;font-size:13px;color:var(--ink-2)}
.chu-leyenda li{display:inline-flex;align-items:center;gap:6px}
.chu-leyenda i{width:13px;height:13px;border-radius:4px;display:inline-block;background:color-mix(in srgb,var(--chu-c) 22%,var(--sheet));border:1.5px solid var(--chu-c)}
.chu-amarillo{--chu-c:var(--chu-amarillo)} .chu-azul{--chu-c:var(--chu-azul)} .chu-verde{--chu-c:var(--chu-verde)} .chu-rojo{--chu-c:var(--chu-rojo)} .chu-violeta{--chu-c:var(--chu-violeta)}
.chu-mural{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;grid-auto-flow:dense;align-items:stretch}
/* ancho antes de los @media para que en una columna no ocupe dos */
.chu-ancho{grid-column:span 2}
@media (max-width:1050px){.chu-mural{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:780px){.chu-mural{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:520px){.chu-mural{grid-template-columns:minmax(0,1fr)}.chuleta{padding:14px 12px 16px}.chu-ancho{grid-column:auto}}
.chu-nota{position:relative;display:flex;flex-direction:column;gap:8px;min-width:0;padding:16px 14px 10px;border-radius:12px;color:var(--ink);text-decoration:none;
  background:color-mix(in srgb,var(--chu-c) 11%,var(--sheet));border:1px solid color-mix(in srgb,var(--chu-c) 30%,var(--rule));border-top:5px solid var(--chu-c);
  box-shadow:0 1px 0 rgba(23,32,44,.04),0 6px 14px -6px rgba(23,32,44,.22);transform:rotate(var(--giro,0deg));transition:transform .18s ease,box-shadow .18s ease}
.chu-nota:hover,.chu-nota:focus-visible{transform:translateY(-3px) rotate(.5deg);box-shadow:0 14px 26px -10px rgba(23,32,44,.35);z-index:1}
.chu-cinta{position:absolute;top:-13px;left:50%;width:62px;height:20px;transform:translateX(-50%) rotate(-3deg);border-radius:2px;
  background:color-mix(in srgb,var(--sheet) 55%,transparent);border:1px solid color-mix(in srgb,var(--ink-2) 18%,transparent);backdrop-filter:blur(1px)}
.chu-cab{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:10px}
.chu-ico{width:42px;height:32px;border-radius:7px;border:1px solid var(--rule);overflow:hidden;flex:none}
.chu-ico .ico{width:100%;height:100%}
.chu-tit{font-family:var(--f-display);font-weight:700;font-size:1rem;line-height:1.2;text-wrap:balance}
.chu-tag{font-size:11px;font-weight:700;letter-spacing:.02em;padding:2px 8px;border-radius:999px;color:var(--chu-c);background:color-mix(in srgb,var(--sheet) 75%,transparent);border:1px solid color-mix(in srgb,var(--chu-c) 35%,transparent);white-space:nowrap}
.chu-cuerpo{display:block;font-size:14.5px;line-height:1.42;transition:filter .2s ease,opacity .2s ease}
.chu-cuerpo ul{margin:0;padding-left:17px}
.chu-cuerpo li{margin:0 0 4px}
.chu-cuerpo li::marker{color:var(--chu-c)}
.chu-f{margin:8px 0 0;padding:6px 9px;border-radius:8px;background:color-mix(in srgb,var(--sheet) 80%,transparent);border:1px dashed color-mix(in srgb,var(--chu-c) 40%,var(--rule));overflow-x:auto;text-align:center}
.chu-f strong{font-weight:600}
.chu-pie{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:7px;border-top:1px dashed color-mix(in srgb,var(--chu-c) 35%,var(--rule));font-size:12.5px;font-weight:700;color:var(--chu-c)}
.chuleta.repaso .chu-cuerpo{filter:blur(6px);opacity:.5;user-select:none}
.chuleta.repaso .chu-nota{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
.chuleta.repaso .chu-nota:hover .chu-cuerpo,.chuleta.repaso .chu-nota:focus-visible .chu-cuerpo,.chuleta.repaso .chu-nota.vista .chu-cuerpo,.chuleta.repaso .chu-nota.mirando .chu-cuerpo{filter:none;opacity:1}
.chuleta.repaso .chu-nota.mirando{transform:translateY(-4px) rotate(.5deg) scale(1.02);box-shadow:0 16px 30px -10px rgba(23,32,44,.4);z-index:2}
.chuleta.deslizando .chu-nota{transition:transform .1s ease,box-shadow .1s ease}
@media (hover:none){.chuleta.repaso .chu-nota:hover .chu-cuerpo{filter:blur(6px);opacity:.5}.chuleta.repaso .chu-nota.vista .chu-cuerpo,.chuleta.repaso .chu-nota.mirando .chu-cuerpo{filter:none;opacity:1}}
@media print{
  .chuleta{break-inside:avoid}
  body.solo-chuleta .page>*:not(.chuleta){display:none!important}
  body.solo-chuleta{background:#fff}
  body.solo-chuleta .page{padding:0;max-width:none}
  body.solo-chuleta .chuleta{margin:0;padding:0;border:0;background:none}
  body.solo-chuleta .chu-ctl,body.solo-chuleta .chu-aviso,body.solo-chuleta .chu-pie,body.solo-chuleta .chu-cinta,body.solo-chuleta .chu-lead,body.solo-chuleta .chu-leyenda{display:none!important}
  body.solo-chuleta .chu-top{padding-bottom:6px;margin-bottom:10px}
  body.solo-chuleta .chu-mural{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
  body.solo-chuleta .chu-ancho{grid-column:span 2}
  body.solo-chuleta .chu-nota{transform:none;box-shadow:none;break-inside:avoid;padding:9px 10px 8px;gap:5px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body.solo-chuleta .chu-cuerpo{filter:none!important;opacity:1!important;font-size:11.5px}
  body.solo-chuleta .chu-tit{font-size:12.5px}
  body.solo-chuleta .chu-ico{width:30px;height:23px}
}
`;

module.exports = { extraer, html, CSS, ETIQUETA };
