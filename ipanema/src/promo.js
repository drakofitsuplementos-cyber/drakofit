/* Drakofit · PROMO DE LA SEMANA (borrador Ipanema)
   Lee promo.json de la rama main (como las reseñas). Se muestra solo si:
   "activa" es true, ya empezó ("inicio") y no terminó ("fin"). Si falta el archivo, no se muestra nada.
   - Cartel en el inicio, debajo de la portada: tarjetas + cuenta regresiva real + "Quedan X" con el stock real.
   - Sello PROMO en los listados y aviso con la cuenta regresiva en la ficha de esos productos.
   Para que el dueño la vea antes de activarla: ?drk=promo usa promo-ejemplo.json (queda guardado en la pestaña;
   ?drk=normal lo saca). Al llegar a "fin" todo se oculta solo; el reloj nunca se reinicia. */
(function () {
  if (window.__drkPromo) return; window.__drkPromo = 1;
  var RAW = 'https://raw.githubusercontent.com/drakofitsuplementos-cyber/drakofit/main/';
  var q = location.search;
  try {
    if (/[?&]drk=promo\b/.test(q)) sessionStorage.setItem('dkPromoEj', '1');
    if (/[?&]drk=normal\b/.test(q)) sessionStorage.removeItem('dkPromoEj');
  } catch (e) { }
  var ejemplo = false; try { ejemplo = sessionStorage.getItem('dkPromoEj') === '1'; } catch (e) { }
  var ARCH = ejemplo ? 'promo-ejemplo.json' : 'promo.json';

  var css = [
    '.dkpm{background:#141414;color:#fff;padding:26px 16px 22px;font-family:Inter,system-ui,sans-serif;position:relative;overflow:hidden}',
    '.dkpm:before{content:"";position:absolute;inset:8px;border:1px solid rgba(212,175,55,.45);border-radius:14px;pointer-events:none}',
    '.dkpm-in{max-width:1160px;margin:0 auto;position:relative}',
    '.dkpm-cab{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 24px;margin-bottom:18px}',
    '.dkpm-k{display:inline-block;background:#800020;color:#fff;font:700 11px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:6px 10px;border-radius:999px;margin-bottom:8px}',
    '.dkpm-t{font-family:Oswald,"Arial Narrow",sans-serif;font-weight:700;text-transform:uppercase;font-size:34px;line-height:1;letter-spacing:.02em;color:#d4af37;margin:0}',
    '.dkpm-b{margin:6px 0 0;color:#d9d4cc;font-size:14px}',
    '.dkpm-rel{display:flex;gap:6px;align-items:flex-start}',
    '.dkpm-rel div{min-width:58px;text-align:center;background:#0d0d0d;border:1px solid #d4af37;border-radius:10px;padding:8px 4px 6px}',
    '.dkpm-rel b{display:block;font-family:Oswald,"Arial Narrow",sans-serif;font-size:28px;line-height:1;color:#fff;font-variant-numeric:tabular-nums}',
    '.dkpm-rel small{display:block;margin-top:4px;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#d4af37}',
    '.dkpm-rt{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#d9d4cc;margin:0 0 6px;text-align:center}',
    '.dkpm-g{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(230px,1fr);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;scrollbar-width:none}',
    '.dkpm-g::-webkit-scrollbar{display:none}',
    '.dkpm-c{scroll-snap-align:start;background:#fff;color:#141414;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;text-decoration:none!important;position:relative;border:2px solid #d4af37}',
    '.dkpm-f{background:#f6f4f1;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center}',
    '.dkpm-f img{width:82%;height:82%;object-fit:contain}',
    '.dkpm-pct{position:absolute;top:10px;left:10px;background:#800020;color:#fff;font:700 14px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.04em;padding:6px 9px;border-radius:6px}',
    '.dkpm-d{padding:12px 14px 14px;display:flex;flex-direction:column;gap:4px;flex:1}',
    '.dkpm-n{font-weight:700;font-size:14px;line-height:1.3;min-height:2.6em}',
    '.dkpm-a{color:#8a847c;text-decoration:line-through;font-size:13px}',
    '.dkpm-p{font-family:Oswald,"Arial Narrow",sans-serif;font-size:26px;font-weight:600;line-height:1.05}',
    '.dkpm-tr{color:#800020;font-weight:700;font-size:13.5px}',
    '.dkpm-q{margin-top:6px;font-size:12.5px;font-weight:700;color:#141414;background:#f6e7bd;border-radius:6px;padding:5px 8px;align-self:flex-start}',
    '.dkpm-q.ag{background:#eee;color:#8a847c}',
    '.dkpm-btn{margin-top:auto;display:block;text-align:center;background:#C9A227;color:#141414;font:700 14px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:13px 10px;border-radius:8px}',
    '.dkpm-d .dkpm-btn{margin-top:10px}',
    '.dkpm-c.ag .dkpm-btn{background:#ddd;color:#777}',
    '.dkpm-ej{position:absolute;top:0;right:0;background:#36d36a;color:#141414;font:700 10px/1 Inter,sans-serif;padding:4px 8px;border-radius:0 0 0 8px;letter-spacing:.08em}',
    '@media(min-width:768px){.dkpm{padding:36px 24px 32px}.dkpm-t{font-size:44px}.dkpm-g{grid-auto-flow:row;grid-template-columns:repeat(auto-fit,minmax(240px,300px));justify-content:center;overflow:visible}}',
    /* sello en listados */
    '.dkpm-sello{position:absolute;z-index:4;left:8px;bottom:8px;background:#800020;color:#fff;font:700 12px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:6px 8px;border-radius:6px;pointer-events:none;box-shadow:0 2px 6px rgba(0,0,0,.2);text-align:center}',
    '.dkpm-sello small{display:block;font:600 10px/1.2 Inter,sans-serif;letter-spacing:0;text-transform:none;color:#f6e7bd;margin-top:2px}',
    /* aviso en la ficha */
    '.dkpm-fi{margin:10px 0 14px;background:#141414;color:#fff;border:1px solid #d4af37;border-radius:12px;padding:12px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}',
    '.dkpm-fi .dkpm-t{font-size:20px}',
    '.dkpm-fi .dkpm-rel div{min-width:44px;padding:6px 3px 4px}',
    '.dkpm-fi .dkpm-rel b{font-size:20px}',
    '.dkpm-fi .dkpm-rel small{font-size:9px}',
    '.dkpm-fi .dkpm-q{margin:0}',
    ''
  ].join('');

  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }
  function camino(u) { try { return new URL(u, location.origin).pathname.replace(/\/+$/, '/'); } catch (e) { return ''; } }
  function dd(n) { return (n < 10 ? '0' : '') + n; }

  var P = null, fin = 0, relojes = [], stock = {};

  function restante() { return fin - Date.now(); }
  function partes(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function relojHTML() {
    return '<div class="dkpm-rel" data-dkpm-rel>' + ['d', 'h', 'm', 's'].map(function (k) {
      return '<div><b data-k="' + k + '">00</b><small>' + { d: 'días', h: 'horas', m: 'min', s: 'seg' }[k] + '</small></div>';
    }).join('') + '</div>';
  }
  function tic() {
    if (restante() <= 0) { apagar(); return; }
    var p = partes(restante());
    document.querySelectorAll('[data-dkpm-rel] b').forEach(function (b) { var v = dd(p[b.getAttribute('data-k')]); if (b.textContent !== v) b.textContent = v; });
    document.querySelectorAll('[data-dkpm-corto]').forEach(function (e) {
      var v = 'Termina en ' + (p.d ? p.d + 'd ' : '') + p.h + 'h ' + dd(p.m) + 'm';
      if (e.textContent !== v) e.textContent = v;
    });
  }
  function apagar() {
    clearInterval(relojes.pop());
    document.querySelectorAll('.dkpm, .dkpm-sello, .dkpm-fi').forEach(function (e) { e.remove(); });
    P = null;
  }

  /* stock real: suma de las variantes disponibles (null = sin límite cargado → se usa el cupo) */
  function leerStock(pr, cb) {
    var key = camino(pr.url);
    if (stock[key] !== undefined) return cb(stock[key]);
    fetch(key, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html');
      var c = d.querySelector('#single-product [data-variants], [data-variants]');
      var vs = []; try { vs = JSON.parse(c.getAttribute('data-variants')); } catch (e) { }
      var tot = 0, sinLim = false, img = '', pre = null;
      vs.forEach(function (v) { if (!v.available) return; if (v.stock == null) sinLim = true; else tot += v.stock; if (!img && v.image_url) img = v.image_url; if (typeof v.price_number === 'number' && (pre === null || v.price_number < pre)) pre = v.price_number; });
      stock[key] = { n: vs.length ? (sinLim ? null : tot) : undefined, img: img, p: pre };
      cb(stock[key]);
    }).catch(function () { stock[key] = { n: undefined, img: '' }; cb(stock[key]); });
  }
  /* "Quedan X": el menor entre cupo y stock real. 0 = Agotado. Sin dato: no se muestra nada. */
  function quedan(pr, s) {
    var cupo = typeof pr.cupo === 'number' ? pr.cupo : null, real = s && s.n;
    var x = real === undefined || real === null ? cupo : (cupo === null ? real : Math.min(cupo, real));
    /* si la tienda ya no tiene el precio promo (se agotó el cupo y volvió al precio normal) */
    if (s && typeof s.p === 'number' && pr.precio_promo && s.p > pr.precio_promo * 1.01) return { n: 0, txt: 'Agotado en promo' };
    if (x === null || x === undefined) return { n: null, txt: '' };
    if (x <= 0) return { n: 0, txt: 'Agotado' };
    return { n: x, txt: 'Quedan ' + x + ' a precio promo' };
  }

  function etiqueta(pr) { return pr.ahorro_texto || (pr.descuento_pct ? pr.descuento_pct + '% OFF' : ''); }

  function tarjeta(pr) {
    var a = document.createElement('a');
    a.className = 'dkpm-c'; a.href = camino(pr.url) || '#';
    a.innerHTML =
      (etiqueta(pr) ? '<span class="dkpm-pct">' + esc(etiqueta(pr)) + '</span>' : '') +
      '<div class="dkpm-f"><img alt="' + esc(pr.nombre) + '" loading="lazy" ' + (pr.imagen ? 'src="' + esc(pr.imagen) + '"' : '') + '></div>' +
      '<div class="dkpm-d"><div class="dkpm-n">' + esc(pr.nombre) + '</div>' +
      (pr.precio_antes ? '<div class="dkpm-a">' + plata(pr.precio_antes) + '</div>' : '') +
      '<div class="dkpm-p">' + plata(pr.precio_promo) + '</div>' +
      (pr.precio_transferencia ? '<div class="dkpm-tr">' + plata(pr.precio_transferencia) + ' con transferencia</div>' : '') +
      '<div class="dkpm-q" hidden></div>' +
      '<span class="dkpm-btn">Ver producto</span></div>';
    leerStock(pr, function (s) {
      var im = a.querySelector('img'); if (!im.getAttribute('src') && s.img) im.src = s.img.replace(/^\/\//, 'https://');
      var k = quedan(pr, s), e = a.querySelector('.dkpm-q');
      if (k.txt) { e.hidden = false; e.textContent = k.txt; if (k.n === 0) { e.classList.add('ag'); a.classList.add('ag'); a.querySelector('.dkpm-btn').textContent = 'Agotado'; } }
    });
    return a;
  }

  function cartelInicio() {
    var slot = document.querySelector('[data-drk="portada"]');
    if (!slot || document.querySelector('.dkpm')) return;
    var sec = slot.closest('section') || slot.parentElement;
    var box = document.createElement('section');
    box.className = 'dkpm'; box.setAttribute('aria-label', P.titulo || 'Promo de la semana');
    box.innerHTML = (ejemplo ? '<span class="dkpm-ej">EJEMPLO</span>' : '') +
      '<div class="dkpm-in"><div class="dkpm-cab"><div><span class="dkpm-k">Por tiempo limitado</span>' +
      '<h2 class="dkpm-t">' + esc(P.titulo || 'PROMO DE LA SEMANA') + '</h2>' +
      (P.bajada ? '<p class="dkpm-b">' + esc(P.bajada) + '</p>' : '') + '</div>' +
      '<div><p class="dkpm-rt">Termina en</p>' + relojHTML() + '</div></div>' +
      '<div class="dkpm-g"></div></div>';
    var g = box.querySelector('.dkpm-g');
    P.productos.forEach(function (pr) { g.appendChild(tarjeta(pr)); });
    sec.parentNode.insertBefore(box, sec.nextSibling);
  }

  function sellos() {
    var mapa = {};
    P.productos.forEach(function (pr) { mapa[camino(pr.url)] = pr; });
    document.querySelectorAll('.js-item-product, .js-product-container.product-item').forEach(function (c) {
      if (c.closest('.dkpm') || c.querySelector('.dkpm-sello')) return;
      var l = c.querySelector('a[href*="/productos/"]'); if (!l) return;
      var pr = mapa[camino(l.href)]; if (!pr) return;
      var im = c.querySelector('a.js-product-item-image-link-private') || l, f = im.parentElement || im;
      if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
      var s = document.createElement('span'); s.className = 'dkpm-sello';
      s.innerHTML = 'Promo' + (pr.ahorro_texto ? ' · ' + esc(pr.ahorro_texto) : (pr.descuento_pct ? ' ' + esc(pr.descuento_pct) + '%' : '')) + '<small data-dkpm-corto></small>';
      f.appendChild(s);
    });
  }

  function avisoFicha() {
    var sp = document.querySelector('#single-product'); if (!sp || document.querySelector('.dkpm-fi')) return;
    var pr = null, aca = camino(location.href);
    P.productos.forEach(function (x) { if (camino(x.url) === aca) pr = x; });
    if (!pr) {
      var c = sp.querySelector('[data-variants]'), id = 0;
      try { id = JSON.parse(c.getAttribute('data-variants'))[0].product_id; } catch (e) { }
      P.productos.forEach(function (x) { if (id && +x.product_id === +id) pr = x; });
    }
    if (!pr) return;
    var precio = sp.querySelector('.js-price-display, #price_display'); if (!precio) return;
    var ancla = precio.closest('[data-store^="product-price"], .price-container, .js-price-container') || precio.parentElement;
    var b = document.createElement('div'); b.className = 'dkpm-fi';
    b.innerHTML = '<div><div class="dkpm-t">' + esc(P.titulo || 'PROMO DE LA SEMANA') + '</div><div class="dkpm-q" hidden></div></div>' + relojHTML();
    ancla.parentNode.insertBefore(b, ancla.nextSibling);
    leerStock(pr, function (s) { var k = quedan(pr, s), e = b.querySelector('.dkpm-q'); if (k.txt) { e.hidden = false; e.textContent = k.txt; if (k.n === 0) e.classList.add('ag'); } });
  }

  function aplicar() { if (!P) return; cartelInicio(); sellos(); avisoFicha(); tic(); }

  fetch(RAW + ARCH + '?t=' + Math.floor(Date.now() / 300000), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || j.activa !== true || !j.productos || !j.productos.length) return;
    var ini = Date.parse(j.inicio || ''), f = Date.parse(j.fin || '');
    if (!f || isNaN(f) || Date.now() >= f) return;
    if (ini && !isNaN(ini) && Date.now() < ini) return;
    P = j; fin = f;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var go = function () {
      aplicar();
      relojes.push(setInterval(tic, 1000));
      /* los listados cargan productos de a tandas: volver a poner sellos */
      new MutationObserver(function (ms) { if (P && ms.some(function (m) { return !(m.target.closest && m.target.closest('.dkpm, .dkpm-sello, .dkpm-fi')); })) { clearTimeout(go.t); go.t = setTimeout(sellos, 250); } }).observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }).catch(function () { });
})();
