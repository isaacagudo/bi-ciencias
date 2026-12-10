/* BI Ciencias · patrones del Tema 3 de Matemáticas (Números complejos, polinomios y sistemas) para el generador de exámenes.
   Un «tema» del generador por sección (0 a 6). Las soluciones llevan su figura (assets/mates/figuras.js: argand, matriz,
   ruffini, geo) y las fórmulas en TeX compuestas con KaTeX. En val van los números para comprobarlos en Node. */
(function (root) {
  'use strict';
  const X = root.FisicaExamen || (typeof require !== 'undefined' ? require('./generador.js') : null);
  const K = root.katex || (typeof require !== 'undefined' ? require('../katex/katex.min.js') : null);
  const F = root.MatesFig || (typeof require !== 'undefined' ? require('../mates/figuras.js') : null);
  const m = s => K.renderToString(String(s), { throwOnError: false, output: 'htmlAndMathml' });
  const eq = s => `<p class="eq">${m('\\displaystyle ' + s)}</p>`;
  const P = s => `<p>${s}</p>`;
  const sub = s => `<p class="sub"><strong>${s}</strong></p>`;
  const por = (q, s) => `<blockquote class="why"><p><strong>¿Por qué ${q}?</strong> ${s}</p></blockquote>`;
  const met = s => `<p><strong>Qué hacer.</strong> ${s}</p>`;
  const comp = s => `<p><strong>Comprobación:</strong> ${s}</p>`;
  const fig = (t, p, pie) => F.figura(t, p, pie || '');
  const res = (...xs) => xs.join(' · ');
  const R = Math.PI / 180;
  const n = (x, d = 3) => { const r = +x.toFixed(d); return (Object.is(r, -0) ? 0 : r).toString().replace('.', '{,}'); };   // para TeX
  const t = (x, d = 3) => n(x, d).replace('{,}', ',').replace('-', '−');                                                    // para texto
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const fr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`; };
  const near = (a, b, e = 1e-9) => Math.abs(a - b) < e;
  // un número real «bonito» en TeX: entero, p/q, (p/q)√k con k = 2, 3, 6
  function ex(v) {
    if (near(v, 0)) return '0';
    for (const k of [1, 2, 3, 6]) for (const q of [1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 13, 16, 25, 27]) {
      const p = v * q / Math.sqrt(k);
      if (near(p, Math.round(p), 1e-7) && Math.abs(Math.round(p)) < 100000) {
        const pp = Math.round(p), g = gcd(pp, q), a = pp / g, b = q / g, s = a < 0 ? '-' : '', A = Math.abs(a);
        if (k === 1) return b === 1 ? `${a}` : `${s}\\frac{${A}}{${b}}`;
        const raiz = `\\sqrt{${k}}`;
        return b === 1 ? `${s}${A === 1 ? '' : A}${raiz}` : `${s}\\frac{${A === 1 ? '' : A}${raiz}}{${b}}`;
      }
    }
    return n(v, 3);
  }
  // a + bi en TeX
  const cbin = (a, b) => {
    const A = ex(a), B = ex(Math.abs(b));
    if (near(b, 0)) return A;
    const Bi = B === '1' ? 'i' : /frac/.test(B) ? `${B}\\,i` : /sqrt/.test(B) ? `${B}\\,i` : `${B}i`;
    if (near(a, 0)) return `${b < 0 ? '-' : ''}${Bi}`;
    return `${A} ${b < 0 ? '-' : '+'} ${Bi}`;
  };
  const cbinT = (a, b) => `${t(a)} ${b < 0 ? '−' : '+'} ${t(Math.abs(b))}i`;   // binómica aproximada en texto
  const pol = (r, th) => `${r}_{${th}^\\circ}`;
  const red = a => ((a % 360) + 360) % 360;
  const NOT = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
  const cuad = (a, b) => near(b, 0) ? (a > 0 ? 'en el eje real positivo' : 'en el eje real negativo') : near(a, 0) ? (b > 0 ? 'en el eje imaginario positivo' : 'en el eje imaginario negativo') : `en el ${a > 0 ? (b > 0 ? 'primer' : 'cuarto') : (b > 0 ? 'segundo' : 'tercer')} cuadrante`;
  const lim = (...zs) => Math.max(2, Math.ceil(Math.max(...zs.flat().map(Math.abs)) * 1.15 + 0.5));
  const poli = cs => {   // coeficientes de mayor a menor grado -> TeX
    const g = cs.length - 1; let s = '';
    cs.forEach((c, i) => { if (!c) return; const e = g - i, A = Math.abs(c), co = A === 1 && e ? '' : `${A}`, x = e === 0 ? '' : e === 1 ? 'x' : `x^{${e}}`;
      s += (s ? (c < 0 ? ' - ' : ' + ') : (c < 0 ? '-' : '')) + co + x; });
    return s || '0';
  };
  // ángulos múltiplos de π/6 (k·π/6) para la forma exponencial
  const ang = k => { if (!k) return '0'; const g = gcd(k, 6), p = k / g, q = 6 / g, A = Math.abs(p), num = `${A === 1 ? '' : A}\\pi`; return `${p < 0 ? '-' : ''}${q === 1 ? num : `${num}/${q}`}`; };
  const rk = k => { let x = ((k % 12) + 12) % 12; if (x > 6) x -= 12; return x; };   // argumento en (−π, π]
  const expo = (rr, k, rt) => { const R0 = rt || ex(rr), RT = /frac/.test(R0) ? `\\left(${R0}\\right)` : R0; if (!k) return `${RT}`; return `${RT === '1' ? '' : RT}e^{${k < 0 ? '-' : ''}i${ang(Math.abs(k))}}`; };
  const ev = (cs, x) => cs.reduce((acc, c) => acc * x + c, 0);
  const ruf = (cs, a) => { const b = [cs[0]]; for (let i = 1; i < cs.length; i++) b.push(cs[i] + a * b[i - 1]); return { q: b.slice(0, -1), r: b[b.length - 1] }; };

  // ================================================================ 0 · Repaso previo
  const repaso = [
    {
      id: 'cuadratica', titulo: 'Ecuación de segundo grado',
      datos(r) { const a = r.pick([1, 1, 2, 3]), p = r.int(-6, 6), q = r.int(-6, 6); if (p === q && r.pick([0, 1])) return null; return { a, p, q }; },
      enunciado: d => `Resuelve ${m(`${poli([d.a, -d.a * (d.p + d.q), d.a * d.p * d.q])} = 0`)}, con la fórmula o factorizando, y comprueba con la suma y el producto de las raíces.`,
      solucion(d) {
        const A = d.a, B = -d.a * (d.p + d.q), C = d.a * d.p * d.q, D = B * B - 4 * A * C, raices = [...new Set([d.p, d.q])].sort((x, y) => x - y);
        const pasos = met('Calcula Δ = b² − 4ac y aplica la fórmula; si se ve, factoriza.') +
          fig('geo', { ejes: { x: [Math.min(d.p, d.q) - 2, Math.max(d.p, d.q) + 2], y: [-Math.max(4, Math.abs(D / (4 * A)) + 1), 8], ky: Math.max(1, (D / (4 * A) + 9) / 10) }, pts: Object.fromEntries(raices.map((x, i) => ['r' + i, [x, 0]])), el: [['curva', `${A}*x*x+${B}*x+${C}`, Math.min(d.p, d.q) - 2, Math.max(d.p, d.q) + 2, { k: 'p' }], ...raices.map((x, i) => ['pt', 'r' + i, i ? 'ne' : 'no', String(x).replace('-', '−')])], alto: 240, ancho: 340 }, 'Las soluciones son los cortes de la parábola con el eje X.') +
          eq(`\\Delta = ${B < 0 ? `(${B})` : B}^2 - 4\\cdot ${A}\\cdot ${C < 0 ? `(${C})` : C} = ${D}`) +
          eq(`x = \\frac{${-B} \\pm \\sqrt{${D}}}{${2 * A}}`) +
          P(D === 0 ? `Raíz doble: <strong>x = ${t(d.p)}</strong>.` : `<strong>x = ${t(raices[0])}</strong> y <strong>x = ${t(raices[1])}</strong>.`) +
          eq(`${poli([A, B, C])} = ${A === 1 ? '' : A}(x ${d.p < 0 ? '+' : '-'} ${Math.abs(d.p)})(x ${d.q < 0 ? '+' : '-'} ${Math.abs(d.q)})`) +
          comp(`suma ${t(d.p + d.q)} = −b/a y producto ${t(d.p * d.q)} = c/a.`);
        return { resultado: raices.length === 1 ? `x = ${t(d.p)} (doble)` : res(`x = ${t(raices[0])}`, `x = ${t(raices[1])}`), pasos, val: { raices, A, B, C } };
      },
    },
    {
      id: 'discriminante', titulo: 'El discriminante con un parámetro',
      datos(r) { const tipo = r.pick(['doble', 'ninguna', 'dos']); return { s: r.int(1, 6), sig: tipo === 'dos' ? r.pick([1, 1, -1]) : 1, tipo }; },
      enunciado: d => `¿Para qué valores de k la ecuación ${m(`x^2 + kx ${d.sig > 0 ? '+' : '-'} ${d.s * d.s} = 0`)} tiene ${{ doble: 'una raíz doble', ninguna: 'ninguna solución real', dos: 'dos soluciones reales distintas' }[d.tipo]}?`,
      solucion(d) {
        const c = d.sig * d.s * d.s, s2 = 2 * d.s;
        let resu, pasos = met('Plantea la condición sobre Δ = k² − 4c.') + eq(`\\Delta = k^2 - 4\\cdot ${c < 0 ? `(${c})` : c} = k^2 ${c < 0 ? '+' : '-'} ${Math.abs(4 * c)}`);
        if (c < 0) { resu = d.tipo === 'dos' ? 'todo k ∈ ℝ' : 'ningún k'; pasos += P(`Como c < 0, <strong>Δ = k² + ${-4 * c} > 0</strong> siempre: hay dos soluciones reales para todo k.`); }
        else if (d.tipo === 'doble') { resu = `k = ±${s2}`; pasos += eq(`k^2 - ${4 * c} = 0 \\Rightarrow k = \\pm ${s2}`); }
        else if (d.tipo === 'ninguna') { resu = `−${s2} < k < ${s2}`; pasos += eq(`k^2 - ${4 * c} < 0 \\Rightarrow -${s2} < k < ${s2}`); }
        else { resu = `k < −${s2} o k > ${s2}`; pasos += eq(`k^2 - ${4 * c} > 0 \\Rightarrow k < -${s2} \\text{ o } k > ${s2}`); }
        pasos += por('se estudia Δ', 'Porque en la fórmula aparece √Δ: si Δ > 0 hay dos raíces reales, si Δ = 0 una doble y si Δ < 0 ninguna real (dos complejas conjugadas).');
        return { resultado: resu, pasos, val: { c, s2, resu } };
      },
    },
    {
      id: 'inecuacion', titulo: 'Inecuación de segundo grado',
      datos(r) { const p = r.int(-6, 4), q = p + r.int(1, 7), a = r.pick([1, -1, 2]), op = r.pick(['<', '≤', '>', '≥']); return { p, q, a, op }; },
      enunciado: d => `Resuelve ${m(`${poli([d.a, -d.a * (d.p + d.q), d.a * d.p * d.q])} ${{ '<': '<', '≤': '\\leq', '>': '>', '≥': '\\geq' }[d.op]} 0`)}.`,
      solucion(d) {
        const dentro = (d.a > 0) === (d.op === '<' || d.op === '≤'), cerr = d.op === '≤' || d.op === '≥', L = cerr ? '≤' : '<', G = cerr ? '≥' : '>';
        const resu = dentro ? `${t(d.p)} ${L} x ${L} ${t(d.q)}` : `x ${L} ${t(d.p)} o x ${G} ${t(d.q)}`;
        const x0 = d.p - 2, x1 = d.q + 2, yv = Math.abs(d.a * ((d.q - d.p) / 2) ** 2);
        const pasos = met('Halla las raíces y mira el dibujo de la parábola.') +
          eq(`${poli([d.a, -d.a * (d.p + d.q), d.a * d.p * d.q])} = ${d.a === 1 ? '' : d.a === -1 ? '-' : d.a}(x ${d.p < 0 ? '+' : '-'} ${Math.abs(d.p)})(x ${d.q < 0 ? '+' : '-'} ${Math.abs(d.q)})`) +
          fig('geo', { ejes: { x: [x0, x1], y: [-yv - 2, yv + 2], ky: Math.max(1, (2 * yv + 4) / (1.2 * (x1 - x0))) }, pts: { A: [d.p, 0], B: [d.q, 0] }, el: [['curva', `${d.a}*(x-(${d.p}))*(x-(${d.q}))`, x0, x1, { k: 'p' }], ...(dentro ? [['seg', [d.p, 0], [d.q, 0], { k: 'fr', w: 5 }]] : [['seg', [x0, 0], [d.p, 0], { k: 'fr', w: 5 }], ['seg', [d.q, 0], [x1, 0], { k: 'fr', w: 5 }]]), ['pt', 'A', 'no', t(d.p)], ['pt', 'B', 'ne', t(d.q)]], alto: 240, ancho: 340 }, 'En rojo, donde se cumple la inecuación.') +
          P(`La parábola se abre hacia ${d.a > 0 ? 'arriba' : 'abajo'}, así que es ${d.a > 0 ? 'negativa' : 'positiva'} entre las raíces. Solución: <strong>${resu}</strong>.`);
        return { resultado: resu, pasos, val: { dentro } };
      },
    },
  ];

  // ================================================================ 1 · Forma binómica
  const binomica = [
    {
      id: 'potencias-i', titulo: 'Potencias de i',
      datos: r => ({ ns: [r.int(5, 99), r.int(100, 999), -r.int(1, 40)] }),
      enunciado: d => `Calcula ${d.ns.map(k => m(`i^{${k}}`)).join(', ')}.`,
      solucion(d) {
        const V = ['1', 'i', '-1', '-i'], vals = d.ns.map(k => V[((k % 4) + 4) % 4]);
        const pasos = met('Divide el exponente entre 4: solo importa el resto, porque i⁴ = 1.') +
          d.ns.map((k, j) => eq(`i^{${k}} = i^{${((k % 4) + 4) % 4}} = ${vals[j]}`)).join('') +
          fig('argand', { lim: 1.6, ticks: 0, rejilla: false, circ: [{ r: 1 }], z: [[1, 0, '1'], [0, 1, 'i'], [-1, 0, '−1'], [0, -1, '−i']].map(([a, b, l]) => ({ p: [a, b], t: l, vec: false })), ancho: 260, alto: 240 }, 'El ciclo 1 → i → −1 → −i.') +
          por('vale con el resto aunque el exponente sea negativo', 'Porque se puede sumar un múltiplo de 4 sin cambiar el valor: i⁻ⁿ·i⁴ᵏ = i⁴ᵏ⁻ⁿ.');
        return { resultado: res(...d.ns.map((k, j) => `i^${k} = ${vals[j].replace('-', '−')}`)), pasos, val: { vals } };
      },
    },
    {
      id: 'operaciones', titulo: 'Producto y cociente en binómica',
      datos(r) { const a = r.int(-5, 5), b = r.int(-5, 5), c = r.int(-4, 4), e = r.int(-4, 4); if (!b || !e || !c || (!a && !b)) return null; return { a, b, c, d: e }; },
      enunciado: d => `Con ${m(`z_1 = ${cbin(d.a, d.b)}`)} y ${m(`z_2 = ${cbin(d.c, d.d)}`)}, calcula ${m('z_1\\cdot z_2')} y ${m('\\frac{z_1}{z_2}')}.`,
      solucion(d) {
        const pr = [d.a * d.c - d.b * d.d, d.a * d.d + d.b * d.c], M = d.c * d.c + d.d * d.d, num = [d.a * d.c + d.b * d.d, d.b * d.c - d.a * d.d];
        const qt = `${fr(num[0], M)} ${num[1] < 0 ? '-' : '+'} ${fr(Math.abs(num[1]), M)}\\,i`;
        const L = lim([d.a, d.b], [d.c, d.d], pr);
        const pasos = sub('Producto') + eq(`(${cbin(d.a, d.b)})(${cbin(d.c, d.d)}) = ${d.a * d.c} ${d.a * d.d < 0 ? '-' : '+'} ${Math.abs(d.a * d.d)}i ${d.b * d.c < 0 ? '-' : '+'} ${Math.abs(d.b * d.c)}i ${d.b * d.d < 0 ? '-' : '+'} ${Math.abs(d.b * d.d)}i^2 = ${cbin(...pr)}`) +
          por('se cambia el signo del último término', 'Porque i² = −1.') +
          sub('Cociente: por el conjugado del denominador') +
          eq(`\\frac{${cbin(d.a, d.b)}}{${cbin(d.c, d.d)}}\\cdot\\frac{${cbin(d.c, -d.d)}}{${cbin(d.c, -d.d)}} = \\frac{${cbin(...num)}}{${M}} = ${qt}`) +
          fig('argand', { lim: L, ticks: L > 12 ? 4 : L > 6 ? 2 : 1, z: [{ p: [d.a, d.b], t: 'z₁' }, { p: [d.c, d.d], t: 'z₂', k: 'n' }, { p: pr, t: 'z₁·z₂', k: 'fr' }], ancho: 320, alto: 300 }, 'El producto estira y gira.') +
          comp(`(${cbinT(num[0] / M, num[1] / M)})·z₂ debe dar z₁.`);
        return { resultado: res(m(`z_1z_2 = ${cbin(...pr)}`), m(`\\frac{z_1}{z_2} = ${qt}`)), pasos, val: { pr, q: [num[0] / M, num[1] / M] } };
      },
    },
    {
      id: 'real-imaginario', titulo: 'Real o imaginario puro',
      datos(r) { const a = r.int(1, 5) * r.pick([1, -1]), b = r.int(1, 5) * r.pick([1, -1]), c = r.int(1, 5) * r.pick([1, -1]), tipo = r.pick(['real', 'imaginario']); return { a, b, c, tipo }; },
      enunciado: d => `Halla m ∈ ℝ para que ${m(`z = (m ${d.a < 0 ? '-' : '+'} ${Math.abs(d.a)}i)(${cbin(d.b, d.c)})`)} sea ${d.tipo === 'real' ? 'un número real' : 'un imaginario puro'}. ¿Qué número resulta?`,
      solucion(d) {
        // (m + ai)(b + ci) = (mb − ac) + (mc + ab)i
        const mm = d.tipo === 'real' ? -d.a * d.b / d.c : d.a * d.c / d.b, z = [mm * d.b - d.a * d.c, mm * d.c + d.a * d.b];
        const pasos = met('Desarrolla e iguala a 0 la parte que tiene que desaparecer.') +
          eq(`z = (${d.b}m ${-d.a * d.c < 0 ? '-' : '+'} ${Math.abs(d.a * d.c)}) + (${d.c}m ${d.a * d.b < 0 ? '-' : '+'} ${Math.abs(d.a * d.b)})i`) +
          eq(d.tipo === 'real' ? `${d.c}m ${d.a * d.b < 0 ? '-' : '+'} ${Math.abs(d.a * d.b)} = 0 \\Rightarrow m = ${ex(mm)}` : `${d.b}m ${-d.a * d.c < 0 ? '-' : '+'} ${Math.abs(d.a * d.c)} = 0 \\Rightarrow m = ${ex(mm)}`) +
          eq(`z = ${cbin(...z)}`) +
          fig('argand', { lim: lim(z), ticks: lim(z) > 12 ? 5 : lim(z) > 6 ? 2 : 1, z: [{ p: z, t: 'z', k: 'fr' }], ancho: 280, alto: 260 }, d.tipo === 'real' ? 'Sobre el eje real.' : 'Sobre el eje imaginario.');
        return { resultado: res(m(`m = ${ex(mm)}`), m(`z = ${cbin(...z)}`)), pasos, val: { mm, z } };
      },
    },
    {
      id: 'raiz-cuadrada', titulo: 'Raíz cuadrada en binómica',
      datos(r) { const p = r.int(1, 9), q = r.int(-9, 9); if (!q) return null; return { p, q }; },
      enunciado: d => `Calcula ${m(`\\sqrt{${cbin(d.p * d.p - d.q * d.q, 2 * d.p * d.q)}}`)} en forma binómica.`,
      solucion(d) {
        const c = d.p * d.p - d.q * d.q, e = 2 * d.p * d.q, Mo = d.p * d.p + d.q * d.q;
        const pasos = met('Plantea (a + bi)² = c + di e iguala partes; añade a² + b² = |c + di|.') +
          eq(`a^2 - b^2 = ${c},\\quad 2ab = ${e},\\quad a^2 + b^2 = \\sqrt{${c}^2 + ${e}^2} = ${Mo}`) +
          eq(`2a^2 = ${c + Mo} \\Rightarrow a = \\pm ${d.p},\\quad b = \\frac{${e}}{2a} = \\pm ${Math.abs(d.q)}`) +
          P(`Como ab = ${d.p * d.q} ${d.p * d.q > 0 ? '> 0, a y b tienen el mismo signo' : '< 0, a y b tienen signos contrarios'}.`) +
          fig('argand', { lim: lim([c, e]), ticks: lim([c, e]) > 24 ? 10 : lim([c, e]) > 12 ? 5 : 2, rejilla: false, z: [{ p: [c, e], t: 'w', k: 'n' }, { p: [d.p, d.q], t: '', k: 'fr' }, { p: [-d.p, -d.q], t: '', k: 'fr' }], ancho: 300, alto: 280 }, 'Las dos raíces son opuestas.') +
          comp(`(${cbinT(d.p, d.q)})² = ${cbinT(c, e)}.`);
        return { resultado: m(`\\pm(${cbin(d.p, d.q)})`), pasos, val: { c, e } };
      },
    },
    {
      id: 'ecuacion-conjugado', titulo: 'Ecuación con el conjugado',
      datos(r) { const al = r.int(1, 4), be = r.int(-3, 3), a = r.int(-5, 5), b = r.int(-5, 5); if (!be || al === Math.abs(be) || (!a && !b)) return null; return { al, be, a, b }; },
      enunciado: d => `Resuelve ${m(`${d.al === 1 ? '' : d.al}z ${d.be < 0 ? '-' : '+'} ${Math.abs(d.be) === 1 ? '' : Math.abs(d.be)}\\bar z = ${cbin((d.al + d.be) * d.a, (d.al - d.be) * d.b)}`)}.`,
      solucion(d) {
        const w = [(d.al + d.be) * d.a, (d.al - d.be) * d.b];
        const pasos = met('Escribe z = a + bi y z̄ = a − bi, y separa parte real e imaginaria.') +
          eq(`${d.al}(a + bi) ${d.be < 0 ? '-' : '+'} ${Math.abs(d.be)}(a - bi) = ${d.al + d.be}a + ${d.al - d.be}bi`) +
          eq(`${d.al + d.be}a = ${w[0]},\\quad ${d.al - d.be}b = ${w[1]} \\Rightarrow a = ${d.a},\\ b = ${d.b}`) +
          fig('argand', { lim: lim([d.a, d.b]), z: [{ p: [d.a, d.b], t: 'z' }, { p: [d.a, -d.b], t: 'z̄', k: 'n' }], ancho: 280, alto: 260 }, 'z y su conjugado.');
        return { resultado: m(`z = ${cbin(d.a, d.b)}`), pasos, val: { a: d.a, b: d.b } };
      },
    },
  ];

  // ================================================================ 2 · Forma polar
  const polar = [
    {
      id: 'a-polar', titulo: 'De binómica a polar',
      datos(r) { const rho = r.pick([2, 4, 6, 8, 10]), th = r.pick(NOT.filter(x => x % 90)); return { rho, th }; },
      enunciado(d) { const a = d.rho * Math.cos(d.th * R), b = d.rho * Math.sin(d.th * R); return `Pasa a forma polar ${m(`z = ${cbin(a, b)}`)}. Dibuja z antes de elegir el argumento.`; },
      solucion(d) {
        const a = d.rho * Math.cos(d.th * R), b = d.rho * Math.sin(d.th * R), ref = Math.round(Math.atan(Math.abs(b / a)) / R);
        const pasos = fig('argand', { lim: d.rho + 1, ticks: d.rho > 6 ? 2 : 1, z: [{ p: [a, b], t: 'z' }], arg: 0, etqArg: `${d.th}°` }, `z está ${cuad(a, b)}.`) +
          eq(`\\rho = \\sqrt{\\left(${ex(a)}\\right)^2 + \\left(${ex(b)}\\right)^2} = ${d.rho}`) +
          eq(`\\tan\\theta = \\frac{${ex(b)}}{${ex(a)}} = ${ex(b / a)},\\quad \\text{ángulo de referencia } ${ref}^\\circ`) +
          P(`Está ${cuad(a, b)}: <strong>θ = ${d.th}°</strong>.`) + eq(`z = ${pol(d.rho, d.th)} = ${d.rho}\\operatorname{cis} ${d.th}^\\circ`) +
          por('no basta con arctan', 'La calculadora da un ángulo entre −90° y 90°; si a < 0, hay que sumar 180°.');
        return { resultado: m(`z = ${pol(d.rho, d.th)}`), pasos, val: { rho: d.rho, th: d.th, a, b } };
      },
    },
    {
      id: 'a-binomica', titulo: 'De polar a binómica',
      datos: r => ({ rho: r.pick([2, 4, 6, 8, 10, 12]), th: r.pick(NOT) }),
      enunciado: d => `Pasa a forma binómica ${m(`z = ${pol(d.rho, d.th)}`)}.`,
      solucion(d) {
        const a = d.rho * Math.cos(d.th * R), b = d.rho * Math.sin(d.th * R);
        const pasos = met('a = ρ cos θ y b = ρ sen θ.') + eq(`a = ${d.rho}\\cos ${d.th}^\\circ = ${ex(a)},\\quad b = ${d.rho}\\operatorname{sen} ${d.th}^\\circ = ${ex(b)}`) +
          fig('argand', { lim: d.rho + 1, ticks: d.rho > 6 ? 2 : 1, z: [{ p: [a, b], t: 'z' }], arg: near(a, 0) && near(b, 0) ? undefined : 0, etqArg: `${d.th}°` }, `Está ${cuad(a, b)}: los signos de a y b tienen que cuadrar.`);
        return { resultado: m(`z = ${cbin(a, b)}`), pasos, val: { a, b } };
      },
    },
    {
      id: 'modulo-m', titulo: 'Un parámetro con módulo dado',
      datos(r) { const [x, y, h] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [4, 3, 5], [12, 5, 13]]); return { x, y: y * r.pick([1, -1]), h }; },
      enunciado: d => `Halla m para que ${m(`m ${d.y < 0 ? '-' : '+'} ${Math.abs(d.y)}i`)} tenga módulo ${d.h}. Justifícalo con un dibujo.`,
      solucion(d) {
        const pasos = eq(`\\sqrt{m^2 + ${d.y * d.y}} = ${d.h} \\Rightarrow m^2 = ${d.h * d.h - d.y * d.y} \\Rightarrow m = \\pm ${d.x}`) +
          fig('argand', { lim: d.h + 1, ticks: d.h > 8 ? 4 : 1, circ: [{ r: d.h }], rectas: [[0, d.y, { k: 'fr' }]], z: [{ p: [d.x, d.y], t: `${d.x}${d.y < 0 ? '−' : '+'}${Math.abs(d.y)}i`, vec: false }, { p: [-d.x, d.y], t: `−${d.x}${d.y < 0 ? '−' : '+'}${Math.abs(d.y)}i`, vec: false }] }, `La recta Im(z) = ${t(d.y)} corta a la circunferencia de radio ${d.h} en dos puntos.`);
        return { resultado: m(`m = \\pm ${d.x}`), pasos, val: { x: d.x } };
      },
    },
    {
      id: 'exponencial', titulo: 'Operar en forma exponencial',
      datos(r) { const r1 = r.pick([2, 3, 4, 6]), r2 = r.pick([1, 2, 3]), k1 = r.int(1, 11), k2 = r.int(1, 11), n = r.pick([2, 3, 4]); if (k1 === k2 || (n === 4 && r1 === 6)) return null; return { r1, r2, k1, k2, n }; },
      enunciado: d => `Dados ${m(`z_1 = ${expo(d.r1, d.k1)}`)} y ${m(`z_2 = ${expo(d.r2, d.k2)}`)}, calcula en forma exponencial (con el argumento entre −π y π) ${m('z_1 z_2')}, ${m('z_1 / z_2')} y ${m(`z_1^{${d.n}}`)}. Pasa ${m('z_1 z_2')} a forma binómica.`,
      solucion(d) {
        const kp = rk(d.k1 + d.k2), kq = rk(d.k1 - d.k2), kn = rk(d.n * d.k1), rp = d.r1 * d.r2, rn = d.r1 ** d.n, b = [rp * Math.cos(kp * Math.PI / 6), rp * Math.sin(kp * Math.PI / 6)];
        const pasos = met('El ángulo se comporta como un exponente: en el producto se suman, en el cociente se restan y en la potencia se multiplica por n. Si se pasa de π, se resta 2π.') +
          eq(`z_1 z_2 = ${d.r1}\\cdot ${d.r2}\\, e^{i(${ang(d.k1)} + ${ang(d.k2)})} = ${rp}e^{i${ang(d.k1 + d.k2)}}${kp !== d.k1 + d.k2 ? ` = ${expo(rp, kp)}` : ''}`) +
          eq(`\\frac{z_1}{z_2} = ${fr(d.r1, d.r2)}\\, e^{i(${ang(d.k1)} - ${ang(d.k2)})} = ${expo(d.r1 / d.r2, kq, fr(d.r1, d.r2))}`) +
          eq(`z_1^{${d.n}} = ${d.r1}^{${d.n}}\\, e^{i\\cdot ${d.n}\\cdot ${ang(d.k1)}} = ${rn}e^{i${ang(d.n * d.k1)}}${kn !== d.n * d.k1 ? ` = ${expo(rn, kn)}` : ''}`) +
          eq(`${expo(rp, kp)} = ${rp}\\cos\\left(${ang(kp)}\\right) + ${rp}\\operatorname{sen}\\left(${ang(kp)}\\right) i = ${cbin(...b)}`) +
          fig('argand', { lim: lim(b, [d.r1 * Math.cos(d.k1 * Math.PI / 6), d.r1 * Math.sin(d.k1 * Math.PI / 6)]), ticks: rp > 12 ? 4 : rp > 6 ? 2 : 1, rejilla: false, z: [{ p: [d.r1 * Math.cos(d.k1 * Math.PI / 6), d.r1 * Math.sin(d.k1 * Math.PI / 6)], t: 'z₁' }, { p: [d.r2 * Math.cos(d.k2 * Math.PI / 6), d.r2 * Math.sin(d.k2 * Math.PI / 6)], t: 'z₂', k: 'n' }, { p: b, t: 'z₁z₂', k: 'fr' }], ancho: 320, alto: 300 }, 'El producto tiene la suma de los dos ángulos.') +
          por('se puede usar «e elevado a»', 'Porque e^(iθ) = cos θ + i sen θ y multiplicar complejos suma los ángulos, igual que multiplicar potencias suma los exponentes.');
        return { resultado: res(m(`z_1 z_2 = ${expo(rp, kp)} = ${cbin(...b)}`), m(`z_1/z_2 = ${expo(d.r1 / d.r2, kq, fr(d.r1, d.r2))}`), m(`z_1^{${d.n}} = ${expo(rn, kn)}`)), pasos, val: { rp, kp, rq: d.r1 / d.r2, kq, rn, kn, b } };
      },
    },
  ];

  // ================================================================ 3 · Producto, potencias y De Moivre
  const BASES = [[1, 1], [1, -1], [-1, 1], [-1, -1], [Math.sqrt(3), 1], [1, Math.sqrt(3)], [-Math.sqrt(3), 1], [-1, Math.sqrt(3)], [1, -Math.sqrt(3)], [Math.sqrt(3), -1], [-1, -Math.sqrt(3)]];
  const potencias = [
    {
      id: 'producto-polar', titulo: 'Producto y cociente en polar',
      datos(r) { const r1 = r.int(2, 8), r2 = r.int(2, 6), a1 = r.int(1, 23) * 15, a2 = r.int(1, 23) * 15; if (r1 % r2 && r.pick([0, 1, 1])) return null; return { r1, r2, a1, a2 }; },
      enunciado: d => `Calcula en forma polar ${m(`${pol(d.r1, d.a1)}\\cdot ${pol(d.r2, d.a2)}`)} y ${m(`${pol(d.r1, d.a1)} : ${pol(d.r2, d.a2)}`)}, y pasa el producto a binómica.`,
      solucion(d) {
        const ap = red(d.a1 + d.a2), aq = red(d.a1 - d.a2), rp = d.r1 * d.r2, rq = d.r1 / d.r2, b = [rp * Math.cos(ap * R), rp * Math.sin(ap * R)];
        const pasos = met('Producto: se multiplican los módulos y se suman los argumentos. Cociente: se dividen y se restan.') +
          eq(`${pol(d.r1, d.a1)}\\cdot ${pol(d.r2, d.a2)} = ${rp}_{${d.a1 + d.a2}^\\circ}${d.a1 + d.a2 >= 360 ? ` = ${rp}_{${ap}^\\circ}` : ''}`) +
          eq(`${pol(d.r1, d.a1)} : ${pol(d.r2, d.a2)} = \\left(${fr(d.r1, d.r2)}\\right)_{${d.a1 - d.a2}^\\circ}${d.a1 - d.a2 < 0 ? ` = \\left(${fr(d.r1, d.r2)}\\right)_{${aq}^\\circ}` : ''}`) +
          eq(`${rp}_{${ap}^\\circ} = ${rp}\\cos ${ap}^\\circ + ${rp}\\operatorname{sen} ${ap}^\\circ\\, i ${NOT.includes(ap) ? '=' : '\\approx'} ${NOT.includes(ap) ? cbin(...b) : cbin(+b[0].toFixed(2), +b[1].toFixed(2))}`) +
          fig('argand', { lim: rp + 1, ticks: rp > 24 ? 10 : rp > 12 ? 4 : 2, rejilla: false, z: [{ p: [d.r1 * Math.cos(d.a1 * R), d.r1 * Math.sin(d.a1 * R)], t: 'z₁' }, { p: [d.r2 * Math.cos(d.a2 * R), d.r2 * Math.sin(d.a2 * R)], t: 'z₂', k: 'n' }, { p: b, t: 'z₁·z₂', k: 'fr' }], ancho: 320, alto: 300 }, 'El producto gira la suma de los ángulos.');
        return { resultado: res(m(`${rp}_{${ap}^\\circ}`), m(`\\left(${fr(d.r1, d.r2)}\\right)_{${aq}^\\circ}`)), pasos, val: { rp, ap, rq, aq } };
      },
    },
    {
      id: 'potencia', titulo: 'Potencia de un complejo',
      datos: r => ({ b: r.pick(BASES), k: r.int(4, 16) }),
      enunciado: d => `Calcula ${m(`(${cbin(...d.b)})^{${d.k}}`)} y da el resultado en forma binómica.`,
      solucion(d) {
        const rho = Math.hypot(...d.b), th = red(Math.round(Math.atan2(d.b[1], d.b[0]) / R)), A = red(d.k * th), RR = rho ** d.k, z = [RR * Math.cos(A * R), RR * Math.sin(A * R)];
        const rT = near(rho, 2) ? '2' : '\\sqrt{2}', RT = near(rho, 2) ? `2^{${d.k}}` : `(\\sqrt{2})^{${d.k}}`;
        const pasos = met('Pasa la base a polar, eleva el módulo, multiplica el argumento y quita las vueltas.') +
          eq(`${cbin(...d.b)} = ${rT}_{${th}^\\circ}`) +
          eq(`\\left(${rT}_{${th}^\\circ}\\right)^{${d.k}} = \\left(${RT}\\right)_{${d.k * th}^\\circ} = ${ex(RR)}_{${A}^\\circ}`) +
          P(`${d.k * th}° − ${(d.k * th - A) / 360}·360° = ${A}°.`) +
          eq(`${ex(RR)}_{${A}^\\circ} = ${cbin(...z)}`) +
          fig('argand', { lim: 2.4, ticks: 0, z: [{ p: [d.b[0], d.b[1]], t: 'base' }, { p: [2 * Math.cos(A * R), 2 * Math.sin(A * R)], t: `ángulo ${A}°`, k: 'fr' }], ancho: 260, alto: 240 }, 'Dirección de la base y del resultado (sin escala en el módulo).') +
          por('se usa la forma polar', `Porque desarrollar el binomio a la ${d.k} sería larguísimo: en polar es elevar ${t(rho)} y multiplicar ${th}° por ${d.k}.`);
        return { resultado: m(cbin(...z)), pasos, val: { z, b: d.b, k: d.k } };
      },
    },
    {
      id: 'de-moivre', titulo: 'De Moivre: cos nα y sen nα',
      datos: r => r.pick([{ k: 2, f: 'cos' }, { k: 2, f: 'sen' }, { k: 3, f: 'cos' }, { k: 3, f: 'sen' }, { k: 4, f: 'cos' }]),
      enunciado: d => `Con la fórmula de De Moivre, expresa ${m(`${d.f === 'cos' ? '\\cos' : '\\operatorname{sen}'} ${d.k}\\alpha`)} en función de ${m(d.f === 'cos' ? '\\cos\\alpha' : '\\operatorname{sen}\\alpha')}${d.k === 2 ? ' (puede quedar también cos α)' : ''}, y compruébalo con α = 30°.`,
      solucion(d) {
        const S = '\\operatorname{sen}', c = '\\cos';
        const des = { 2: `(${c}\\alpha + i${S}\\alpha)^2 = ${c}^2\\alpha - ${S}^2\\alpha + 2i${S}\\alpha${c}\\alpha`,
          3: `(${c}\\alpha + i${S}\\alpha)^3 = (${c}^3\\alpha - 3${c}\\alpha${S}^2\\alpha) + (3${c}^2\\alpha${S}\\alpha - ${S}^3\\alpha)i`,
          4: `\\operatorname{Re}(${c}\\alpha + i${S}\\alpha)^4 = ${c}^4\\alpha - 6${c}^2\\alpha${S}^2\\alpha + ${S}^4\\alpha` }[d.k];
        const fin = { '2cos': `${c} 2\\alpha = ${c}^2\\alpha - ${S}^2\\alpha = 2${c}^2\\alpha - 1`, '2sen': `${S} 2\\alpha = 2${S}\\alpha${c}\\alpha`,
          '3cos': `${c} 3\\alpha = 4${c}^3\\alpha - 3${c}\\alpha`, '3sen': `${S} 3\\alpha = 3${S}\\alpha - 4${S}^3\\alpha`, '4cos': `${c} 4\\alpha = 8${c}^4\\alpha - 8${c}^2\\alpha + 1` }[d.k + d.f];
        const f = { '2cos': a => 2 * Math.cos(a) ** 2 - 1, '2sen': a => 2 * Math.sin(a) * Math.cos(a), '3cos': a => 4 * Math.cos(a) ** 3 - 3 * Math.cos(a), '3sen': a => 3 * Math.sin(a) - 4 * Math.sin(a) ** 3, '4cos': a => 8 * Math.cos(a) ** 4 - 8 * Math.cos(a) ** 2 + 1 }[d.k + d.f];
        const lado = d.f === 'cos' ? Math.cos(d.k * 30 * R) : Math.sin(d.k * 30 * R);
        const pasos = met(`Por De Moivre, (cos α + i sen α)^${d.k} = cos ${d.k}α + i sen ${d.k}α. Desarrolla el binomio e iguala la parte ${d.f === 'cos' ? 'real' : 'imaginaria'}; usa sen²α + cos²α = 1.`) +
          eq(des) + eq(fin) +
          comp(`con α = 30°, la fórmula da ${t(f(30 * R), 4)} y ${d.f} ${d.k * 30}° = ${t(lado, 4)}.`);
        return { resultado: m(fin), pasos, val: { ok: [0.1, 0.7, 1.3, 2.9].every(a => near(f(a), d.f === 'cos' ? Math.cos(d.k * a) : Math.sin(d.k * a))) } };
      },
    },
  ];

  // ================================================================ 4 · Raíces
  const raices = [
    {
      id: 'raices-n', titulo: 'Raíces n-ésimas',
      datos(r) { const k = r.pick([2, 3, 4, 6]), m0 = r.pick([1, 2, 3]), th = r.pick([0, 90, 180, 270, 60, 120, 240, 300, 45, 135]); if (m0 ** k > 800) return null; return { k, m0, th }; },
      enunciado: d => { const w = d.m0 ** d.k, a = w * Math.cos(d.th * R), b = w * Math.sin(d.th * R); return `Calcula las raíces ${['', '', 'cuadradas', 'cúbicas', 'cuartas', '', 'sextas'][d.k]} de ${m(cbin(a, b))}, en forma polar, y dibújalas.`; },
      solucion(d) {
        const w = d.m0 ** d.k, a = w * Math.cos(d.th * R), b = w * Math.sin(d.th * R), angs = Array.from({ length: d.k }, (_, j) => (d.th + 360 * j) / d.k);
        const area = d.k > 2 ? d.k / 2 * d.m0 * d.m0 * Math.sin(2 * Math.PI / d.k) : 0;
        const pasos = met('Pasa a polar: módulo ⁿ√ρ y argumentos (θ + 360°k)/n.') +
          eq(`${cbin(a, b)} = ${w}_{${d.th}^\\circ},\\quad \\sqrt[${d.k}]{${w}} = ${d.m0},\\quad \\frac{${d.th}^\\circ + 360^\\circ k}{${d.k}}`) +
          eq(angs.map((g, j) => `w_${j} = ${d.m0}_{${n(g, 1)}^\\circ}`).join(',\\quad ')) +
          fig('argand', { lim: d.m0 + 0.8, ticks: 1, circ: [{ r: d.m0 }], z: angs.map((g, j) => ({ p: [d.m0 * Math.cos(g * R), d.m0 * Math.sin(g * R)], t: `w${j}`, vec: j === 0 })), pol: d.k > 2 ? angs.map((_, j) => j) : undefined, seg: d.k === 2 ? [[0, 1, { k: 'p' }]] : [], ancho: 300, alto: 280 }, `Un ${['', '', 'segmento', 'triángulo equilátero', 'cuadrado', '', 'hexágono regular'][d.k]} de radio ${d.m0}.`) +
          por('separadas lo mismo', `Porque al sumar 360° a θ, el argumento de la raíz avanza 360°/${d.k} = ${360 / d.k}°.`);
        return { resultado: res(...angs.map(g => m(`${d.m0}_{${n(g, 1)}^\\circ}`))), pasos, val: { roots: angs.map(g => [d.m0 * Math.cos(g * R), d.m0 * Math.sin(g * R)]), a, b, k: d.k, area } };
      },
    },
    {
      id: 'ecuacion-zn', titulo: 'Ecuación xⁿ + c = 0',
      datos: r => r.pick([[3, 8], [3, 27], [3, -8], [3, -27], [4, 16], [4, -16], [4, 1], [4, 81], [2, 9], [2, 25], [6, 64], [6, -64], [3, 1], [3, -1]]).concat([]),
      enunciado: d => `Resuelve en ℂ: ${m(`x^{${d[0]}} ${d[1] < 0 ? '-' : '+'} ${Math.abs(d[1])} = 0`)}.`,
      solucion(d) {
        const k = d[0], c = d[1], w = -c, mo = Math.round(Math.abs(w) ** (1 / k)), th = w > 0 ? 0 : 180, angs = Array.from({ length: k }, (_, j) => (th + 360 * j) / k);
        const zs = angs.map(g => [mo * Math.cos(g * R), mo * Math.sin(g * R)]);
        const pasos = met('Despeja xⁿ, pasa a polar y calcula las n raíces.') +
          eq(`x^{${k}} = ${w} = ${Math.abs(w)}_{${th}^\\circ} \\Rightarrow x = ${mo}_{${n(th / k, 1)}^\\circ + ${360 / k}^\\circ k}`) +
          eq(zs.map(z => cbin(...z)).join(',\\quad ')) +
          fig('argand', { lim: mo + 0.8, ticks: 1, circ: [{ r: mo }], z: zs.map((z, j) => ({ p: z, t: '', vec: false })), pol: k > 2 ? zs.map((_, j) => j) : undefined, seg: k === 2 ? [[0, 1, { k: 'p' }]] : [], ancho: 280, alto: 260 }, 'Los vértices de un polígono regular.') +
          por(`hay ${k} soluciones`, `Por el teorema fundamental del álgebra: un polinomio de grado ${k} tiene ${k} raíces en ℂ.`);
        return { resultado: m(zs.map(z => cbin(...z)).join(',\\ ')), pasos, val: { zs, k, c } };
      },
    },
  ];

  // ================================================================ 5 · Polinomios
  const polinomios = [
    {
      id: 'ruffini', titulo: 'Ruffini y teorema del resto',
      datos(r) { const cs = [r.pick([1, 1, 2, 3]), r.int(-6, 6), r.int(-9, 9), r.int(-12, 12)], a = r.pick([-3, -2, -1, 1, 2, 3]); return { cs, a }; },
      enunciado: d => `Divide ${m(poli(d.cs))} entre ${m(`x ${d.a < 0 ? '+' : '-'} ${Math.abs(d.a)}`)} con Ruffini y comprueba el resto con el teorema del resto.`,
      solucion(d) {
        const { q, r: rr } = ruf(d.cs, d.a);
        const pasos = fig('ruffini', { coef: d.cs, a: d.a }, `Ruffini con a = ${t(d.a)}.`) +
          P(`Cociente <strong>${m(poli(q))}</strong> y resto <strong>${t(rr)}</strong>.`) +
          eq(`f(${d.a}) = ${poli(d.cs).replace(/x/g, `(${d.a})`)} = ${ev(d.cs, d.a)}`) +
          por('coinciden', 'Porque f(x) = (x − a)q(x) + r, y al sustituir x = a el primer sumando se anula.') +
          (rr === 0 ? P(`Como el resto es 0, (x ${d.a < 0 ? '+' : '−'} ${Math.abs(d.a)}) es un factor.`) : '');
        return { resultado: res(m(`q(x) = ${poli(q)}`), `resto ${t(rr)}`), pasos, val: { q, rr } };
      },
    },
    {
      id: 'resto-factor', titulo: 'Dos coeficientes con el teorema del resto',
      datos(r) { const a = r.int(-6, 6), b = r.int(-9, 9), c = r.int(-8, 8), p = r.pick([-2, -1, 1, 2, 3]), q = r.pick([-3, -2, -1, 1, 2]); if (p === q) return null; const cs = [1, a, b, c]; return { a, b, c, p, q, rp: ev(cs, p), rq: ev(cs, q) }; },
      enunciado: d => `Halla a y b para que ${m(`f(x) = x^3 + ax^2 + bx ${d.c < 0 ? '-' : '+'} ${Math.abs(d.c)}`)} dé resto ${t(d.rp)} al dividir entre ${m(`x ${d.p < 0 ? '+' : '-'} ${Math.abs(d.p)}`)} y resto ${t(d.rq)} al dividir entre ${m(`x ${d.q < 0 ? '+' : '-'} ${Math.abs(d.q)}`)}.`,
      solucion(d) {
        const e1 = [d.p * d.p, d.p, d.rp - d.p ** 3 - d.c], e2 = [d.q * d.q, d.q, d.rq - d.q ** 3 - d.c];
        const pasos = met('Cada resto es un valor de f (teorema del resto): dos ecuaciones con dos incógnitas.') +
          eq(`f(${d.p}) = ${d.p ** 3} + ${e1[0]}a ${d.p < 0 ? '-' : '+'} ${Math.abs(d.p)}b ${d.c < 0 ? '-' : '+'} ${Math.abs(d.c)} = ${d.rp} \\Rightarrow ${e1[0]}a ${d.p < 0 ? '-' : '+'} ${Math.abs(d.p)}b = ${e1[2]}`) +
          eq(`f(${d.q}) = ${d.q ** 3} + ${e2[0]}a ${d.q < 0 ? '-' : '+'} ${Math.abs(d.q)}b ${d.c < 0 ? '-' : '+'} ${Math.abs(d.c)} = ${d.rq} \\Rightarrow ${e2[0]}a ${d.q < 0 ? '-' : '+'} ${Math.abs(d.q)}b = ${e2[2]}`) +
          P(`Resolviendo el sistema: <strong>a = ${t(d.a)}</strong> y <strong>b = ${t(d.b)}</strong>.`) +
          comp(`con f(x) = ${poli([1, d.a, d.b, d.c]).replace(/\^\{(\d)\}/g, (_, e) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[e])}, f(${t(d.p)}) = ${t(d.rp)} y f(${t(d.q)}) = ${t(d.rq)}.`);
        return { resultado: res(`a = ${t(d.a)}`, `b = ${t(d.b)}`), pasos, val: { a: d.a, b: d.b } };
      },
    },
    {
      id: 'raiz-compleja', titulo: 'Conocida una raíz compleja',
      datos(r) { const p = r.int(-3, 3), q = r.int(1, 4), s = r.int(-4, 4); return { p, q, s }; },
      enunciado: d => { const B = -2 * d.p, C = d.p * d.p + d.q * d.q, cs = [1, B - d.s, C - B * d.s, -C * d.s]; return `Sabiendo que ${m(cbin(d.p, d.q))} es raíz de ${m(`f(x) = ${poli(cs)}`)}, halla las demás.`; },
      solucion(d) {
        const B = -2 * d.p, C = d.p * d.p + d.q * d.q, cs = [1, B - d.s, C - B * d.s, -C * d.s];
        const pasos = met('Coeficientes reales: el conjugado también es raíz. Su producto da un factor de grado 2; divide f entre él.') +
          eq(`(x - (${cbin(d.p, d.q)}))(x - (${cbin(d.p, -d.q)})) = ${poli([1, B, C])}`) +
          eq(`f(x) = (${poli([1, B, C])})(${poli([1, -d.s])})`) +
          fig('argand', { lim: lim([d.p, d.q], [d.s, 0]), z: [{ p: [d.p, d.q], t: cbinT(d.p, d.q).replace(/ /g, ''), vec: false }, { p: [d.p, -d.q], t: 'conjugada', vec: false, k: 'fr' }, { p: [d.s, 0], t: t(d.s), vec: false, k: 'n', pos: 'n' }], ancho: 300, alto: 260 }, 'Tres raíces: grado 3.') +
          por('el conjugado también es raíz', 'Porque si f tiene coeficientes reales, f(z̄) es el conjugado de f(z), que es 0.');
        return { resultado: res(m(cbin(d.p, -d.q)), m(`${d.s}`)), pasos, val: { cs, p: d.p, q: d.q, s: d.s } };
      },
    },
    {
      id: 'vieta', titulo: 'Suma y producto de las raíces',
      datos(r) { const a = r.pick([1, 2, 3, 4, 5]), b = r.int(-9, 9), c = r.int(-9, 9), e = r.int(-9, 9); if (!e) return null; return { cs: [a, b, c, e] }; },
      enunciado: d => `Sin calcular las raíces x₁, x₂, x₃ de ${m(`${poli(d.cs)} = 0`)}, halla ${m('x_1 + x_2 + x_3')}, ${m('x_1x_2x_3')} y ${m('\\frac{1}{x_1} + \\frac{1}{x_2} + \\frac{1}{x_3}')}.`,
      solucion(d) {
        const [a, b, c, e] = d.cs;
        const pasos = met('Cardano-Vieta en grado 3: suma −b/a, suma de productos de dos en dos c/a, producto −d/a.') +
          eq(`x_1 + x_2 + x_3 = -\\frac{${b}}{${a}} = ${fr(-b, a)}`) + eq(`x_1x_2x_3 = (-1)^3\\frac{${e}}{${a}} = ${fr(-e, a)}`) +
          eq(`\\frac{1}{x_1} + \\frac{1}{x_2} + \\frac{1}{x_3} = \\frac{x_2x_3 + x_1x_3 + x_1x_2}{x_1x_2x_3} = \\frac{${fr(c, a)}}{${fr(-e, a)}} = ${fr(-c, e)}`) +
          por('la suma de inversos sale así', 'Al sumar las fracciones con denominador común x₁x₂x₃, el numerador es la suma de los productos de dos en dos, que vale c/a.');
        return { resultado: res(m(fr(-b, a)), m(fr(-e, a)), m(fr(-c, e))), pasos, val: { s: -b / a, p: -e / a, inv: -c / e } };
      },
    },
  ];

  // ================================================================ 6 · Sistemas
  const sistemas = [
    {
      id: 'parametro-2x2', titulo: 'Sistema 2 × 2 con parámetro',
      datos(r) { const a2 = r.pick([1, 2, 3, -1, -2]), b2 = r.pick([1, 2, -1, 3]), c2 = r.int(-5, 5), tt = r.pick([2, 3, -2, -1, 4]), sci = r.pick([0, 1]); return { a2, b2, c2, b1: b2 * tt, c1: sci ? c2 * tt : c2 * tt + r.pick([1, -1, 2]), tt }; },
      enunciado: d => `Estudia según k el sistema ${m(`\\begin{cases} kx ${d.b1 < 0 ? '-' : '+'} ${Math.abs(d.b1)}y = ${d.c1} \\\\ ${d.a2 === 1 ? '' : d.a2 === -1 ? '-' : d.a2}x ${d.b2 < 0 ? '-' : '+'} ${Math.abs(d.b2) === 1 ? '' : Math.abs(d.b2)}y = ${d.c2} \\end{cases}`)} y resuélvelo cuando tenga solución única.`,
      solucion(d) {
        const kc = d.a2 * d.tt, sci = d.c1 === d.c2 * d.tt, D = `${d.b2}k ${-d.a2 * d.b1 < 0 ? '-' : '+'} ${Math.abs(d.a2 * d.b1)}`;
        const pasos = met('Calcula ab′ − a′b: si no es 0, hay solución única.') +
          eq(`k\\cdot ${d.b2 < 0 ? `(${d.b2})` : d.b2} - ${d.a2 < 0 ? `(${d.a2})` : d.a2}\\cdot ${d.b1 < 0 ? `(${d.b1})` : d.b1} = ${D} = 0 \\Leftrightarrow k = ${kc}`) +
          P(`<strong>k ≠ ${t(kc)}</strong>: compatible determinado, con`) +
          eq(`x = \\frac{${d.c1}\\cdot ${d.b2 < 0 ? `(${d.b2})` : d.b2} - ${d.c2 < 0 ? `(${d.c2})` : d.c2}\\cdot ${d.b1 < 0 ? `(${d.b1})` : d.b1}}{${D}} = \\frac{${d.c1 * d.b2 - d.c2 * d.b1}}{${D}},\\quad y = \\frac{${d.c2}k ${-d.a2 * d.c1 < 0 ? '-' : '+'} ${Math.abs(d.a2 * d.c1)}}{${D}}`) +
          P(`<strong>k = ${t(kc)}</strong>: la primera ecuación tiene los coeficientes de x e y iguales a ${t(d.tt)} veces los de la segunda; el término independiente ${sci ? 'también, así que es la misma recta: <strong>compatible indeterminado</strong>' : 'no, así que las rectas son paralelas: <strong>incompatible</strong>'}.`) +
          fig('geo', { ejes: { x: [-6, 6], y: [-6, 6], rejilla: true }, pts: {}, el: [['recta', -kc / d.b1, d.c1 / d.b1, { k: 'p' }], ['recta', -d.a2 / d.b2, d.c2 / d.b2, { k: sci ? 'fr' : 'n', dash: sci }]], alto: 240, ancho: 280 }, `Con k = ${t(kc)}: ${sci ? 'la misma recta' : 'rectas paralelas'}.`);
        return { resultado: res(`k ≠ ${t(kc)}: SCD`, `k = ${t(kc)}: ${sci ? 'SCI' : 'SI'}`), pasos, val: { kc, sci } };
      },
    },
    {
      id: 'gauss', titulo: 'Sistema 3 × 3 por Gauss',
      datos(r) {
        const s = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], A = [[1, r.int(-2, 2), r.int(-2, 2)], [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)]];
        const det = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
        const m21 = A[1][1] - A[1][0] * A[0][1]; if (!det || !m21) return null;
        return { A, s, b: A.map(f => f[0] * s[0] + f[1] * s[1] + f[2] * s[2]) };
      },
      enunciado: d => { const v = ['x', 'y', 'z'], fila = (f, b) => f.map((c, j) => c ? `${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}${v[j]}` : '').join(' ').replace(/^\+ /, '').replace(/^- /, '-') + ` = ${b}`;
        return `Resuelve por el método de Gauss: ${m(`\\begin{cases} ${d.A.map((f, i) => fila(f, d.b[i])).join(' \\\\ ')} \\end{cases}`)}`; },
      solucion(d) {
        const M = d.A.map((f, i) => [...f, d.b[i]]);
        const F2 = M[1].map((x, j) => x - M[1][0] * M[0][j]), F3 = M[2].map((x, j) => x - M[2][0] * M[0][j]);
        const F3b = F3.map((x, j) => F2[1] * x - F3[1] * F2[j]);
        const fmt = v => v < 0 ? `− ${Math.abs(v)}` : `+ ${v}`;
        const pasos = met('Haz ceros en la primera columna con la primera fila (que empieza por 1) y luego en la segunda.') +
          fig('matriz', { m: [M[0], F2, F3b], ops: ['', `F₂ ${fmt(-M[1][0])}F₁`, `${F2[1]}·F₃′ ${fmt(-F3[1])}·F₂′`], marcar: [[2, 2]] }, 'Sistema escalonado (F₃′ = F₃ − (primer coeficiente)·F₁).') +
          eq(`${F3b[2]}z = ${F3b[3]} \\Rightarrow z = ${d.s[2]}`) +
          eq(`${F2[1]}y ${F2[2] < 0 ? '-' : '+'} ${Math.abs(F2[2])}z = ${F2[3]} \\Rightarrow y = ${d.s[1]}`) +
          eq(`x = ${M[0][3]} ${-M[0][1] < 0 ? '-' : '+'} ${Math.abs(M[0][1])}y ${-M[0][2] < 0 ? '-' : '+'} ${Math.abs(M[0][2])}z = ${d.s[0]}`) +
          comp(`sustituyendo (${d.s.map(t).join(', ')}) en las tres ecuaciones se obtienen ${d.b.map(t).join(', ')}.`);
        return { resultado: m(`(x, y, z) = (${d.s.join(', ')})`), pasos, val: { s: d.s, F3b } };
      },
    },
    {
      id: 'parabola-3', titulo: 'Parábola por tres puntos',
      datos(r) { const a = r.pick([1, -1, 2, -2, 1, -1]), b = r.int(-5, 5), c = r.int(-6, 6), xs = [r.int(-3, -1), r.int(0, 1), r.int(2, 4)]; return { a, b, c, xs }; },
      enunciado: d => `Halla la función ${m('f(x) = ax^2 + bx + c')} que pasa por ${d.xs.map(x => `(${t(x)}, ${t(d.a * x * x + d.b * x + d.c)})`).join(', ')}.`,
      solucion(d) {
        const ys = d.xs.map(x => d.a * x * x + d.b * x + d.c);
        const pasos = met('Sustituye cada punto en f(x) = ax² + bx + c: tres ecuaciones lineales en a, b y c.') +
          d.xs.map((x, i) => eq(`${x * x}a ${x < 0 ? '-' : '+'} ${Math.abs(x)}b + c = ${ys[i]}`)).join('') +
          P(`Restando la primera a las otras dos se elimina c y queda un sistema 2 × 2. Sale <strong>a = ${t(d.a)}, b = ${t(d.b)}, c = ${t(d.c)}</strong>.`) +
          fig('geo', { ejes: { x: [d.xs[0] - 1, d.xs[2] + 1], y: [Math.min(...ys, 0) - 2, Math.max(...ys, 0) + 2], ky: Math.max(1, (Math.max(...ys, 0) - Math.min(...ys, 0) + 4) / (1.3 * (d.xs[2] - d.xs[0] + 2))) }, pts: { A: [d.xs[0], ys[0]], B: [d.xs[1], ys[1]], C: [d.xs[2], ys[2]] }, el: [['curva', `${d.a}*x*x+${d.b}*x+${d.c}`, d.xs[0] - 1, d.xs[2] + 1, { k: 'p' }], ['pt', 'A', 'o', ''], ['pt', 'B', 'e', ''], ['pt', 'C', 'e', '']], alto: 240, ancho: 300 }, 'La parábola pasa por los tres puntos.');
        return { resultado: m(`f(x) = ${poli([d.a, d.b, d.c])}`), pasos, val: { a: d.a, b: d.b, c: d.c, xs: d.xs, ys } };
      },
    },
  ];

  // ================================================================ registro
  const MAT = 'matematicas', G = 'Tema 3 · Números complejos';
  X.registrar({ tema: 'repaso-t3', grupo: G, materia: MAT, nombre: '0 · Repaso previo', ruta: 'temas/repaso-complejos/', apartados: [
    { slug: 'segundo-grado', nombre: 'Segundo grado', icono: 'parabola', patrones: repaso.slice(0, 2) },
    { slug: 'inecuaciones', nombre: 'Inecuaciones', icono: 'inecuacion', patrones: repaso.slice(2) },
  ] });
  X.registrar({ tema: 'binomica', grupo: G, materia: MAT, nombre: '1 · Forma binómica', ruta: 'temas/binomica/', apartados: [
    { slug: 'numero-i', nombre: 'Potencias de i', icono: 'potenciasi', patrones: [binomica[0]] },
    { slug: 'suma-producto', nombre: 'Operaciones', icono: 'opcomplejas', patrones: [binomica[1]] },
    { slug: 'igualdad', nombre: 'Ecuaciones', icono: 'complejo', patrones: binomica.slice(2) },
  ] });
  X.registrar({ tema: 'polar', grupo: G, materia: MAT, nombre: '2 · Forma polar', ruta: 'temas/polar/', apartados: [
    { slug: 'modulo-argumento', nombre: 'Módulo y argumento', icono: 'argumento', patrones: [polar[0]] },
    { slug: 'formas', nombre: 'A binómica', icono: 'formas', patrones: [polar[1]] },
    { slug: 'condiciones', nombre: 'Condiciones', icono: 'regiones', patrones: [polar[2]] },
    { slug: 'euler', nombre: 'Forma exponencial', icono: 'euler', patrones: [polar[3]] },
  ] });
  X.registrar({ tema: 'potencias-c', grupo: G, materia: MAT, nombre: '3 · Producto y potencias', ruta: 'temas/potencias-complejas/', apartados: [
    { slug: 'producto-polar', nombre: 'Producto en polar', icono: 'giro', patrones: [potencias[0]] },
    { slug: 'potencias', nombre: 'Potencias', icono: 'demoivre', patrones: [potencias[1]] },
    { slug: 'de-moivre', nombre: 'De Moivre', icono: 'demoivre', patrones: [potencias[2]] },
  ] });
  X.registrar({ tema: 'raices', grupo: G, materia: MAT, nombre: '4 · Raíces', ruta: 'temas/raices-complejas/', apartados: [
    { slug: 'raices-n', nombre: 'Raíces n-ésimas', icono: 'raicesn', patrones: [raices[0]] },
    { slug: 'ecuaciones-zn', nombre: 'Ecuaciones', icono: 'unidadraices', patrones: [raices[1]] },
  ] });
  X.registrar({ tema: 'polinomios', grupo: G, materia: MAT, nombre: '5 · Polinomios', ruta: 'temas/polinomios/', apartados: [
    { slug: 'division', nombre: 'Ruffini y resto', icono: 'fundamental', patrones: polinomios.slice(0, 2) },
    { slug: 'teorema-fundamental', nombre: 'Raíces complejas', icono: 'fundamental', patrones: [polinomios[2]] },
    { slug: 'suma-producto-raices', nombre: 'Cardano-Vieta', icono: 'vieta', patrones: [polinomios[3]] },
  ] });
  X.registrar({ tema: 'sistemas', grupo: G, materia: MAT, nombre: '6 · Sistemas', ruta: 'temas/sistemas/', apartados: [
    { slug: 'dos-incognitas', nombre: 'Sistemas 2 × 2', icono: 'sistemas', patrones: [sistemas[0]] },
    { slug: 'gauss', nombre: 'Gauss', icono: 'gauss', patrones: [sistemas[1]] },
    { slug: 'parabola-tres-puntos', nombre: 'Tres puntos', icono: 'parabola', patrones: [sistemas[2]] },
  ] });
})(typeof window !== 'undefined' ? window : globalThis);
