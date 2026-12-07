/* BI Ciencias · Matemáticas, Tema 3 (números complejos, polinomios y sistemas): simuladores.
   Se montan en .widget[data-w][data-cfg] y dibujan con assets/mates/figuras.js (window.MatesFig).
   Tipos: argand, potenciasi, operacion, raicesn, parabola, sistema2.
   En Node, require('./complejos.js') da { polar, raices, clasificar } para comprobar resultados. */
(function (root) {
  'use strict';
  const R = Math.PI / 180;
  const fmt = (x, d = 2) => { if (!isFinite(x)) return '—'; if (Math.abs(x) < 1e-10) x = 0; const r = Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : String(+x.toFixed(d)); return r.replace('.', ',').replace('-', '−'); };
  const bin = (a, b, d = 2) => { if (Math.abs(b) < 1e-10) return fmt(a, d); const bb = Math.abs(b), bs = Math.abs(bb - 1) < 1e-10 ? '' : fmt(bb, d); if (Math.abs(a) < 1e-10) return `${b < 0 ? '−' : ''}${bs}i`; return `${fmt(a, d)} ${b < 0 ? '−' : '+'} ${bs}i`; };
  // argumento en grados en [0, 360)
  const polar = (a, b) => ({ r: Math.hypot(a, b), t: ((Math.atan2(b, a) / R) + 360) % 360 });
  const raices = (r, t, n) => Array.from({ length: n }, (_, k) => ({ r: Math.pow(r, 1 / n), t: (t + 360 * k) / n }));
  // sistema a1x + b1y = c1, a2x + b2y = c2
  function clasificar(a1, b1, c1, a2, b2, c2) {
    const D = a1 * b2 - a2 * b1;
    if (Math.abs(D) > 1e-12) return { tipo: 'SCD', x: (c1 * b2 - c2 * b1) / D, y: (a1 * c2 - a2 * c1) / D };
    const prop = Math.abs(a1 * c2 - a2 * c1) < 1e-12 && Math.abs(b1 * c2 - b2 * c1) < 1e-12;
    return { tipo: prop ? 'SCI' : 'SI' };
  }
  if (typeof document === 'undefined') { if (typeof module !== 'undefined') module.exports = { polar, raices, clasificar, bin }; return; }

  const W = {}, fig = (t, p) => root.MatesFig ? root.MatesFig.figura(t, p) : '';
  const desl = (id, txt, min, max, paso, v, suf = '') => `<label>${txt} <input type="range" data-k="${id}" min="${min}" max="${max}" step="${paso}" value="${v}"><output data-o="${id}"></output>${suf}</label>`;
  function enlazar(el, e, pintar) {
    el.querySelectorAll('input[data-k]').forEach(i => i.addEventListener('input', () => { e[i.dataset.k] = i.type === 'checkbox' ? i.checked : +i.value; act(); }));
    const act = () => { el.querySelectorAll('output[data-o]').forEach(o => { o.textContent = fmt(e[o.dataset.o]); }); pintar(); };
    return act;
  }

  W.argand = (el, cfg) => {
    const e = { a: cfg.a ?? 3, b: cfg.b ?? 2, conj: cfg.conj ?? true };
    el.innerHTML = `<p class="w-tit">Un complejo en el plano de Argand</p><div class="w-ctl">${desl('a', 'Parte real a', -5, 5, 0.5, e.a)}${desl('b', 'Parte imaginaria b', -5, 5, 0.5, e.b)}<label><input type="checkbox" data-k="conj"${e.conj ? ' checked' : ''}> Conjugado y opuesto</label></div><div class="fig-host"></div><div class="w-out" aria-live="polite"></div>`;
    const pintar = () => {
      const { a, b } = e, P = polar(a, b), z = [{ p: [a, b], t: `z = ${bin(a, b)}` }];
      if (e.conj) z.push({ p: [a, -b], t: 'z̄', k: 'fr' }, { p: [-a, -b], t: '−z', k: 'n' });
      el.querySelector('.fig-host').innerHTML = fig('argand', { lim: 6, z: a || b ? z : [], arg: a || b ? 0 : undefined, etqArg: `${fmt(P.t, 1)}°` });
      const q = !a && !b ? 'origen' : !b ? 'eje real' : !a ? 'eje imaginario' : `cuadrante ${a > 0 ? (b > 0 ? 'I' : 'IV') : (b > 0 ? 'II' : 'III')}`;
      el.querySelector('.w-out').innerHTML = !a && !b ? '<p>z = 0 no tiene argumento.</p>' : `<ul>
<li>Binómica: <strong>z = ${bin(a, b)}</strong> · Re(z) = ${fmt(a)}, Im(z) = ${fmt(b)} · ${q}</li>
<li>Conjugado z̄ = ${bin(a, -b)} · opuesto −z = ${bin(-a, -b)}</li>
<li>Módulo |z| = √(${fmt(a)}² + ${fmt(b)}²) = <strong>${fmt(P.r, 3)}</strong> · argumento <strong>${fmt(P.t, 2)}°</strong> = ${fmt(P.t * R, 4)} rad</li>
<li>Polar ${fmt(P.r, 3)}<sub>${fmt(P.t, 2)}°</sub> · trigonométrica ${fmt(P.r, 3)}(cos ${fmt(P.t, 2)}° + i sen ${fmt(P.t, 2)}°) · exponencial ${fmt(P.r, 3)}e<sup>${fmt(P.t * R, 3)}i</sup></li>
<li>z·z̄ = |z|² = ${fmt(a * a + b * b)}</li></ul>`;
    };
    enlazar(el, e, pintar)();
  };

  W.potenciasi = (el, cfg) => {
    const e = { n: cfg.n ?? 7 };
    el.innerHTML = `<p class="w-tit">Potencias de i: cada vez se gira 90°</p><div class="w-ctl">${desl('n', 'Exponente n', -12, 40, 1, e.n)}</div><div class="fig-host"></div><p class="w-out" aria-live="polite"></p>`;
    const V = [[1, 0, '1'], [0, 1, 'i'], [-1, 0, '−1'], [0, -1, '−i']];
    const pintar = () => {
      const r = ((e.n % 4) + 4) % 4, v = V[r];
      el.querySelector('.fig-host').innerHTML = fig('argand', { lim: 1.6, ticks: 0, rejilla: false, circ: [{ r: 1 }], z: V.map((w, k) => ({ p: [w[0], w[1]], t: w[2], k: k === r ? 'fr' : 'eje', vec: k === r })), ancho: 300, alto: 280 });
      el.querySelector('.w-out').innerHTML = `${e.n} = 4·${Math.floor(e.n / 4)} + ${r} ⟹ i<sup>${e.n}</sup> = i<sup>${r}</sup> = <strong>${v[2]}</strong>. Solo importa el resto al dividir entre 4${e.n < 0 ? ' (con exponente negativo, el resto se toma entre 0 y 3)' : ''}.`;
    };
    enlazar(el, e, pintar)();
  };

  W.operacion = (el, cfg) => {
    const e = { a: cfg.a ?? 3, b: cfg.b ?? 1, c: cfg.c ?? 1, d: cfg.d ?? 2, op: cfg.op || 'suma' };
    el.innerHTML = `<p class="w-tit">Sumar y multiplicar en el plano</p><div class="w-ctl chips">${['suma', 'producto', 'cociente'].map(o => `<button type="button" class="btn" data-op="${o}" aria-pressed="${o === e.op}">${o}</button>`).join('')}</div><div class="w-ctl">${desl('a', 'z₁: a', -4, 4, 0.5, e.a)}${desl('b', 'b', -4, 4, 0.5, e.b)}</div><div class="w-ctl">${desl('c', 'z₂: c', -4, 4, 0.5, e.c)}${desl('d', 'd', -4, 4, 0.5, e.d)}</div><div class="fig-host"></div><p class="w-out" aria-live="polite"></p>`;
    const pintar = () => {
      const { a, b, c, d } = e, z1 = [a, b], z2 = [c, d], P1 = polar(a, b), P2 = polar(c, d);
      let res, txt;
      if (e.op === 'suma') { res = [a + c, b + d]; txt = `z₁ + z₂ = (${fmt(a)} + ${fmt(c)}) + (${fmt(b)} + ${fmt(d)})i = <strong>${bin(...res)}</strong>: es la diagonal del paralelogramo, como al sumar vectores.`; }
      else if (e.op === 'producto') { res = [a * c - b * d, a * d + b * c]; txt = `z₁·z₂ = <strong>${bin(...res)}</strong>. En polar: módulos ${fmt(P1.r)}·${fmt(P2.r)} = ${fmt(P1.r * P2.r)} y argumentos ${fmt(P1.t, 1)}° + ${fmt(P2.t, 1)}° = ${fmt((P1.t + P2.t) % 360, 1)}°: z₁ se estira y gira lo que marca z₂.`; }
      else { const m = c * c + d * d; res = m ? [(a * c + b * d) / m, (b * c - a * d) / m] : [NaN, NaN]; txt = m ? `z₁/z₂ = <strong>${bin(...res)}</strong>. En polar: módulos ${fmt(P1.r)}/${fmt(P2.r)} y argumentos ${fmt(P1.t, 1)}° − ${fmt(P2.t, 1)}°: se gira hacia atrás.` : 'No se puede dividir entre 0.'; }
      const lim = Math.max(4, Math.ceil(Math.max(...[...z1, ...z2, ...res].filter(isFinite).map(Math.abs)) + 1));
      const z = [{ p: z1, t: 'z₁' }, { p: z2, t: 'z₂', k: 'n' }]; if (isFinite(res[0])) z.push({ p: res, t: e.op === 'suma' ? 'z₁ + z₂' : e.op === 'producto' ? 'z₁·z₂' : 'z₁/z₂', k: 'fr' });
      el.querySelector('.fig-host').innerHTML = fig('argand', Object.assign({ lim, z, ticks: lim > 8 ? 2 : 1 }, e.op === 'suma' ? { paral: [0, 1] } : {}));
      el.querySelector('.w-out').innerHTML = txt;
    };
    el.querySelectorAll('[data-op]').forEach(bt => bt.onclick = () => { e.op = bt.dataset.op; el.querySelectorAll('[data-op]').forEach(x => x.setAttribute('aria-pressed', x === bt)); pintar(); });
    enlazar(el, e, pintar)();
  };

  W.raicesn = (el, cfg) => {
    const e = { r: cfg.r ?? 8, t: cfg.t ?? 90, n: cfg.n ?? 3 };
    el.innerHTML = `<p class="w-tit">Raíces n-ésimas de r<sub>θ</sub>: un polígono regular</p><div class="w-ctl">${desl('r', 'r', 1, 64, 1, e.r)}${desl('t', 'θ', 0, 359, 1, e.t, '°')}${desl('n', 'n', 2, 8, 1, e.n)}</div><div class="fig-host"></div><div class="w-out" aria-live="polite"></div>`;
    const pintar = () => {
      const W_ = raices(e.r, e.t, e.n), m = W_[0].r, lim = Math.max(1.5, Math.ceil(m * 1.4));
      el.querySelector('.fig-host').innerHTML = fig('argand', { lim, ticks: lim > 6 ? 2 : 1, circ: [{ r: m }], z: W_.map((w, k) => ({ p: [w.r * Math.cos(w.t * R), w.r * Math.sin(w.t * R)], t: `w${k}`, vec: k === 0 })), pol: e.n > 2 ? W_.map((_, k) => k) : undefined, seg: e.n === 2 ? [[0, 1, { k: 'p' }]] : [] });
      el.querySelector('.w-out').innerHTML = `<p>Módulo: <sup>${e.n}</sup>√${fmt(e.r)} = <strong>${fmt(m, 4)}</strong> · ángulos (${e.t}° + 360°k)/${e.n}, separados ${fmt(360 / e.n, 2)}°:</p><p>${W_.map((w, k) => `w<sub>${k}</sub> = ${fmt(m, 3)}<sub>${fmt(w.t, 2)}°</sub> = ${bin(w.r * Math.cos(w.t * R), w.r * Math.sin(w.t * R), 3)}`).join('<br>')}</p>`;
    };
    enlazar(el, e, pintar)();
  };

  W.parabola = (el, cfg) => {
    const e = { a: cfg.a ?? 1, b: cfg.b ?? -4, c: cfg.c ?? 13 };
    el.innerHTML = `<p class="w-tit">ax² + bx + c = 0: discriminante y raíces</p><div class="w-ctl">${desl('a', 'a', -3, 3, 0.5, e.a)}${desl('b', 'b', -8, 8, 1, e.b)}${desl('c', 'c', -10, 15, 1, e.c)}</div><div class="fig-host"></div><div class="w-out" aria-live="polite"></div>`;
    const pintar = () => {
      const { a, b, c } = e, out = el.querySelector('.w-out'), host = el.querySelector('.fig-host');
      if (!a) { host.innerHTML = ''; out.innerHTML = '<p>Con a = 0 no es de segundo grado.</p>'; return; }
      const D = b * b - 4 * a * c, xv = -b / (2 * a), yv = a * xv * xv + b * xv + c;
      const xs = D >= 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)] : [];
      const half = Math.max(3, ...xs.map(x => Math.abs(x - xv) + 1.5)), x0 = xv - half, x1 = xv + half, fy = x => a * x * x + b * x + c;
      const y0 = Math.min(-2, yv - 1, fy(x0)), y1 = Math.max(2, yv + 1, fy(x0)), ky = Math.max(1, (y1 - y0) / (1.1 * (x1 - x0)));
      const g = fig('geo', { ejes: { x: [x0, x1], y: [y0, y1], ky }, pts: Object.fromEntries(xs.map((x, i) => ['r' + i, [x, 0]]).concat([['V', [xv, yv]]])), el: [['curva', `${a}*x*x+${b}*x+${c}`, x0, x1, { k: 'p' }], ...xs.map((x, i) => ['pt', 'r' + i, i ? 'ne' : 'no', fmt(x, 2)]), ['pt', 'V', yv >= 0 ? 'n' : 's', 'vértice']], ancho: 320, alto: 260 });
      const zs = D < 0 ? [{ p: [xv, Math.sqrt(-D) / (2 * Math.abs(a))], t: bin(xv, Math.sqrt(-D) / (2 * Math.abs(a))) }, { p: [xv, -Math.sqrt(-D) / (2 * Math.abs(a))], t: bin(xv, -Math.sqrt(-D) / (2 * Math.abs(a))), k: 'fr' }] : xs.map((x, i) => ({ p: [x, 0], t: fmt(x, 2), k: i ? 'fr' : 'p' }));
      const lim = Math.max(3, Math.ceil(Math.max(...zs.map(z => Math.max(Math.abs(z.p[0]), Math.abs(z.p[1])))) + 1));
      host.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px">${g}${fig('argand', { lim, z: zs.map(z => Object.assign({ vec: false }, z)), ticks: lim > 8 ? 2 : 1, ancho: 300, alto: 260 })}</div>`;
      out.innerHTML = `<p>Δ = b² − 4ac = ${b < 0 ? `(${fmt(b)})` : fmt(b)}² − 4·${fmt(a)}·${c < 0 ? `(${fmt(c)})` : fmt(c)} = <strong>${fmt(D)}</strong>: ${D > 0 ? 'dos raíces reales (la parábola corta al eje X dos veces).' : D === 0 ? 'una raíz real doble (la parábola toca el eje X).' : `ninguna raíz real: la parábola no corta al eje X. Las raíces son complejas conjugadas: x = (${fmt(-b)} ± √(${fmt(D)}))/${fmt(2 * a)} = <strong>${bin(xv, Math.sqrt(-D) / (2 * Math.abs(a)))}</strong> y <strong>${bin(xv, -Math.sqrt(-D) / (2 * Math.abs(a)))}</strong>.`}</p>`;
    };
    enlazar(el, e, pintar)();
  };

  W.sistema2 = (el, cfg) => {
    const e = { a1: 2, b1: 1, c1: 5, a2: 1, b2: -1, c2: 1, ...cfg };
    const caja = (k, v) => `<input type="number" data-t="${k}" value="${v}" step="1" style="width:4.2em">`;
    el.innerHTML = `<p class="w-tit">Un sistema 2 × 2 son dos rectas</p><div class="w-ctl"><span>${caja('a1', e.a1)} x + ${caja('b1', e.b1)} y = ${caja('c1', e.c1)}</span></div><div class="w-ctl"><span>${caja('a2', e.a2)} x + ${caja('b2', e.b2)} y = ${caja('c2', e.c2)}</span></div><div class="fig-host"></div><p class="w-out" aria-live="polite"></p>`;
    const recta = (a, b, c, k) => b ? ['recta', -a / b, c / b, { k }] : a ? ['recta', 'v', c / a, { k }] : null;
    const pintar = () => {
      const C = clasificar(e.a1, e.b1, e.c1, e.a2, e.b2, e.c2), lim = C.tipo === 'SCD' ? Math.max(6, Math.ceil(Math.max(Math.abs(C.x), Math.abs(C.y)) + 2)) : 6;
      const els = [recta(e.a1, e.b1, e.c1, 'p'), recta(e.a2, e.b2, e.c2, C.tipo === 'SCI' ? 'fr' : 'n')].filter(Boolean);
      if (C.tipo === 'SCI') els[1][3].dash = true;
      el.querySelector('.fig-host').innerHTML = fig('geo', { ejes: { x: [-lim, lim], y: [-lim, lim], rejilla: true }, pts: C.tipo === 'SCD' ? { P: [C.x, C.y] } : {}, el: [...els, ...(C.tipo === 'SCD' ? [['pt', 'P', 'ne', `(${fmt(C.x)}, ${fmt(C.y)})`]] : [])], ancho: 340, alto: 320 });
      el.querySelector('.w-out').innerHTML = { SCD: `<strong>Compatible determinado</strong>: las rectas se cortan en un punto, x = ${fmt(C.x, 3)}, y = ${fmt(C.y, 3)}.`, SCI: '<strong>Compatible indeterminado</strong>: las dos ecuaciones son la misma recta (proporcionales), infinitas soluciones.', SI: '<strong>Incompatible</strong>: las rectas son paralelas (coeficientes proporcionales, término independiente no), ninguna solución.' }[C.tipo];
    };
    el.querySelectorAll('[data-t]').forEach(i => i.addEventListener('input', () => { e[i.dataset.t] = +i.value || 0; pintar(); }));
    pintar();
  };

  const montar = () => document.querySelectorAll('.widget[data-w]').forEach(el => {
    const f = W[el.dataset.w]; if (!f) return;
    let cfg = {}; try { cfg = JSON.parse(el.dataset.cfg || '{}'); } catch (_) { /* vacío */ }
    try { f(el, cfg); } catch (err) { el.innerHTML = '<p class="w-msg">No se ha podido cargar el simulador.</p>'; if (root.console) console.error(err); }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})(typeof window !== 'undefined' ? window : globalThis);
