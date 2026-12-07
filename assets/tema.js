/* BI Ciencias · modo claro u oscuro.
   Por defecto sigue al sistema (prefers-color-scheme); el botón de la barra de ruta lo fija en claro u oscuro
   (data-theme en <html>) y se guarda en este navegador. Se carga en el <head>, sin defer, para que no parpadee. */
(function () {
  var K = 'bi-tema', d = document.documentElement;
  try { var t = localStorage.getItem(K); if (t === 'light' || t === 'dark') d.setAttribute('data-theme', t); } catch (e) {}
  var oscuro = function () { var t = d.getAttribute('data-theme'); return t ? t === 'dark' : !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); };
  var SOL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round"/></svg>';
  var LUNA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';
  function pintar(b) {
    var o = oscuro();
    b.innerHTML = (o ? SOL : LUNA) + '<span>' + (o ? 'Modo claro' : 'Modo oscuro') + '</span>';
    b.setAttribute('aria-label', o ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  function montar() {
    if (document.querySelector('.btn-tema')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn-tema';
    b.addEventListener('click', function () {
      var nuevo = oscuro() ? 'light' : 'dark';
      d.setAttribute('data-theme', nuevo);
      try { localStorage.setItem(K, nuevo); } catch (e) {}
      pintar(b);
    });
    var c = document.querySelector('.crumbs, nav.materias');
    if (c) c.appendChild(b); else { b.classList.add('flota'); document.body.appendChild(b); }
    pintar(b);
  }
  if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: dark)'), cb = function () { var b = document.querySelector('.btn-tema'); if (b) pintar(b); }; if (mq.addEventListener) mq.addEventListener('change', cb); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
