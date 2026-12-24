/* Drakofit · script propio del borrador Ipanema (NO es el de la tienda publicada).
   Se carga desde un bloque de código del pie del borrador. Funciones:
   1) Carteles en combos (Ahorrás / Rinde / c/u / Envío gratis CABA)
   2) Reloj de despacho real en la franja negra de arriba (hora Argentina, corte 11:00 lun a vie)
   3) (el carrito ahora vive en carrito.js)
   4) Solicitar stock por WhatsApp en la ficha cuando el sabor está agotado */
(function () {
  if (window.__drkIpa) return; window.__drkIpa = 1;
  var WSP = '5491176387287';
  var CDN = 'https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@b8f038bc3e559b28a11c0251926646e66302d337/ipanema/prediseno/assets/';
  var GRATIS_CABA = 80000, GRATIS_PAIS = 140000, CORTE = 11;

  var css = [
    /* combos */
    '.dkc-ah{position:absolute;z-index:3;left:0;right:0;bottom:0;background:#141414;color:#e3c562;font-family:Oswald,"Arial Narrow",sans-serif;font-weight:600;font-size:15px;letter-spacing:.6px;text-transform:uppercase;text-align:center;padding:5px 6px 4px;pointer-events:none}',
    '.dkc-env{position:absolute;z-index:3;left:8px;bottom:34px;background:#1F6F3F;color:#fff;font-size:11px;font-weight:700;letter-spacing:.3px;text-transform:uppercase;padding:4px 8px;border-radius:4px;pointer-events:none}',
    '.dkc-env.solo{bottom:8px}',
    '.dkc-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}',
    '.dkc-chips span{font-size:12px;font-weight:600;line-height:1;padding:5px 9px;border-radius:999px;white-space:nowrap;background:#f6f4f1;color:#4a4540;border:1px solid #e6e1da}',
    /* reloj en la franja */
    '.dkd-r{display:inline-flex;gap:3px;margin-left:8px;vertical-align:middle;font-variant-numeric:tabular-nums}',
    '.dkd-r b{background:#c9a227;color:#141414;border-radius:4px;padding:0 5px;font-weight:700}',
    /* solicitar stock */
    '.dks-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px;padding:14px 16px;border-radius:8px;background:#25D366;color:#fff!important;font-weight:700;font-size:15px;text-decoration:none;border:0;box-shadow:0 0 12px rgba(37,211,102,.35)}',
    '.dks-btn:hover{filter:brightness(1.05)}',
    '.dks-nota{margin:10px 0 14px;padding:10px 12px;border-radius:10px;background:#fbf3f4;border:1px solid #ecd3d8;font-size:13.5px;line-height:1.45;color:#800020;text-align:center}',
    '.dks-nota b{display:block;font-size:14.5px;font-weight:800;color:#800020}',
    '.dks-oculto{display:none!important}',
    '.dks-btn.en-fila{margin-top:0;flex:1 1 auto;min-height:50px;font-size:16px}',
    /* ventanita "Agregar al carrito" de los listados: la columna del botón quedaba en 0 y el verde salía cortado */
    '.quickshop-actions:has(.dks-btn){grid-template-columns:auto minmax(0,1fr)!important;grid-auto-flow:row!important}',
    '.product-button-container:has(> .dks-btn){width:100%;min-width:0}',
    '.quickshop-actions > .dks-nota{grid-column:1 / -1;margin-top:4px}',
    '.product-button-container > .dks-btn.en-fila{width:100%;box-sizing:border-box;white-space:nowrap;padding:12px 10px}',
    /* ficha sin ningún sabor con stock: no hay cantidad, el botón ocupa todo el ancho */
    '.product-button-container.dks-solo{grid-column:1 / -1;width:100%}',
    /* listados: Solicitar stock en las tarjetas sin stock (donde iría "Agregar al carrito") */
    '.dksl{display:flex;flex-direction:column;gap:6px;margin-top:10px}',
    '.dksl-sel{width:100%;height:36px;padding:0 10px;border:1px solid #d9d3ca;border-radius:6px;background:#fff;color:#141414;font:500 13px Inter,Arial,sans-serif;cursor:pointer}',
    '.dksl .dks-btn{margin:0;min-height:46px;padding:10px 8px;border-radius:4px;box-shadow:none;font:500 15px/1.1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}',
    '.dksl .dks-btn svg{flex:0 0 auto;width:17px;height:17px}',
    '@media (max-width:767px){.dksl .dks-btn{min-height:40px;font-size:13px;letter-spacing:.03em;gap:6px}.dksl-sel{height:34px;font-size:12px}}',
    ''
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function num(t) { var l = (t || '').replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.'); var n = parseFloat(l); return isNaN(n) ? null : n; }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function ar() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })); }
  function dd(n) { return (n < 10 ? '0' : '') + n; }
  function pon(el, h) { if (el && el._dkh !== h) { el._dkh = h; el.innerHTML = h; } }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

  /* ---------- 2) Despacho ---------- */
  function despacho() {
    var a = ar(), d = a.getDay(), h = a.getHours();
    if (d >= 1 && d <= 5 && h < CORTE) {
      var r = (CORTE - h) * 3600 - a.getMinutes() * 60 - a.getSeconds();
      return { hoy: true, hh: dd(Math.floor(r / 3600)), mm: dd(Math.floor(r % 3600 / 60)), ss: dd(r % 60) };
    }
    return { hoy: false, prox: (d === 5 || d === 6 || d === 0) ? 'el lunes' : 'mañana' };
  }
  var franja = [];
  function buscarFranja() {
    if (franja.length) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (/Ped[ií] antes de las 11 y despachamos hoy/.test(n.nodeValue) && n.parentNode && !n.parentNode.closest('#dkh')) {
        var el = n.parentNode; if (el.dataset.dkd) continue; el.dataset.dkd = 1; franja.push(el);
      }
    }
  }
  function pintarFranja() {
    buscarFranja();
    var x = despacho();
    franja.forEach(function (el) {
      pon(el, window.drkVac && drkVac() ? 'Estamos de vacaciones: reservá y despachamos desde ' + drkVacDatos.DIA : x.hoy
        ? 'Pedí antes de las 11 y despachamos hoy <span class="dkd-r" aria-label="Cierra en ' + x.hh + ' horas ' + x.mm + ' minutos"><b>' + x.hh + '</b>:<b>' + x.mm + '</b>:<b>' + x.ss + '</b></span>'
        : 'Pedí hoy y despachamos ' + x.prox + ' · corte 11:00 de lunes a viernes');
    });
  }

  /* ---------- 1) Combos ---------- */
  // Ahorrás = precio de los productos sueltos − combo, con transferencia (recalculado el 10/12/2026 con los precios de la tienda;
  // si cambian los precios hay que recalcular). Rinde = una toma por día. Ahorros menores a $1.000 no se muestran.
  var COMBOS = {
    /* proteína + creatina */
    '1-proteina-one-fit-1-creatina-ena-doypack-1ehtq': { ah: '$3.100', r: 'Rinde 1 mes' },
    '1-proteina-one-fit-1-creatina-star-nutrition-doypack-1b2q4': { ah: '$1.600', r: 'Rinde 1 mes' },
    '2-porteinas-one-fit-1-creatina-ena-doypack-1ywei': { ah: '$6.600', r: 'Rinde 2 meses' },
    '2-porteinas-one-fit-1-creatina-star-nutrition-doypack-wmd4j': { ah: '$4.100', r: 'Rinde 2 meses' },
    'combo-masa-muscular': { ah: '$9.500', r: 'Rinde 1 mes' },
    'combo-proteina-creatina-ena': { ah: '$8.500', r: 'Rinde 1 mes' },
    'combo-fuerza-premium': { ah: '$3.100', r: 'Rinde 1 mes' },
    'combo-body-advance-creatina-one-fit': { ah: '$1.600', r: 'Rinde 1 mes' },
    'combo-ena-truemade-whey-2lb-creatina-monohidrato-300g': { ah: '$2.500', r: 'Rinde 1 mes' },
    'combo-proteina-vegana-creatina': { r: 'Rinde 1 mes' },
    'of-prot-crea': { ah: '$2.800', r: 'Rinde 1 mes' },
    'of-prot-2crea': { ah: '$3.800', r: 'Creatina para 2½ meses' },
    'of-2xprot-2xcrea': { ah: '$5.800', r: 'Rinde 2 meses' },
    'of-prot-crea-mag': { ah: '$4.000', r: 'Rinde 1 mes' },
    /* proteínas */
    'combo-duo-whey-ena': { ah: '$14.900', r: 'Rinde 2 meses', cu: 2 },
    'of-2xprot': { ah: '$3.900', r: 'Rinde 2 meses', cu: 2 },
    'of-prot-mag': { ah: '$3.100', r: 'Rinde 1 mes' },
    'combo-shaker-proteina-gold': { ah: '$1.100', r: 'Rinde 1 mes' },
    /* creatinas */
    '3-creatinas-one-fit-200g-pote-13lj4': { ah: '$9.200', r: 'Rinde 4 meses', cu: 3 },
    'combo-2x-creatina-ena-monohidrato-300g': { ah: '$1.100', r: 'Rinde 4 meses', cu: 2 },
    'of-crea-mag': { ah: '$2.000' },
    /* otros */
    'combo-performance': { ah: '$4.100' },
    'combo-recuperacion-articular': { ah: '$1.700' },
    /* hoy salen más caros que sueltos (10/12/2026): sin "Ahorrás" hasta que el dueño decida */
    '2-proteinas-body-advance-5p6oo': { r: 'Rinde 2 meses' },
    '2-proteinas-body-advance-1-creatina-ena-1b76s': { r: 'Rinde 2 meses' },
    '2-proteinas-body-advance-1-creatina-star-nutrition-doypack-1uhlp': { r: 'Rinde 2 meses' },
    '3-creatinas-star-nutrition-300g-doypack-1v499': { r: 'Rinde 6 meses' }
  };
  function slugDe(card) {
    var a = card.querySelector('a[href*="/productos/"]'); if (!a) return '';
    var m = a.getAttribute('href').match(/\/productos\/([^/?#]+)/); return m ? m[1] : '';
  }
  function carteles() {
    document.querySelectorAll('.js-product-container.product-item, .js-item-product.product-item').forEach(function (card) {
      if (card.dataset.dkc) return;
      var c = COMBOS[slugDe(card)]; if (!c) return; card.dataset.dkc = 1;
      var img = card.querySelector('.product-item-image-container');
      var tr = card.querySelector('.js-payment-discount-price-product-container');
      var precioT = tr ? num((tr.textContent.match(/\$[\d.,]+/) || [''])[0]) : null;
      if (img) {
        if (getComputedStyle(img).position === 'static') img.style.position = 'relative';
        if (c.ah) img.insertAdjacentHTML('beforeend', '<span class="dkc-ah">Ahorrás ' + c.ah + '</span>');
        if (precioT && precioT >= GRATIS_CABA) img.insertAdjacentHTML('beforeend', '<span class="dkc-env' + (c.ah ? '' : ' solo') + '">Envío gratis CABA</span>');
      }
      var nom = card.querySelector('.product-item-name');
      var chips = '<span>' + esc(c.r) + '</span>';
      if (c.cu && precioT) chips += '<span>' + plata(precioT / c.cu) + ' c/u</span>';
      if (nom) nom.insertAdjacentHTML('afterend', '<div class="dkc-chips">' + chips + '</div>');
    });
  }

  /* ---------- 4) Solicitar stock ---------- */
  var WA = '<svg viewBox="0 0 24 24" fill="#fff" width="19" height="19" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm4.52 11.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>';
  /* Solicitar stock: en la ficha y en la ventanita "Agregar al carrito" de los listados */
  function stock() {
    document.querySelectorAll('#single-product form.js-product-form, #quickshop-modal form.js-product-form').forEach(stock1);
  }
  var ultimo = '';
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.js-quickshop-modal-open'); if (!t) return;
    var c = t.closest('.js-item-product'), l = c && c.querySelector('a[href*="/productos/"]'); ultimo = l ? l.href : '';
  }, true);
  function stock1(form) {
    var btn = form.querySelector('input.js-addtocart:not(.js-addtocart-placeholder), button.js-addtocart:not(.js-addtocart-placeholder)') || form.querySelector('.js-addtocart'); if (!btn) return;
    var sin = btn.disabled || btn.classList.contains('nostock') || /sin stock/i.test(btn.value || btn.textContent || '');
    var a = form.querySelector('.dks-btn'), nota = form.querySelector('.dks-nota');
    if (!sin) { if (a) a.remove(); if (nota) nota.remove(); btn.classList.remove('dks-oculto'); return; }
    var qs = form.closest('#quickshop-modal');
    var nombre = ((qs ? qs.querySelector('.js-item-name, .js-quickshop-modal-title, h2, h3') : document.querySelector('.js-product-name')) || {}).textContent || document.title;
    var link = qs ? ((qs.querySelector('a[href*="/productos/"]') || {}).href || ultimo) : location.href;
    var vars = [].map.call(form.querySelectorAll('select.js-variation-option'), function (s) {
      var lab = form.querySelector('label[for="' + s.id + '"]'); return (lab ? lab.textContent.replace(/:.*$/, '').trim() + ': ' : '') + s.value;
    }).join(' / ');
    var cant = (form.querySelector('input[name="quantity"]') || {}).value || '1';
    var msg = 'Hola! Quiero solicitar: ' + nombre.trim() + (vars ? ' / ' + vars : '') + ' / Cantidad: ' + cant + (link ? ' / ' + link.split('?')[0] : '');
    var href = 'https://wa.me/' + WSP + '?text=' + encodeURIComponent(msg);
    if (!a) {
      a = document.createElement('a'); a.className = 'dks-btn'; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = WA + ' Solicitar stock';
      a.setAttribute('aria-label', 'Solicitar stock por WhatsApp');
      /* va en el lugar del botón gris "Sin stock" */
      a.classList.add('en-fila');
      btn.parentNode.insertBefore(a, btn.nextSibling);
      var ref = btn.closest('.product-actions') || btn.parentNode;
      nota = document.createElement('div'); nota.className = 'dks-nota';
      nota.innerHTML = '<b>Este sabor está agotado.</b> Mandanos el mensaje armado y lo traemos para vos: te confirmamos precio y cuándo llega.';
      ref.parentNode.insertBefore(nota, ref.nextSibling);
    }
    btn.classList.add('dks-oculto');
    a.href = href;
    /* si el tema escondió la cantidad (ningún sabor con stock), el botón va a lo ancho */
    var cq = form.querySelector('.form-quantity-container, .js-quantity');
    a.parentNode.classList.toggle('dks-solo', !cq || !cq.offsetParent);
  }

  /* Solicitar stock en las tarjetas de los listados que no tienen ningún sabor con stock */
  function listado() {
    document.querySelectorAll('.js-item-product[data-variants]').forEach(function (c) {
      if (c.dataset.dksl || c.closest('#quickshop-modal')) return;
      var j; try { j = JSON.parse(c.getAttribute('data-variants') || ''); } catch (e) { return; }
      if (!j || !j.length) return;
      c.dataset.dksl = '1';
      if (j.some(function (v) { return v.available; })) return;
      var info = c.querySelector('.product-item-information') || c;
      var l = c.querySelector('a[href*="/productos/"]');
      var link = l ? l.href.split('?')[0] : '';
      var nombre = ((c.querySelector('.js-item-name') || {}).textContent || '').trim();
      var vs = [], vistos = {};
      j.forEach(function (v) {
        var n = [v.option0, v.option1, v.option2].filter(function (x) { return x; }).join(' / ');
        if (n && !vistos[n]) { vistos[n] = 1; vs.push(n); }
      });
      var box = document.createElement('div'); box.className = 'dksl';
      var sel = null;
      if (vs.length > 1) {
        sel = document.createElement('select'); sel.className = 'dksl-sel'; sel.setAttribute('aria-label', 'Elegí cuál querés solicitar');
        sel.innerHTML = vs.map(function (n) { return '<option>' + esc(n) + '</option>'; }).join('');
        box.appendChild(sel);
      }
      var a = document.createElement('a'); a.className = 'dks-btn'; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'Solicitar stock por WhatsApp');
      a.innerHTML = WA + ' Solicitar stock';
      function armar() {
        var elegido = sel ? sel.value : (vs[0] || '');
        var msg = 'Hola! Quiero solicitar: ' + nombre + (elegido ? ' - ' + elegido : '') + ' / Cantidad: 1' + (link ? ' / ' + link : '');
        a.href = 'https://wa.me/' + WSP + '?text=' + encodeURIComponent(msg);
      }
      armar();
      if (sel) sel.addEventListener('change', armar);
      box.addEventListener('click', function (e) { e.stopPropagation(); });
      box.appendChild(a);
      info.appendChild(box);
    });
  }

  function todo() { try { carteles(); } catch (e) {} try { stock(); } catch (e) {} try { listado(); } catch (e) {} }
  todo(); pintarFranja();
  setInterval(function () { try { pintarFranja(); } catch (e) {} }, 1000);
  var pend = 0;
  new MutationObserver(function () { if (pend) return; pend = setTimeout(function () { pend = 0; todo(); }, 120); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'value', 'class'] });
  document.addEventListener('change', function () { setTimeout(stock, 150); }, true);
  document.addEventListener('click', function () { setTimeout(stock, 250); }, true);
})();
