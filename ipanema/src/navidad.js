/* Drakofit · adornos de Navidad del INICIO. Capa por encima: no modifica nada del diseño y se saca sola.
   Desde ahora hasta el 6/1/2027 inclusive (hora Argentina). Para sacarlos antes: cambiar HASTA.
   Guirnalda bajo el menú, gorrito en el logo, nieve unos segundos en la portada, guirnalditas
   con medias a los dos lados de cada título. El mensaje "¡Felices fiestas!" de la franja está en diseno.js. */
window.drkNavidad = function () {
  var HASTA = '2027-01-07';
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }) < HASTA;
};
(function () {
  if (window.__drkNv || !window.drkNavidad()) return; window.__drkNv = 1;
  if (location.pathname.replace(/\/+$/, '') !== '') return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  function uri(s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; }

  var GORRO = '<svg class="nv-gorro" viewBox="0 0 64 50" aria-hidden="true">' +
    '<path d="M9 38C11 18 24 5 38 6c10 1 16 8 18 19-5-5-9-6-13-5 5 5 8 11 9 18Z" fill="#c8102e" stroke="#4a0013" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M43 20c5 5 8 11 9 18H40c0-7 0-12 3-18Z" fill="#8f0b20"/>' +
    '<rect x="4" y="34" width="54" height="13" rx="6.500" fill="#fff" stroke="#c9d3db" stroke-width="1.500"/>' +
    '<circle cx="56" cy="27" r="6.500" fill="#fff" stroke="#c9d3db" stroke-width="1.500"/></svg>';
  /* media: puño blanco arriba, dibujada colgando desde (0,0) */
  function media(x, y, g, col, osc) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + g + ')"><path d="M0-3v5" stroke="#c9a227" stroke-width="1.600"/>' +
      '<path d="M-6.500 7H6.500V22c0 2 1 3 3 4.500l4 3c4 3 1 9.500-4.500 9.500H2C-4 39-6.500 35-6.500 29Z" fill="' + col + '" stroke="#3a0a10" stroke-width="1.300" stroke-linejoin="round"/>' +
      '<path d="M-6.500 28c4-1 8 3 7.500 11C-4 38.500-6.500 35-6.500 29ZM10 27l3.500 2.500c4 3 1 9.500-4.500 9.500 3-3.500 3.500-8 1-12Z" fill="' + osc + '"/>' +
      '<path d="M-6 15.500H6M-6 19.500H6" stroke="#fff" stroke-width="1.500" stroke-dasharray="2 1.600"/>' +
      '<rect x="-8.500" y="1.500" width="17" height="8" rx="3.500" fill="#fff" stroke="#c3ccd4" stroke-width="1.100"/></g>';
  }
  var CM = 'M3 6Q48 28 93 6';
  var MEDIAS = '<svg class="nv-med" viewBox="0 0 96 62" aria-hidden="true"><g fill="none"><path d="' + CM + '" stroke="#173f27" stroke-width="3"/>' +
    '<path d="' + CM + '" stroke="#1f5b36" stroke-width="9" stroke-dasharray="1.600 2"/><path d="' + CM + '" stroke="#3b9159" stroke-width="5.500" stroke-dasharray="1.200 3"/></g>' +
    media(29, 17, 6, '#c8102e', '#e3c562') + media(64, 17, -5, '#1f6f3f', '#e3c562') +
    '<g stroke="#141414" stroke-width=".7"><circle cx="14" cy="13" r="3" fill="#ffd766"/><circle cx="47" cy="20" r="3.200" fill="#ff5a5f"/><circle cx="82" cy="13" r="3" fill="#ffd766"/></g>' +
    '<g fill="#a3122f" stroke="#4a0013" stroke-width=".8"><path d="M4 6C-1-1 1-1 4 5c5-7 9-3 0 1ZM92 6c5-7 3-7 0-1-5-7-9-3 0 1Z"/></g></svg>';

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
    /* el margen negativo hace que las medias no agranden el título ni muevan lo de abajo */
    '.nv-med{display:inline-block;width:96px;height:62px;vertical-align:middle;margin:-16px 0 -20px 16px;pointer-events:none;overflow:visible}',
    '.nv-med.izq{margin:-16px 16px -20px 0;transform:scaleX(-1)}',
    '#dkm-h .nv-med,#dko-t .nv-med{position:relative;top:-13px}',
    '@media (max-width:767px){.nv-tit{white-space:nowrap}.nv-med{width:52px;height:34px;margin:-8px 0 -8px 6px}.nv-med.izq{margin:-8px 6px -8px 0}#dkm-h .nv-med{top:-3px}#dko-t .nv-med{top:-3px;width:10vw;height:auto;margin:-6px 0 -6px 2px}#dko-t .nv-med.izq{margin:-6px 2px -6px 0}}',
    '@media (max-width:355px){#dko-t .nv-med{display:none}}',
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
    [].forEach.call(document.querySelectorAll('.heading-block#ns-block-heading, #dkm-h, #dko-t'), function (h) {
      if (h.dataset.nv || !h.textContent.trim()) return; h.dataset.nv = 1;
      h.classList.add('nv-tit'); if (h.childNodes.length === 1 && h.firstChild.nodeType === 3) h.firstChild.nodeValue = h.textContent.trim();
      var i = nodo(MEDIAS); i.classList.add('izq'); h.insertBefore(i, h.firstChild); h.appendChild(nodo(MEDIAS));
    });
  }
  function ini() { poner(); [400, 1200, 2500, 5000].forEach(function (t) { setTimeout(poner, t); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
