/* Drakofit · script propio del borrador Ipanema (NO es el de la tienda publicada).
   Se carga desde un bloque de código del pie del borrador. Funciones:
   1) Carteles en combos (Ahorrás / Rinde / c/u / Envío gratis CABA)
   2) Reloj de despacho real en la franja negra de arriba (hora Argentina, corte 11:00 lun a vie)
   3) Barra del dragón (envío gratis) + despacho dentro del carrito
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
    /* carrito */
    '#dkg{margin:12px 0;padding:12px 14px 10px;border:1px solid #eee7dc;border-radius:12px;background:#fff;font-family:Inter,system-ui,sans-serif;color:#141414}',
    '#dkg .dkg-t{font-family:Oswald,"Arial Narrow",sans-serif;font-weight:600;color:#800020;font-size:15px;line-height:1.25}',
    '#dkg .dkg-t b{color:#141414}',
    '#dkg .dkg-z{position:relative;height:92px}',
    '#dkg .dkg-tr{position:absolute;left:0;right:0;bottom:22px;height:26px;border:2px solid #800020;border-radius:13px;background:#fff;overflow:hidden}',
    '#dkg .dkg-f{height:100%;width:0;background:linear-gradient(90deg,#5c0017,#800020 60%,#a3122f);transition:width .7s cubic-bezier(.2,.7,.2,1)}',
    '#dkg.ok .dkg-f{background:linear-gradient(90deg,#1F6F3F,#36d36a)}#dkg.ok .dkg-tr{border-color:#1F6F3F}',
    '#dkg .dkg-d{position:absolute;top:6px;left:0;transition:left .7s cubic-bezier(.2,.7,.2,1);pointer-events:none;animation:dkgFl 1.4s ease-in-out infinite}',
    '#dkg .dkg-d span{display:block;width:110px;height:60px;background:url(' + CDN + 'dragon-sprite.webp) no-repeat 0 0/4620px 60px;animation:dkgV 1.4s steps(42) infinite}',
    '#dkg .dkg-ll{position:absolute;left:0;right:0;bottom:46px;height:40px;opacity:0;transition:opacity .4s;pointer-events:none;background:url(' + CDN + 'llamas.webp) repeat-x 0 100%/auto 100%;transform-origin:50% 100%;animation:dkgLl .9s ease-in-out infinite}',
    '#dkg.ok .dkg-ll{opacity:1}',
    '#dkg .dkg-dp{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;border-top:1px dashed #e6e1da;margin-top:2px;padding-top:9px;font-size:13px;font-weight:600;text-align:center}',
    '#dkg .dkg-dp b{background:#141414;color:#e3c562;border-radius:4px;padding:1px 6px;font-family:Oswald,sans-serif;font-variant-numeric:tabular-nums}',
    '@keyframes dkgV{to{background-position:-4620px 0}}@keyframes dkgFl{0%,100%{translate:0 0}50%{translate:0 -4px}}@keyframes dkgLl{0%,100%{transform:scaleY(1)}35%{transform:scaleY(1.14)}70%{transform:scaleY(.94)}}',
    '.cart-summary-free-shipping-bar{display:none!important}',
    /* solicitar stock */
    '.dks-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px;padding:14px 16px;border-radius:8px;background:#25D366;color:#fff!important;font-weight:700;font-size:15px;text-decoration:none;border:0;box-shadow:0 0 12px rgba(37,211,102,.35)}',
    '.dks-btn:hover{filter:brightness(1.05)}',
    '.dks-nota{margin:8px 0 14px;font-size:13px;color:#4a4540;text-align:center}',
    '@media (prefers-reduced-motion:reduce){#dkg .dkg-d,#dkg .dkg-d span,#dkg .dkg-ll{animation:none}}'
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
      pon(el, x.hoy
        ? 'Pedí antes de las 11 y despachamos hoy <span class="dkd-r" aria-label="Cierra en ' + x.hh + ' horas ' + x.mm + ' minutos"><b>' + x.hh + '</b>:<b>' + x.mm + '</b>:<b>' + x.ss + '</b></span>'
        : 'Pedí hoy y despachamos ' + x.prox + ' · corte 11:00 de lunes a viernes');
    });
  }

  /* ---------- 1) Combos ---------- */
  // Ahorrás = precio de los productos sueltos − combo, con transferencia (calculado el 09/12/2026). Rinde = una toma por día.
  var COMBOS = {
    'of-prot-crea': { ah: '$2.800', r: 'Rinde 1 mes' },
    'combo-body-advance-creatina-one-fit': { ah: '$1.600', r: 'Rinde 1 mes' },
    'of-prot-2crea': { ah: '$3.800', r: 'Creatina para 2½ meses' },
    'combo-2x-creatina-ena-monohidrato-300g': { ah: '$1.100', r: 'Rinde 4 meses', cu: 2 },
    'of-2xprot': { ah: '$3.900', r: 'Rinde 2 meses', cu: 2 },
    'combo-proteina-vegana-creatina': { r: 'Rinde 1 mes' },
    'combo-ena-truemade-whey-2lb-creatina-monohidrato-300g': { r: 'Rinde 1 mes' },
    'combo-proteina-creatina-ena': { r: 'Rinde 1 mes' },
    '2-proteinas-body-advance-5p6oo': { r: 'Rinde 2 meses', cu: 2 },
    '2-proteinas-body-advance-1-creatina-ena-1b76s': { r: 'Rinde 2 meses' },
    'of-prot-crea-mag': { r: 'Rinde 1 mes' },
    'of-2xprot-2xcrea': { r: 'Rinde 2 meses' }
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

  /* ---------- 3) Carrito: barra del dragón + despacho ---------- */
  function subtotal() {
    var el = document.querySelector('.js-subtotal-price[data-priceraw]');
    if (el) { var raw = parseFloat(el.getAttribute('data-priceraw')); if (!isNaN(raw)) return raw / 100; }
    var t = document.querySelector('.js-cart-total');
    return t ? (num(t.textContent) || 0) : 0;
  }
  function barra() {
    var list = document.querySelector('.js-ajax-cart-list'); if (!list) return;
    var box = document.getElementById('dkg');
    var sub = subtotal(), lleno = list.children.length > 0 && sub > 0;
    if (!lleno) { if (box) box.style.display = 'none'; return; }
    if (!box) {
      box = document.createElement('div'); box.id = 'dkg';
      box.innerHTML = '<div class="dkg-t" aria-live="polite"></div><div class="dkg-z" aria-hidden="true"><div class="dkg-ll"></div><div class="dkg-tr"><div class="dkg-f"></div></div><div class="dkg-d"><span></span></div></div><div class="dkg-dp"></div>';
      list.parentNode.insertBefore(box, list.nextSibling);
    }
    box.style.display = '';
    var meta = sub < GRATIS_CABA ? GRATIS_CABA : GRATIS_PAIS, pct = Math.min(100, sub / meta * 100), txt;
    if (sub < GRATIS_CABA) txt = 'Te faltan <b>' + plata(GRATIS_CABA - sub) + '</b> para envío gratis en CABA';
    else if (sub < GRATIS_PAIS) txt = '¡Ya tenés envío gratis en CABA! Te faltan <b>' + plata(GRATIS_PAIS - sub) + '</b> para todo el país';
    else txt = '¡Tenés envío gratis a todo el país!';
    box.classList.toggle('ok', sub >= GRATIS_PAIS);
    pon(box.querySelector('.dkg-t'), txt);
    box.querySelector('.dkg-f').style.width = pct + '%';
    var w = box.querySelector('.dkg-z').clientWidth || 300;
    box.querySelector('.dkg-d').style.left = Math.max(-18, Math.min(w - 92, w * pct / 100 - 86)) + 'px';
    var x = despacho();
    pon(box.querySelector('.dkg-dp'), x.hoy
      ? 'Si comprás ahora, <span style="color:#1F6F3F">despachamos hoy</span> · cierra en <b>' + x.hh + ':' + x.mm + ':' + x.ss + '</b>'
      : 'Si comprás ahora, despachamos <span style="color:#800020">' + x.prox + '</span>');
  }

  /* ---------- 4) Solicitar stock ---------- */
  var WA = '<svg viewBox="0 0 24 24" fill="#fff" width="19" height="19" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm4.52 11.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>';
  function stock() {
    var form = document.querySelector('form.js-product-form'); if (!form) return;
    var btn = form.querySelector('.js-addtocart'); if (!btn) return;
    var sin = btn.disabled || btn.classList.contains('nostock') || /sin stock/i.test(btn.value || btn.textContent || '');
    var a = form.querySelector('.dks-btn'), nota = form.querySelector('.dks-nota');
    if (!sin) { if (a) a.remove(); if (nota) nota.remove(); return; }
    var nombre = (document.querySelector('.js-product-name') || {}).textContent || document.title;
    var vars = [].map.call(form.querySelectorAll('select.js-variation-option'), function (s) {
      var lab = form.querySelector('label[for="' + s.id + '"]'); return (lab ? lab.textContent.trim() + ': ' : '') + s.value;
    }).join(' / ');
    var cant = (form.querySelector('input[name="quantity"]') || {}).value || '1';
    var msg = 'Hola! Quería consultar stock de: ' + nombre.trim() + (vars ? ' / ' + vars : '') + ' / Cantidad: ' + cant + ' / ' + location.href.split('?')[0];
    var href = 'https://wa.me/' + WSP + '?text=' + encodeURIComponent(msg);
    if (!a) {
      a = document.createElement('a'); a.className = 'dks-btn'; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = WA + ' Solicitar stock';
      a.setAttribute('aria-label', 'Solicitar stock por WhatsApp');
      var ref = btn.closest('.product-actions') || btn.parentNode;
      nota = document.createElement('div'); nota.className = 'dks-nota';
      nota.textContent = 'Este sabor está agotado. Escribinos y te avisamos cuando vuelva.';
      ref.parentNode.insertBefore(nota, ref.nextSibling);
      ref.parentNode.insertBefore(a, nota);
    }
    a.href = href;
  }

  function todo() { try { carteles(); } catch (e) {} try { barra(); } catch (e) {} try { stock(); } catch (e) {} }
  todo(); pintarFranja();
  setInterval(function () { try { pintarFranja(); } catch (e) {} try { barra(); } catch (e) {} }, 1000);
  var pend = 0;
  new MutationObserver(function () { if (pend) return; pend = setTimeout(function () { pend = 0; todo(); }, 120); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'value', 'class'] });
  document.addEventListener('change', function () { setTimeout(stock, 150); }, true);
  document.addEventListener('click', function () { setTimeout(stock, 250); }, true);
})();
