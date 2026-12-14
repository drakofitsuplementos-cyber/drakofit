/* Drakofit · PROMO DE LA SEMANA (borrador Ipanema)
   Lee promo.json de la rama main (como las reseñas). Se muestra solo si:
   "activa" es true, ya empezó ("inicio") y no terminó ("fin"). Si falta el archivo, no se muestra nada.
   - Franja compacta en el inicio, debajo de la portada: tarjetas chicas + cuenta regresiva real.
   - Sello PROMO en los listados y una línea discreta en la ficha de esos productos.
   Precio grande = precio por transferencia (como en el resto de la tienda).
   Stock: "Quedan X" = suma de TODOS los sabores (tope: cupo). Agotado solo si esa suma es 0.
   Si la tienda ya no tiene el precio promo en ningún sabor (volvió al normal), ese producto se oculta sin aviso.
   Vista de ejemplo: ?drk=promo usa promo-ejemplo.json (?drk=normal lo saca). Al llegar a "fin" se oculta solo. */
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
  var DTO = 0.85; /* 15% por transferencia */

  var css = [
    '.dkpm{background:#FBF8F2;padding:18px 16px;font-family:Inter,system-ui,sans-serif;color:#141414}',
    '.dkpm-in{max-width:1160px;margin:0 auto;border:1px solid #d4af37;border-radius:14px;background:#fff;padding:14px 14px 12px;position:relative}',
    '.dkpm-cab{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;margin-bottom:12px}',
    '.dkpm-k{display:inline-block;background:#800020;color:#fff;font:700 11px/1 Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:6px 9px;border-radius:999px}',
    '.dkpm-b{display:block;margin-top:5px;color:#6b655d;font-size:12.5px}',
    '.dkpm-rel{display:flex;align-items:center;gap:5px;font:700 11px/1 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#800020;white-space:nowrap}',
    '.dkpm-rel span{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:42px;height:44px;background:#800020;color:#f6e7bd;border-radius:8px;font:600 9px/1 Inter,sans-serif;letter-spacing:.08em;box-shadow:0 2px 6px rgba(128,0,32,.25)}',
    '.dkpm-rel b{font-family:Oswald,"Arial Narrow",sans-serif;font-weight:600;font-size:21px;line-height:1;color:#fff;font-variant-numeric:tabular-nums;margin-bottom:2px}',
    '.dkpm-rel i{display:none}',
    '.dkpm-rel em{font-style:normal;margin-right:2px}',
    '@keyframes dkpmLat{0%,100%{opacity:1}50%{opacity:.55}}',
    '.dkpm-g{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(280px,90%);gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:2px}',
    '.dkpm-g::-webkit-scrollbar{display:none}',
    '.dkpm-c{scroll-snap-align:start;display:flex;flex-direction:column;gap:8px;border:1px solid #ece6dc;border-radius:10px;padding:10px;background:#fff}',
    '.dkpm-c[hidden]{display:none}',
    '.dkpm-l{display:flex;gap:12px;align-items:center;text-decoration:none!important;color:#141414!important}',
    '.dkpm-ac{display:flex;gap:6px;align-items:stretch}',
    '.dkpm-ac select{flex:1 1 auto;min-width:0;height:40px;border:1px solid #ddd5c8;border-radius:8px;padding:0 8px;font:500 13px Inter,sans-serif;background:#fff;color:#141414}',
    '.dkpm-btn{flex:1 0 auto;height:40px;border:0;border-radius:8px;background:#800020;color:#fff;font:700 13.5px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:0 14px;cursor:pointer}',
    '.dkpm-btn:hover{filter:brightness(1.12)}',
    '.dkpm-btn[disabled]{opacity:.75}',
    '.dkpm-c:hover{border-color:#d4af37}',
    '.dkpm-f{flex:0 0 96px;height:96px;border-radius:8px;background:#F6F4F1;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}',
    '.dkpm-f img{width:100%;height:100%;object-fit:cover;transform:scale(1.42)}',
    '.dkpm-d{min-width:0;display:flex;flex-direction:column;gap:1px}',
    '.dkpm-n{font-weight:600;font-size:14px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.dkpm-pr{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}',
    '.dkpm-p{font-family:Oswald,"Arial Narrow",sans-serif;font-size:23px;font-weight:600;color:#800020;line-height:1.1}',
    '.dkpm-ct{font-size:11.5px;color:#800020;font-weight:600}',
    '.dkpm-a{font-size:12px;color:#8a847c}',
    '.dkpm-a s{margin-right:6px}',
    '.dkpm-pct{color:#1f6f3f;font-weight:700}',
    '.dkpm-q{align-self:flex-start;margin-top:4px;display:inline-flex;align-items:center;gap:5px;background:#f6e7bd;color:#800020;border:1px solid #d4af37;border-radius:999px;padding:4px 10px;font:700 12px/1.1 Inter,sans-serif;white-space:nowrap}',
    '@media(max-width:767px){.dkpm-f{flex-basis:80px;height:80px}.dkpm-q{font-size:11.5px;padding:4px 8px}}',
    '.dkpm-q:before{content:"";width:7px;height:7px;border-radius:50%;background:#800020;animation:dkpmLat 1.4s ease-in-out infinite}',
    '.dkpm-q.ag{background:#eee;color:#8a847c;border-color:#ddd}',
    '.dkpm-q.ag:before{display:none}',
    '.dkpm-q:empty{display:none}',
    '.dkpm-ej{position:absolute;top:-9px;right:12px;background:#36d36a;color:#141414;font:700 10px/1 Inter,sans-serif;padding:4px 7px;border-radius:6px;letter-spacing:.08em}',
    '@media(min-width:768px){.dkpm{padding:22px 24px}.dkpm-in{padding:16px 18px 14px}.dkpm-g{grid-auto-flow:row;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));overflow:visible}}',
    /* sello en listados */
    '.dkpm-sello{position:absolute;z-index:4;left:8px;bottom:8px;background:#800020;color:#fff;font:700 11px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:5px 7px;border-radius:5px;pointer-events:none}',
    /* línea en la ficha */
    '.dkpm-fi{margin:10px 0 12px;background:#FBF8F2;border:1px solid #d4af37;border-radius:10px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;color:#141414}',
    '.dkpm-fi>b{font:700 12px/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#800020;flex:1 0 100%}',
    '.dkpm-fi .dkpm-rel span{min-width:38px;height:40px}',
    '.dkpm-fi .dkpm-rel b{font-size:19px}',
    '.dkpm-fi .dkpm-q{margin:0;font-size:12.5px;padding:6px 11px}',
    ''
  ].join('');

  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }
  function camino(u) { try { return new URL(u, location.origin).pathname.replace(/\/+$/, '/'); } catch (e) { return ''; } }
  function dd(n) { return (n < 10 ? '0' : '') + n; }
  function num(t) { var l = (t || '').replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.'); var n = parseFloat(l); return isNaN(n) ? null : n; }

  var P = null, fin = 0, reloj = 0, info = {};

  function partes() {
    var s = Math.max(0, Math.floor((fin - Date.now()) / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function relojHTML() {
    return '<div class="dkpm-rel" data-dkpm-rel><em>Termina en</em>' +
      '<span><b data-k="d">0</b>días</span><span><b data-k="h">00</b>hs</span><span><b data-k="m">00</b>min</span><span><b data-k="s">00</b>seg</span></div>';
  }
  function corto() { var p = partes(); return (p.d ? p.d + 'd ' : '') + p.h + 'h ' + dd(p.m) + 'm'; }
  function tic() {
    if (Date.now() >= fin) { apagar(); return; }
    var p = partes();
    document.querySelectorAll('[data-dkpm-rel] b').forEach(function (b) { var k = b.getAttribute('data-k'), v = k === 'd' ? String(p.d) : dd(p[k]); if (b.textContent !== v) b.textContent = v; });
    document.querySelectorAll('[data-dkpm-corto]').forEach(function (e) { var v = corto(); if (e.textContent !== v) e.textContent = v; });
  }
  function apagar() {
    clearInterval(reloj);
    document.querySelectorAll('.dkpm, .dkpm-sello, .dkpm-fi').forEach(function (e) { e.remove(); });
    P = null;
  }

  /* Datos en vivo de la ficha: stock de todos los sabores y si algún sabor sigue con el precio promo. */
  function leer(pr, cb) {
    var key = camino(pr.url);
    var x = info[key];
    if (x && x.listo) return cb(x);
    if (x) { x.cbs.push(cb); return; }
    x = info[key] = { cbs: [cb] };
    var listo = function () { x.listo = 1; x.cbs.forEach(function (f) { f(x); }); x.cbs = []; };
    fetch(key, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html');
      var c = d.querySelector('#single-product [data-variants], [data-variants]');
      var vs = []; try { vs = JSON.parse(c.getAttribute('data-variants')); } catch (e) { }
      var tot = 0, sinLim = false, img = '', trMin = null;
      vs.forEach(function (v) {
        if (v.stock == null) { if (v.available) sinLim = true; } else tot += Math.max(0, v.stock);
        if (!img && v.image_url) img = v.image_url;
        var tr = num(v.price_with_payment_discount_short); if (tr === null && typeof v.price_number === 'number') tr = v.price_number * DTO;
        if (tr !== null && (trMin === null || tr < trMin)) trMin = tr;
      });
      x.ok = vs.length > 0; x.stock = sinLim ? null : tot; x.img = img; x.tr = trMin;
      var og = d.querySelector('meta[property="og:image"]'); if (!x.img && og) x.img = og.content;
      listo();
    }).catch(function () { x.ok = false; listo(); });
  }
  /* ¿sigue en promo? algún sabor con precio por transferencia igual al de la promo (1% de margen por redondeo) */
  function vigente(pr, x) { return !(x.ok && x.tr !== null && pr.precio_transferencia && x.tr > pr.precio_transferencia * 1.01); }
  function quedan(pr, x) {
    var cupo = typeof pr.cupo === 'number' ? pr.cupo : null, real = x.ok ? x.stock : undefined;
    var n = real === undefined || real === null ? cupo : (cupo === null ? real : Math.min(cupo, real));
    if (n === null || n === undefined) return { n: null, txt: '' };
    if (n <= 0) return { n: 0, txt: 'Agotado' };
    return { n: n, txt: 'Quedan ' + n + ' a precio promo' };
  }
  function antesTr(pr) { return pr.precio_antes ? pr.precio_antes * DTO : null; }
  function etiqueta(pr) {
    if (pr.ahorro_texto) return pr.ahorro_texto;
    var a = antesTr(pr); if (!a || !pr.precio_transferencia) return '';
    var pct = Math.round((1 - pr.precio_transferencia / a) * 100);
    return pct > 0 ? pct + '% OFF' : '';
  }

  function tarjeta(pr, box) {
    var a = document.createElement('div');
    a.className = 'dkpm-c'; a.hidden = true;
    var at = antesTr(pr), et = etiqueta(pr), url = camino(pr.url) || '#';
    a.innerHTML =
      '<a class="dkpm-l" href="' + esc(url) + '"><div class="dkpm-f"><img alt="' + esc(pr.nombre) + '" loading="lazy"' + (pr.imagen ? ' src="' + esc(pr.imagen) + '"' : '') + '></div>' +
      '<div class="dkpm-d"><div class="dkpm-n">' + esc(pr.nombre) + '</div>' +
      '<div class="dkpm-pr"><span class="dkpm-p">' + plata(pr.precio_transferencia) + '</span><span class="dkpm-ct">con transferencia</span></div>' +
      '<div class="dkpm-a">' + (at ? '<s>' + plata(at) + '</s>' : '') + (et ? '<span class="dkpm-pct">' + esc(et) + '</span>' : '') + '</div>' +
      (pr.precio_promo ? '<div class="dkpm-a">Tarjeta ' + plata(pr.precio_promo) + '</div>' : '') +
      '<div class="dkpm-q"></div></div></a>' +
      '<div class="dkpm-ac"><a class="dkpm-btn" href="' + esc(url) + '" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Ver producto</a></div>';
    leer(pr, function (x) {
      if (!vigente(pr, x)) { a.remove(); revisar(box); return; }
      var im = a.querySelector('img'); if (!im.getAttribute('src') && x.img) im.src = x.img.replace(/^\/\//, 'https://');
      var k = quedan(pr, x), e = a.querySelector('.dkpm-q');
      e.textContent = k.txt; if (k.n === 0) e.classList.add('ag');
      a.hidden = false; revisar(box);
      if (k.n !== 0) botonAgregar(a, url);
      else a.querySelector('.dkpm-ac').remove();
    });
    return a;
  }
  /* botón "Agregar al carrito" (con selector de sabor si hay más de uno con stock), usa drkSumar como el resto de la web */
  function botonAgregar(a, url) {
    if (!window.drkSumar) return;
    drkSumar.datos(url, function (o) {
      if (!o || !o.variantes.length) return;
      var ac = a.querySelector('.dkpm-ac');
      ac.innerHTML = drkSumar.selector(o, 'dkpm-sel') + '<button type="button" class="dkpm-btn">Agregar al carrito</button>';
      var se = ac.querySelector('select'), bt = ac.querySelector('button');
      bt.onclick = function () { drkSumar.agregar(o, se ? se.value : o.variantes[0].id, bt); };
    });
  }
  /* la franja se ve cuando hay al menos una tarjeta vigente */
  function revisar(box) {
    var g = box.querySelector('.dkpm-g');
    var vis = g.querySelectorAll('.dkpm-c:not([hidden])').length, pend = g.querySelectorAll('.dkpm-c[hidden]').length;
    box.hidden = !vis;
    if (!vis && !pend) box.remove();
  }

  function franjaInicio() {
    var slot = document.querySelector('[data-drk="portada"]');
    if (!slot || document.querySelector('.dkpm')) return;
    var sec = slot.closest('section') || slot.parentElement;
    var box = document.createElement('section');
    box.className = 'dkpm'; box.hidden = true; box.setAttribute('aria-label', P.titulo || 'Promo de la semana');
    box.innerHTML = '<div class="dkpm-in">' + (ejemplo ? '<span class="dkpm-ej">EJEMPLO</span>' : '') +
      '<div class="dkpm-cab"><div><span class="dkpm-k">' + esc(P.titulo || 'Promo de la semana') + '</span>' +
      (P.bajada ? '<span class="dkpm-b">' + esc(P.bajada) + '</span>' : '') + '</div>' + relojHTML() + '</div>' +
      '<div class="dkpm-g"></div></div>';
    var g = box.querySelector('.dkpm-g');
    P.productos.forEach(function (pr) { g.appendChild(tarjeta(pr, box)); });
    sec.parentNode.insertBefore(box, sec.nextSibling);
  }

  function sellos() {
    var mapa = {};
    P.productos.forEach(function (pr) { mapa[camino(pr.url)] = pr; });
    document.querySelectorAll('.js-item-product, .js-product-container.product-item').forEach(function (c) {
      if (c.closest('.dkpm') || c.dataset.dkpm) return;
      var l = c.querySelector('a[href*="/productos/"]'); if (!l) return;
      var pr = mapa[camino(l.href)]; if (!pr) return;
      c.dataset.dkpm = 1;
      leer(pr, function (x) {
        if (!P || !vigente(pr, x) || c.querySelector('.dkpm-sello')) return;
        var im = c.querySelector('a.js-product-item-image-link-private') || l, f = im.parentElement || im;
        if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
        var s = document.createElement('span'); s.className = 'dkpm-sello'; s.textContent = 'Promo de la semana';
        f.appendChild(s);
      });
    });
  }

  function lineaFicha() {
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
    leer(pr, function (x) {
      if (!P || !vigente(pr, x) || document.querySelector('.dkpm-fi')) return;
      var k = quedan(pr, x);
      var b = document.createElement('div'); b.className = 'dkpm-fi';
      b.innerHTML = '<b>Promo de la semana</b>' + relojHTML() + '<span class="dkpm-q' + (k.n === 0 ? ' ag' : '') + '">' + esc(k.txt) + '</span>';
      ancla.parentNode.insertBefore(b, ancla.nextSibling); tic();
    });
  }

  function aplicar() { if (!P) return; franjaInicio(); sellos(); lineaFicha(); tic(); }

  fetch(RAW + ARCH + '?t=' + Math.floor(Date.now() / 60000), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || j.activa !== true || !j.productos || !j.productos.length) return;
    var ini = Date.parse(j.inicio || ''), f = Date.parse(j.fin || '');
    if (!f || isNaN(f) || Date.now() >= f) return;
    if (ini && !isNaN(ini) && Date.now() < ini) return;
    P = j; fin = f;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var go = function () {
      aplicar();
      reloj = setInterval(tic, 1000);
      /* los listados cargan productos de a tandas: volver a poner sellos */
      new MutationObserver(function (ms) {
        if (P && ms.some(function (m) { return !(m.target.closest && m.target.closest('.dkpm, .dkpm-sello, .dkpm-fi')); })) { clearTimeout(go.t); go.t = setTimeout(sellos, 250); }
      }).observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }).catch(function () { });
})();
