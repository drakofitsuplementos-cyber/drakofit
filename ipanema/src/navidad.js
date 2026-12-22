/* Drakofit · adornos de Navidad del INICIO. Capa por encima: no modifica nada del diseño y se saca sola.
   Desde ahora hasta el 6/1/2027 inclusive (hora Argentina). Para sacarlos antes: cambiar HASTA.
   Guirnalda bajo el menú, gorrito en el logo, nieve unos segundos en la portada, nieve apoyada en las
   tarjetas de productos y ramitas en los títulos. El mensaje "¡Felices fiestas!" de la franja está en diseno.js. */
window.drkNavidad = function () {
  var HASTA = '2027-01-07';
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }) < HASTA;
};
(function () {
  if (window.__drkNv || !window.drkNavidad()) return; window.__drkNv = 1;
  if (location.pathname.replace(/\/+$/, '') !== '') return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  function uri(s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; }

  var MONTON = '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="20" viewBox="0 0 150 20">' +
    '<path d="M0 0H150V9C143 9 142 14 135 14S127 9 120 10 111 18 102 18 93 10 86 10 78 14 71 13 63 8 56 9 47 17 38 17 29 9 21 10 9 9 0 9Z" fill="#b9cbd9"/>' +
    '<path d="M0 0H150V7C143 7 142 11.500 135 11.500S127 7 120 8 111 15.500 102 15.500 93 8 86 8 78 11.500 71 10.500 63 6 56 7 47 14.500 38 14.500 29 7 21 8 9 7 0 7Z" fill="#fff"/></svg>';
  var GORRO = '<svg class="nv-gorro" viewBox="0 0 64 50" aria-hidden="true">' +
    '<path d="M9 38C11 18 24 5 38 6c10 1 16 8 18 19-5-5-9-6-13-5 5 5 8 11 9 18Z" fill="#c8102e" stroke="#4a0013" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M43 20c5 5 8 11 9 18H40c0-7 0-12 3-18Z" fill="#8f0b20"/>' +
    '<rect x="4" y="34" width="54" height="13" rx="6.500" fill="#fff" stroke="#c9d3db" stroke-width="1.500"/>' +
    '<circle cx="56" cy="27" r="6.500" fill="#fff" stroke="#c9d3db" stroke-width="1.500"/></svg>';
  var RAMA = '<svg class="nv-rama" viewBox="0 0 60 34" aria-hidden="true"><g fill="none" stroke-linecap="round">' +
    '<path d="M30 19C22 13 12 11 3 14M30 19C38 13 48 11 57 14" stroke="#1f5b36" stroke-width="2.500"/>' +
    '<path d="M24 15l-3-8M18 13l-4-7M12 12l-5-5M25 16l-6 6M18 13l-6 7M12 12l-6 7M36 15l3-8M42 13l4-7M48 12l5-5M35 16l6 6M42 13l6 7M48 12l6 7" stroke="#2f7d4b" stroke-width="2.500"/></g>' +
    '<path d="M30 20C24 12 17 13 17 18s7 7 13 2ZM30 20c6-8 13-7 13-2s-7 7-13 2Z" fill="#800020"/><path d="M29 20l-6 12 6-2 1-9 1 9 6 2-6-12Z" fill="#800020"/>' +
    '<circle cx="30" cy="20" r="3.600" fill="#c9a227"/></svg>';

  /* guirnalda: tramos de 220px con pino, luces y moños */
  function guirnalda(ancho) {
    var C = ['#ffd766', '#ff5a5f', '#ffa53a', '#ffd766', '#ff5a5f', '#ffa53a'], n = Math.ceil(ancho / 220) + 1, h = '';
    var curva = 'M0 4Q110 44 220 4', luces = '';
    for (var i = 0; i < 6; i++) {
      var t = (i + .5) / 6, x = 220 * t, y = 4 * (1 - t) * (1 - t) + 88 * t * (1 - t) + 4 * t * t;
      luces += '<g><circle class="nv-l nv-l' + (i % 3) + '" cx="' + x.toFixed(1) + '" cy="' + (y + 9).toFixed(1) + '" r="9" fill="' + C[i] + '" />' +
        '<rect x="' + (x - 2).toFixed(1) + '" y="' + (y + 2).toFixed(1) + '" width="4" height="4" fill="#173f27"/>' +
        '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 9.500).toFixed(1) + '" rx="3.600" ry="5" fill="' + C[i] + '" stroke="#141414" stroke-width=".8"/></g>';
    }
    for (var k = 0; k < n; k++) h += '<svg width="220" height="46" viewBox="0 0 220 46"><g fill="none">' +
      '<path d="' + curva + '" stroke="#173f27" stroke-width="4"/><path d="' + curva + '" stroke="#1f5b36" stroke-width="11" stroke-dasharray="1.800 2.400"/>' +
      '<path d="' + curva + '" stroke="#3b9159" stroke-width="7" stroke-dasharray="1.400 3.400"/></g>' + luces +
      '<g transform="translate(0 3)" stroke="#4a0013" stroke-width="1"><path d="M0 4C9-5 17-3 16 4S7 11 0 4Z" fill="#a3122f"/><path d="M1 5l8 13-7-2Z" fill="#a3122f"/><circle cy="4" r="4" fill="#e3c562"/></g>' +
      '<g transform="translate(220 3)" stroke="#4a0013" stroke-width="1"><path d="M0 4C-9-5-17-3-16 4S-7 11 0 4Z" fill="#a3122f"/><path d="M-1 5l-8 13 7-2Z" fill="#a3122f"/><circle cy="4" r="4" fill="#e3c562"/></g></svg>';
    return h;
  }

  var css = [
    '.nv-guir{position:absolute;left:0;right:0;top:0;height:46px;overflow:hidden;white-space:nowrap;font-size:0;z-index:4;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(0,0,0,.25))}',
    '.nv-guir svg{display:inline-block;vertical-align:top;margin:0}',
    '@media (max-width:767px){.nv-guir{height:34px}.nv-guir svg{width:160px;height:33.500px}}',
    '.nv-l{animation:nvLuz 2.400s ease-in-out infinite}.nv-l1{animation-delay:-.8s}.nv-l2{animation-delay:-1.600s}',
    '@keyframes nvLuz{0%,100%{opacity:.6}50%{opacity:.05}}',
    '#dkH .dkh-logo{position:relative}',
    '.nv-gorro{position:absolute;z-index:2;left:13%;top:-15%;width:20%;height:auto;transform:rotate(-14deg);pointer-events:none}',
    '.nv-nieve{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;transition:opacity 2s}',
    '.nv-monton{position:absolute;left:0;right:0;top:0;height:20px;z-index:2;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25));background:' + uri(MONTON) + ' 0 0/150px 20px repeat-x}',
    '.js-products-list-swiper .js-item-product .nv-monton ~ *,.js-products-list-swiper .js-item-product .product-labels,.js-products-list-swiper .js-item-product [class*=label]{z-index:3}',
    '.nv-rama{display:inline-block;width:1.900em;height:auto;vertical-align:middle;margin:-.2em 0 0 .35em;pointer-events:none}',
    '.nv-rama.izq{margin:-.2em .35em 0 0}',
    '@media (prefers-reduced-motion:reduce){.nv-l{animation:none;opacity:.35}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function nodo(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; }
  function nieve(caja) {
    if (quieto) return;
    var c = document.createElement('canvas'); c.className = 'nv-nieve'; c.setAttribute('aria-hidden', 'true'); caja.appendChild(c);
    var x = c.getContext('2d'), W = c.width = caja.offsetWidth, H = c.height = caja.offsetHeight, N = W < 768 ? 32 : 70, F = [], t0 = 0, ant = 0;
    for (var i = 0; i < N; i++) F.push({ x: Math.random() * W, y: Math.random() * H * 1.3 - H * 1.3, r: 1.5 + Math.random() * 2.7, v: 55 + Math.random() * 60, f: Math.random() * 6 });
    requestAnimationFrame(function paso(t) {
      if (!t0) t0 = ant = t; var dt = Math.min(.05, (t - ant) / 1000), s = (t - t0) / 1000; ant = t;
      x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.92)';
      F.forEach(function (p) { p.y += p.v * dt; if (p.y > H + 5) { p.y = -5; p.x = Math.random() * W; } x.beginPath(); x.arc(p.x + Math.sin(s + p.f) * 12, p.y, p.r, 0, 7); x.fill(); });
      if (s > 14) c.style.opacity = 0;
      if (s > 16.5) c.remove(); else requestAnimationFrame(paso);
    });
  }

  function poner() {
    var d = document.getElementById('dkh');
    if (d && !d.dataset.nv) {
      d.dataset.nv = 1;
      var g = document.createElement('div'); g.className = 'nv-guir'; g.setAttribute('aria-hidden', 'true');
      g.innerHTML = guirnalda(Math.max(innerWidth, screen.width || 0)); d.appendChild(g); nieve(d);
    }
    [].forEach.call(document.querySelectorAll('#dkH .dkh-logo'), function (l) { if (!l.querySelector('.nv-gorro')) l.appendChild(nodo(GORRO)); });
    [].forEach.call(document.querySelectorAll('.js-products-list-swiper .js-item-product .product-item-image-container'), function (f) {
      if (f.querySelector('.nv-monton')) return;
      if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
      f.appendChild(nodo('<div class="nv-monton" aria-hidden="true"></div>'));
    });
    [].forEach.call(document.querySelectorAll('.heading-block#ns-block-heading, #dkm-h, #dko-t'), function (h) {
      if (h.dataset.nv || !h.textContent.trim()) return; h.dataset.nv = 1;
      if (h.id !== 'ns-block-heading') { var i = nodo(RAMA); i.classList.add('izq'); h.insertBefore(i, h.firstChild); }
      h.appendChild(nodo(RAMA));
    });
  }
  function ini() { poner(); [400, 1200, 2500, 5000].forEach(function (t) { setTimeout(poner, t); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
