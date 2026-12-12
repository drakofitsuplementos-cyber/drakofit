/* Drakofit · ficha de producto como el diseño (tablero: M-Ficha / Web-ficha / Cel-ficha).
   Se suma a lo que ya arma diseno.js (marca, caja de precios, Comprar ahora, ¿Dudas?, barra fija):
   - Foto en caja gris con % OFF, chip del sabor elegido y sellos abajo (se tapa el marco bordó de las fotos).
   - Estrellas y opiniones reales de resenas.json (las mismas que usa la tienda publicada).
   - Sabores en grilla con color, el elegido en negro y los agotados tachados con "SOLICITAR".
   - Cantidad negra + Agregar bordó + Comprar ahora dorado.
   - Calculá tu envío en tarjeta, ¿Dudas? gris, "Llevá también" (primer producto parecido).
   - La descripción (que está armada en negro) se muestra en claro, como el resto del diseño. */
(function () {
  if (window.__drkFi) return; window.__drkFi = 1;
  var RES = 'https://raw.githubusercontent.com/drakofitsuplementos-cyber/drakofit/main/resenas.json';
  var F = 'Oswald,"Arial Narrow",sans-serif', I = 'Inter,Arial,sans-serif';
  var SP = '#single-product';
  var COL = [[/choco|cacao|brownie/i, '#5a3a22'], [/vainill/i, '#efe2b0'], [/frutill|strawberr/i, '#d9425b'], [/frutos rojos|berr|cereza/i, '#9b1b30'],
    [/dulce de leche|caramel|toffee/i, '#c8955f'], [/lim[oó]n|lemon/i, '#f2dc6b'], [/banana/i, '#f3d55b'], [/cookie|galle/i, '#8b6b4f'],
    [/naranja|orange|mango|durazno/i, '#f29a3a'], [/uva|grape|acai/i, '#6b2d6b'], [/manzana|apple|verde/i, '#8cc152'], [/coco/i, '#efe9dc'],
    [/caf[eé]|capuch|moka/i, '#6f4e37'], [/sand[ií]a|watermelon|tutti|frambu/i, '#e8506a'], [/blue|azul/i, '#3a6fd8']];
  function color(t) { for (var i = 0; i < COL.length; i++) if (COL[i][0].test(t)) return COL[i][1]; return '#d9d2c8'; }

  var css = [
    /* foto en caja gris */
    SP + ' .product-images-slider{position:relative;background:#f6f4f1;border-radius:16px;overflow:hidden;padding-bottom:34px}',
    SP + ' .js-product-slide,' + SP + ' .product-slide-link{background:#f6f4f1;overflow:hidden}',
    SP + ' .js-product-slide-img{mix-blend-mode:multiply;clip-path:inset(3.2% 4.6%);scale:1.04}',
    SP + ' .js-product-slider-pagination{display:none!important}',
    SP + ' .product-thumb{background:#f6f4f1;border-radius:10px;overflow:hidden;border:1.5px solid transparent!important}',
    SP + ' .product-thumb img{mix-blend-mode:multiply;clip-path:inset(3.2% 4.6%);scale:1.08}',
    SP + ' .product-thumb.selected{border-color:#141414!important}',
    '.dkf-off2{position:absolute;z-index:3;left:14px;top:14px;background:#800020;color:#fff;font-family:' + F + ';font-weight:600;font-size:15px;letter-spacing:.3px;padding:3px 9px;border-radius:4px;pointer-events:none}',
    '.dkf-sab{position:absolute;z-index:3;right:14px;top:14px;display:flex;align-items:center;gap:7px;background:#fff;border:1px solid #ece6df;border-radius:999px;padding:5px 12px 5px 8px;font-family:' + I + ';font-size:12.5px;font-weight:600;color:#141414;pointer-events:none}',
    '.dkf-sab{max-width:calc(100% - 28px);box-sizing:border-box}.dkf-sab span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    SP + ' .js-product-variants-group.dkf-larga{grid-template-columns:1fr}',
    SP + ' .js-product-variants-group.dkf-larga .btn-variant-content{overflow:hidden;text-overflow:ellipsis}',
    '.dkf-sab i,.dkf-dot{flex:none;width:14px;height:14px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}',
    SP + ' .product-images-slider .dkf-sellos{position:absolute;z-index:3;left:0;right:0;bottom:8px;margin:0;padding:0;background:none;justify-content:center;gap:4px 12px;font-size:11.5px;font-weight:500;color:#6b665f}',
    SP + ' .product-images-slider .dkf-sellos span{color:#6b665f}',
    SP + ' .product-labels .js-stock-label-private{display:none!important}',
    /* título, marca, estrellas */
    SP + ' .dkf-marca{color:#a8841f!important;letter-spacing:.18em!important;font-size:12.5px!important}',
    '.dkf-est{display:flex;align-items:center;gap:6px;margin:-4px 0 8px;font-family:' + I + ';font-size:13px;color:#6b665f}',
    '.dkf-est b{color:#c9a227;letter-spacing:1px;font-size:14px}.dkf-est a{color:#6b665f;text-decoration:underline}',
    /* precios */
    '#dkfp .dkfp-big{color:#800020!important;font-size:40px!important}',
    '#dkfp .dkfp-con{color:#1f6f3f}#dkfp s{color:#a39d95}',
    '#dkfp .dkfp-off{display:none!important}',
    '#dkfp .dkfp-tab{border-color:#ece6df;border-radius:10px}',
    '#dkfp .dkfp-tab>div:first-child{background:#f3faf5}',
    '#dkfp .dkfp-tab>div{padding:9px 12px;font-size:13px}',
    '#dkfp .dkfp-tab .dkfp-lt{color:#1f6f3f!important}#dkfp .dkfp-tab .dkfp-lc{color:#800020!important}',
    '#dkfp .dkfp-mp{color:#6b665f}',
    '#dkfp .dkf-por{margin-top:10px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px;color:#4a4540;padding:8px 12px;background:#f6f4f1;border-radius:10px}',
    '#dkfp .dkf-por b{color:#141414}#dkfp .dkf-por span{color:#8a847c}',
    /* v2: el bloque de precios tiene huecos (precio original oculto y promos vacías) */
    'html.dkf .product-group-prices{row-gap:0!important}html.dkf .product-group-prices>.product-promotions-block:not(:empty){margin-top:14px}',
    '#dkfp .dkf-env{margin-top:8px;display:flex;align-items:center;gap:8px;font-size:13px;color:#4a4540;line-height:1.35}',
    '#dkfp .dkf-env svg{flex:none}#dkfp .dkf-env b{color:#141414}#dkfp .dkf-env.ok b{color:#1f6f3f}#dkfp .dkf-env span{color:#8a847c}',
    SP + ' .product-free-shipping,' + SP + ' .product-price-without-taxes,' + SP + ' .js-price-without-taxes-container{display:none!important}',
    /* sabores */
    SP + ' .js-product-variants-group{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    SP + ' .js-product-variants-group>.form-label{grid-column:1/-1;display:flex;align-items:center;gap:4px;margin:12px 0 2px!important;font-size:14px;color:#141414}',
    SP + ' .js-product-variants-group>.form-label strong{font-weight:700}',
    '.dkf-st{margin-left:auto;font-size:13px;font-weight:700;color:#1f6f3f}.dkf-st.no{color:#800020}',
    SP + ' .js-variant-button.btn-variant{display:flex!important;align-items:center;justify-content:flex-start;gap:10px;height:46px;margin:0!important;padding:0 12px!important;border-radius:10px!important;border:1px solid #ddd5cc!important;background:#fff!important;color:#141414!important;box-shadow:none!important;font-size:14px!important;font-weight:600;text-align:left;white-space:nowrap;overflow:hidden}',
    SP + ' .js-variant-button.btn-variant::before{content:"";flex:none;width:18px;height:18px;border-radius:50%;background:var(--dkc,#d9d2c8);box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}',
    SP + ' .js-variant-button.btn-variant.selected{background:#141414!important;border-color:#141414!important;color:#fff!important}',
    SP + ' .js-variant-button.btn-variant-no-stock{color:#a39d95!important;background:#fff!important;border-style:solid!important}',
    SP + ' .js-variant-button.btn-variant-no-stock .btn-variant-content{text-decoration:line-through;overflow:hidden;text-overflow:ellipsis}',
    SP + ' .js-variant-button.btn-variant-no-stock::after{content:"SOLICITAR"!important;position:static!important;transform:none!important;background:none!important;width:auto!important;height:auto!important;border:0!important;margin-left:auto!important;font-size:9.5px!important;font-weight:800!important;letter-spacing:.3px;color:#800020!important;opacity:1!important}',
    SP + ' .js-variant-button.btn-variant-no-stock.selected{background:#f6f4f1!important;color:#6b665f!important;border-color:#141414!important}',
    SP + ' .product-stock-alert{font-size:12.5px;color:#800020;margin:8px 0 0}',
    /* cantidad + agregar */
    SP + ' .product-actions{display:grid!important;grid-template-columns:122px 1fr!important;gap:10px!important;margin-top:14px!important}',
    SP + ' .product-actions .form-quantity{background:#141414!important;border:0!important;border-radius:10px!important;height:52px;color:#fff}',
    SP + ' .product-actions .form-quantity *{color:#fff!important;fill:#fff}',
    SP + ' .product-actions .form-quantity input{background:transparent!important;border:0!important;font-weight:700;font-size:16px}',
    SP + ' .product-actions input.js-addtocart{border-radius:10px!important;font-size:17px!important;letter-spacing:.8px!important;white-space:nowrap;padding:0 8px!important;box-shadow:0 6px 16px rgba(128,0,32,.22)}',
    /* comprar ahora dorado */
    SP + ' .dkf-ya{background:#c9a227!important;border:0!important;color:#141414!important;border-radius:10px!important;padding:10px 14px!important}',
    SP + ' .dkf-ya:hover{background:#b8922a!important}',
    SP + ' .dkf-ya>i{flex:none;width:30px;height:30px;border-radius:50%;background:#141414;display:grid;place-items:center}',
    SP + ' .dkf-ya b{font-size:18px!important}',
    SP + ' .dkf-ya small{color:#3d3626!important;font-size:12px!important}',
    /* calcular envío en tarjeta */
    SP + ' .product-shipping-wrapper{width:auto!important;max-width:none!important;margin:14px 0 0;padding:14px;border:1px solid #ece6df;border-radius:12px;background:#fff}',
    '.dkf-eh{display:flex;align-items:center;gap:8px;margin-bottom:10px;font-family:' + I + ';font-size:14px;font-weight:700;color:#141414}',
    SP + ' .product-shipping-wrapper .js-shipping-calculator-form .form-label{display:none}',
    SP + ' .product-shipping-wrapper .input-append{display:flex;gap:8px}',
    SP + ' .product-shipping-wrapper .js-shipping-input{flex:1;min-width:0;height:46px;box-sizing:border-box;padding:0 12px;border:1px solid #ddd5cc;border-radius:8px;font-size:15px;background:#fff}',
    SP + ' .product-shipping-wrapper .js-calculate-shipping{height:46px;padding:0 18px;border:0!important;border-radius:8px!important;background:#141414!important;color:#fff!important;font-weight:700;position:static;text-transform:none;letter-spacing:0}',
    SP + ' .product-shipping-wrapper .js-calculate-shipping:hover{background:#800020!important}',
    SP + ' .product-shipping-wrapper a.btn-link{font-size:12px;color:#6b665f}',
    SP + ' .product-shipping-wrapper .form-swap{height:auto!important;min-height:0!important}',
    SP + ' .product-shipping-wrapper .form-swap.with-form .form-swap-input,' + SP + ' .product-shipping-wrapper .form-swap:not(.with-form) .form-swap-value{position:relative!important}',
    /* dudas gris */
    SP + ' .dkf-dud{background:#f6f4f1!important;border-radius:12px!important;margin:12px 0 14px!important}',
    SP + ' .dkf-dud em{color:#141414!important}',
    /* llevá también */
    '#dkf-lt{margin:6px 0 18px;padding:16px;border:1px solid #ece6df;border-radius:14px;background:#fff;font-family:' + I + '}',
    '#dkf-lt h3{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-family:' + F + ';font-size:15px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#a8841f}',
    '#dkf-lt h3:before{content:"";width:18px;height:2px;background:#c9a227}',
    '#dkf-lt .lt-r{display:flex;gap:12px;align-items:center}',
    '#dkf-lt .lt-i{flex:none;width:70px;height:70px;border-radius:10px;background:#f6f4f1;overflow:hidden;display:grid;place-items:center}',
    '#dkf-lt .lt-i img{width:auto;height:auto;max-width:100%;max-height:100%;mix-blend-mode:multiply;clip-path:inset(3% 4.4%);scale:1.06}',
    '#dkf-lt .lt-t{flex:1;min-width:0}',
    '#dkf-lt .lt-t a{display:block;font-size:14px;font-weight:700;color:#141414;text-decoration:none;line-height:1.3}',
    '#dkf-lt .lt-t span{display:block;margin-top:3px;font-size:13px;color:#1f6f3f}#dkf-lt .lt-t span b{color:#800020;font-size:14px}',
    '#dkf-lt .lt-b{display:block;width:100%;margin-top:12px;height:44px;border:1.5px solid #141414;border-radius:10px;background:#fff;font-family:' + I + ';font-size:14px;font-weight:700;color:#141414;cursor:pointer}',
    '#dkf-lt .lt-b:hover{background:#141414;color:#fff}',
    '#dkf-lt .lt-j{margin-top:10px;font-size:12.5px;color:#4a4540}',
    '#dkf-lt .lt-s{display:block;width:100%;margin-top:8px;height:36px;padding:0 10px;border:1px solid #d9d2c8;border-radius:8px;background:#fff;font-family:' + I + ';font-size:13px;color:#141414}',
    /* GRATIS bien visible */
    '.dkg-t{color:#1f6f3f!important;font-weight:800!important;letter-spacing:.04em;background:none!important}',
    '.dkg{display:inline-block;padding:1px 7px;border-radius:5px;background:#1f6f3f;color:#fff!important;font-weight:800;font-size:.92em;letter-spacing:.04em;text-transform:uppercase;line-height:1.5}',
    /* opiniones */
    '#dkf-op{margin:8px 0 26px;font-family:' + I + '}',
    '#dkf-op .op-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:10px}',
    '#dkf-op h2{margin:0;font-family:' + F + ';font-size:22px;font-weight:600;text-transform:uppercase;color:#141414}',
    '#dkf-op .op-h span{font-size:12.5px;color:#6b665f}#dkf-op .op-h b{color:#c9a227;letter-spacing:1px}',
    '#dkf-op .op-r{padding:12px 14px;margin-bottom:8px;border-radius:12px;background:#f6f4f1}',
    '#dkf-op .op-r p{margin:0 0 6px;font-size:14px;line-height:1.45;color:#141414}',
    '#dkf-op .op-r small{font-size:12px;color:#8a847c}#dkf-op .op-r small b{color:#141414}#dkf-op .op-r small em{font-style:normal;color:#1f6f3f}',
    '#dkf-op .op-m{display:inline-block;margin-top:4px;padding:0;border:0;background:none;font-size:13px;font-weight:600;color:#800020;text-decoration:underline;cursor:pointer}',
    /* descripción en claro */
    SP + ' .js-product-description>div:first-child{border:0!important;border-radius:0!important;box-shadow:none!important}',
    '@media (max-width:767px){' + SP + ' .js-product-description [style*="padding:"]{padding-left:0!important;padding-right:0!important}' +
      SP + ' .js-product-description [style*="background:#14"],' + SP + ' .js-product-description [style*="background:#15"]{padding-left:14px!important;padding-right:14px!important}}',
    /* barra fija */
    '#dkfb .dkfb-p b{color:#800020!important}#dkfb .dkfb-p small{color:#1f6f3f!important;font-weight:600}',
    '#dkfb button{border-radius:10px!important;flex:1;max-width:240px}#dkfb a{border-radius:10px!important}',
    /* compu */
    '@media (min-width:768px){' + SP + ' .js-product-variants-group{display:flex;flex-wrap:wrap}' +
      SP + ' .product-images-slider .swiper-wrapper{grid-template-columns:repeat(4,1fr)!important;gap:8px!important}' +
      SP + ' .product-images-slider .js-product-slide:first-child{grid-column:1/-1!important}' +
      SP + ' .product-images-slider .js-product-slide:not(:first-child),' + SP + ' .product-images-slider .js-product-slide:not(:first-child) .product-slide-link{border-radius:10px}' +
      SP + ' .js-product-variants-group>.form-label{flex-basis:100%}' +
      SP + ' .js-variant-button.btn-variant{width:auto}' +
      '#dkfp .dkfp-tab{display:grid;grid-template-columns:1fr 1fr}#dkfp .dkfp-tab>div{flex-direction:column;align-items:flex-start;gap:2px}' +
      '#dkfp .dkfp-tab>div+div{border-top:0;border-left:1px solid #ece6df}#dkfp .dkfp-tab span:last-child{text-align:left}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'dk-fi-css'; st.textContent = css; document.head.appendChild(st);

  function num(t) { var l = (t || '').replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.'); var n = parseFloat(l); return isNaN(n) ? 0 : n; }
  function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; }
  function ic(d, w, col, sw) { return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="' + col + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  function slug() { var m = location.pathname.match(/\/productos\/([^/?#]+)/); return m ? m[1] : ''; }

  /* reseñas */
  var RV = null, pidiendo = false;
  function reseñas(cb) {
    if (RV) return cb(RV); if (pidiendo) return; pidiendo = true;
    fetch(RES, { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) { RV = j || {}; cb(RV); }).catch(function () { RV = {}; });
  }
  function estrellas(n) { var r = Math.round(n); return '★★★★★'.slice(0, r) + '☆☆☆☆☆'.slice(0, 5 - r); }
  function opiniones(sp) {
    reseñas(function (all) {
      var r = all[slug()]; if (!r || !r.cnt || sp.querySelector('.dkf-est')) return;
      var prom = (+r.prom || 5).toFixed(1).replace('.', ',');
      var h1 = sp.querySelector('.js-product-name');
      if (h1) {
        var e = document.createElement('div'); e.className = 'dkf-est';
        e.innerHTML = '<b aria-hidden="true">' + estrellas(+r.prom || 5) + '</b><span>' + prom + ' ·</span><a href="#dkf-op">' + r.cnt + ' opiniones</a>';
        h1.parentNode.insertBefore(e, h1.nextSibling);
      }
      var desc = sp.querySelector('#ns-block-description, .product-info-description');
      if (desc && !document.getElementById('dkf-op')) {
        var o = document.createElement('section'); o.id = 'dkf-op';
        var revs = (r.reviews || []).slice(0, 12);
        o.innerHTML = '<div class="op-h"><h2>Opiniones</h2><span><b aria-hidden="true">' + estrellas(+r.prom || 5) + '</b> ' + prom + ' · ' + r.cnt + '</span></div>' +
          revs.map(function (v, i) {
            return '<div class="op-r"' + (i > 2 ? ' hidden' : '') + '><p>“' + esc(v.t) + '”</p><small><b>' + esc(v.n) + '</b> · ' + esc(v.d) + ' · <em>Compra verificada</em></small></div>';
          }).join('') + (revs.length > 3 ? '<button type="button" class="op-m">Ver más opiniones</button>' : '');
        desc.parentNode.insertBefore(o, desc);
        var mb = o.querySelector('.op-m');
        if (mb) mb.onclick = function () { o.querySelectorAll('.op-r[hidden]').forEach(function (x) { x.hidden = false; }); mb.remove(); };
      }
    });
  }

  /* descripción oscura → clara (solo cambia colores, no el texto) */
  var MAPA = [
    [/background:\s*radial-gradient\([^;]*\)/gi, 'background:#fff'],
    [/background:\s*linear-gradient\(90deg,\s*#d4a[^;]*\)/gi, 'background:#c9a227'],
    [/background:\s*#(0f0f0f|0c0c0c|0d0d0d|111111?|101010)\b/gi, 'background:#fff'],
    [/background:\s*#(141414|151515|161616|181818|1a1a1a)\b/gi, 'background:#f6f4f1'],
    [/border(-top|-bottom|-left|-right)?:\s*1px solid #(2a2a2a|262626|222222|222|333333|333|1f1f1f|2b2b2b|303030|1c1c1c)\b/gi, 'border$1:1px solid #ece6df'],
    [/color:\s*#(fff|ffffff)\b/gi, 'color:#141414'],
    [/color:\s*#(c7c7c7|b5b5b5|cfcfcf|c2c2c2|cccccc?|d0d0d0|bdbdbd|e0e0e0|dddddd?)\b/gi, 'color:#4a4540'],
    [/color:\s*#(9a9a9a|8a8a8a|6f6f6f|777777?|999999?|888888?)\b/gi, 'color:#6b665f']
  ];
  function aclarar(sp) {
    var d = sp.querySelector('.js-product-description'); if (!d || d.dataset.dkl) return;
    d.dataset.dkl = 1;
    d.querySelectorAll('[style]').forEach(function (e) {
      var s = e.getAttribute('style'), o = s;
      var bordo = /background:\s*#800020/i.test(s);
      MAPA.forEach(function (m) { if (!(bordo && /color/.test(m[1]) && m[1].indexOf('background') < 0)) s = s.replace(m[0], m[1]); });
      /* números de "Cómo tomarlo": círculo negro con número blanco, como el diseño */
      if (/border-radius:\s*50%/.test(s) && /background:\s*#800020/i.test(s)) s = s.replace(/background:\s*#800020/i, 'background:#141414').replace(/color:\s*#d4af37/i, 'color:#fff');
      if (s !== o) e.setAttribute('style', s);
    });
  }

  function armar(sp) {
    sp.dataset.dkfi = 1;
    var gal = sp.querySelector('.product-images-slider');
    if (gal) {
      var off = document.createElement('span'); off.className = 'dkf-off2'; off.style.display = 'none'; gal.appendChild(off);
      var sab = document.createElement('span'); sab.className = 'dkf-sab'; sab.style.display = 'none'; sab.innerHTML = '<i></i><span></span>'; gal.appendChild(sab);
    }
    var sh = sp.querySelector('.product-shipping-wrapper');
    if (sh && !sh.querySelector('.dkf-eh')) {
      var h = document.createElement('div'); h.className = 'dkf-eh';
      h.innerHTML = ic('<path d="M1 6h13v10H1z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>', 20, '#800020') + 'Calculá tu envío';
      sh.insertBefore(h, sh.firstChild);
      var cp = ''; try { cp = localStorage.getItem('dkCP') || ''; } catch (e) { }
      var inp = sh.querySelector('.js-shipping-input'); if (inp && cp && !inp.value) inp.value = cp;
    }
    opiniones(sp);
  }

  /* "Llevá también": el primer producto parecido que tenga precio */
  /* Llevá también: con proteína siempre la Creatina Star 300 g; con creatina, la Platinum Whey Star 1 kg
     (elegida por el dueño / mejor ganancia, 12/12/2026). Si no hay stock o no carga, un producto parecido de la página. */
  var LT = { crea: '/productos/star-nutrition-creatina-monohidratada-300g-doypack/', prot: '/productos/star-nutrition-platinum-whey-protein-1kg-doypack/' };
  var ltPidiendo = false;
  function cajaLT(sp, ref, du, d) {
    var box = document.createElement('section'); box.id = 'dkf-lt';
    box.innerHTML = '<h3>Llevá también</h3><div class="lt-r"><span class="lt-i">' + (d.img ? '<img src="' + esc(d.img) + '" alt="">' : '') + '</span>' +
      '<div class="lt-t"><a href="' + esc(d.href) + '">' + esc(d.nombre) + '</a><span><b>' + plata(d.precio) + '</b> con transferencia</span>' + (d.sel || '') + '</div></div>' +
      '<button type="button" class="lt-b">+ Sumar al pedido</button><div class="lt-j"></div>';
    (du || ref).parentNode.insertBefore(box, (du || ref).nextSibling);
    box._precio = d.precio;
    box.querySelector('.lt-b').onclick = d.click;
    var se = box.querySelector('select');
    if (se) se.onchange = function () { var v = d.o.variantes.filter(function (x) { return String(x.id) === se.value; })[0]; if (v) { box._precio = v.precio; box.querySelector('.lt-t span b').textContent = plata(v.precio); } };
    return box;
  }
  function llevá(sp) {
    if (document.getElementById('dkf-lt') || ltPidiendo) return;
    var du = sp.querySelector('.dkf-dud'), sh = sp.querySelector('.product-shipping-wrapper');
    var ref = sh || du; if (!ref) return;
    var me = slug();
    var tit = ((sp.querySelector('.js-product-name') || {}).textContent || '') + ' ' + me;
    var esP = /prote|whey/i.test(tit), esC = /creatin/i.test(tit);
    var fijo = esP && !esC ? LT.crea : esC && !esP ? LT.prot : '';
    if (fijo && fijo.indexOf(me) < 0 && window.drkSumar && !sp.dataset.dkltNo) {
      ltPidiendo = true;
      drkSumar.datos(fijo, function (o) {
        ltPidiendo = false;
        if (document.getElementById('dkf-lt')) return;
        if (!o) { sp.dataset.dkltNo = 1; return llevá(sp); }
        var box = cajaLT(sp, ref, du, {
          o: o, img: o.img, href: o.url, nombre: o.nombre, precio: o.variantes[0].precio, sel: drkSumar.selector(o, 'lt-s'),
          click: function () { var se = document.querySelector('#dkf-lt select'); drkSumar.agregar(o, se ? se.value : o.variantes[0].id, this); }
        });
        box.classList.add('fijo');
      });
      return;
    }
    var card = null, cands = [];
    document.querySelectorAll('.js-item-product, .js-product-container.product-item').forEach(function (c) {
      if (sp.contains(c)) return;
      var a = c.querySelector('a[href*="/productos/"]'); if (!a || a.getAttribute('href').indexOf(me) >= 0) return;
      if (c.querySelector('.js-payment-discount-price-product, .js-price-display')) cands.push(c);
    });
    var busco = esP ? /creatin/i : esC ? /prote|whey/i : null;
    if (busco) cands.forEach(function (c) { if (!card && busco.test(c.textContent)) card = c; });
    card = card || cands[0];
    if (!card) return;
    var a = card.querySelector('a[href*="/productos/"]'), img = card.querySelector('img');
    var nom = (card.querySelector('.js-item-name, .product-item-name') || a).textContent.trim();
    var tr = card.querySelector('.js-payment-discount-price-product'), lp = card.querySelector('.js-price-display');
    var precio = tr ? num(tr.textContent) : (lp ? num(lp.textContent) * 0.85 : 0); if (!precio) return;
    var src = img ? (img.getAttribute('data-srcset') || img.getAttribute('srcset') || img.currentSrc || img.src || '') : '';
    src = src.split(',').pop().trim().split(' ')[0] || (img && img.src) || '';
    cajaLT(sp, ref, du, { img: src, href: a.getAttribute('href'), nombre: nom, precio: precio, click: function () {
      var b = card.querySelector('.js-quickshop-modal-open, input.js-addtocart, .js-addtocart:not(.js-addtocart-placeholder)');
      if (b) b.click(); else location.href = a.getAttribute('href');
    } });
  }


  /* Porciones por envase: [porciones, gramos por porción]. Fuente: etiqueta / nuestra ficha /
     Proteviking y Recoleta al Fallo (10/12/2026). One Fit 24 y ENA 100% Whey 25: dato del dueño. Si no está acá, no se muestra nada. */
  var POR = {
    'ena-whey-protein-truemade-2lb': [30, 31], 'ena-whey-protein-truemade-1lb': [14, 31],
    'ena-isoprot-2lb-1hl7t': [28, 32],
    'star-nutrition-just-whey-2lb-1ke13': [30, 30],
    'star-nutrition-platinum-whey-protein-1kg-doypack': [33, 30], 'star-nutrition-whey-protein-platinum-1kg-pote': [33, 30],
    'star-nutrition-platinum-whey-protein-3kg': [100, 30], 'star-whey-protein-isolate-2lb': [30, 30],
    'gold-100-whey-protein-2lbs-1or33': [26, 35], 'gold-100-whey-protein-5lbs-1fcf6': [65, 35],
    'one-fit-classic-whey-protein-907g-10qme': [24, 40], 'ena-100-whey-2lbs-1dm3m': [25, 0],
    'body-advance-whey-protein-2lb': [22, 40], 'body-advance-whey-protein-2lb-doypack-1wi5n': [22, 40],
    'ena-creatina-150grs-11gpe': [30, 5], 'ena-creatina-doypack-300g': [60, 5], 'ena-creatina-1kg-14hrj': [200, 5],
    'ena-creatina-monodosis-15-sobres-1w458': [15, 5],
    'star-nutrition-creatina-150g': [30, 5], 'star-nutrition-creatina-monohidratada-300g-doypack': [60, 5],
    'star-nutrition-creatina-monohidratada-300g-pote': [60, 5], 'star-nutrition-creatina-500grs-1ozci': [100, 5],
    'star-nutrition-creatina-1kg': [200, 5],
    'gold-nutrition-creatina-300g-doypack': [60, 5], 'gold-creatina-monohydrate-1kg-1dmls': [200, 5],
    'one-fit-creatina-200g-vsn6v': [40, 5], 'one-fit-creatina-500g': [100, 5],
    'body-advance-creatina-doypack-300g-j8ebd': [60, 5], 'gentech-creatina-doypack-250g-1svau': [50, 5],
    'bsn-creatina-309g-1h485': [60, 5], 'optimum-nutrition-creatina-monohidrato-300g': [60, 5]
  };
  function porcion() {
    var d = POR[slug()], box = document.getElementById('dkfp'); if (!d || !box) return;
    var big = box.querySelector('.dkfp-big'), pr = big ? num(big.textContent) : 0; if (!pr) return;
    var el = box.querySelector('.dkf-por');
    if (!el) { el = document.createElement('div'); el.className = 'dkf-por'; box.appendChild(el); }
    var h = 'Te sale <b>' + plata(pr / d[0]) + '</b> por porción <span>· ' + d[0] + (d[1] === 5 && d[0] === 15 ? ' sobres' : ' porciones' + (d[1] ? ' de ' + d[1] + ' g' : '')) + '</span>';
    if (el._h !== h) { el._h = h; el.innerHTML = h; }
  }

  /* envío gratis con este producto solo (mismo tope y misma zona que el carrito: precio de lista) */
  function envio(sp) {
    var box = document.getElementById('dkfp'); if (!box) return;
    var pe = sp.querySelector('.js-price-display'), pr = pe ? num(pe.textContent) : 0; if (!pr) return;
    var z = 'caba'; try { var zz = localStorage.getItem('dkZona'), cp = +localStorage.getItem('dkCP'); z = zz === 'pais' || zz === 'caba' ? zz : (cp && !(cp >= 1000 && cp <= 1499) ? 'pais' : 'caba'); } catch (e) { }
    var tope = z === 'pais' ? 140000 : 80000, donde = z === 'pais' ? 'a todo el país' : 'en CABA', falta = tope - pr;
    var el = box.querySelector('.dkf-env');
    if (!el) { el = document.createElement('div'); el.className = 'dkf-env'; var po = box.querySelector('.dkf-por'); box.insertBefore(el, po ? po.nextSibling : null); }
    var cam = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a227" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>';
    var h = cam + (falta > 0
      ? '<div>Te faltan <b>' + plata(falta) + '</b> para el envío <span class=\"dkg\">GRATIS</span> ' + donde + ' <span>· desde ' + plata(tope) + '</span></div>'
      : '<div><b>Con este producto tenés envío <span class=\"dkg\">GRATIS</span> ' + donde + '</b></div>');
    el.classList.toggle('ok', falta <= 0);
    if (el._h !== h) { el._h = h; el.innerHTML = h; }
  }

  function pintar(sp) {
    /* % OFF y sabor sobre la foto */
    var of = sp.querySelector('.product-price-main .js-offer-percentage'), off = sp.querySelector('.dkf-off2');
    if (off) { var o = of ? parseInt(of.textContent, 10) : 0; off.style.display = o > 0 ? '' : 'none'; var tx = o + '% OFF'; if (off.textContent !== tx) off.textContent = tx; }
    /* puede haber 1, 2 o 3 grupos de variantes (combos: Proteína / Proteína 2 / Creatina) */
    var grupos = sp.querySelectorAll('.js-product-variants-group'), sels = [];
    grupos.forEach(function (g) {
      var s1 = g.querySelector('.js-variant-button.selected .btn-variant-content'); if (s1) sels.push(s1.textContent.trim());
      if (!g.dataset.dkl) { g.dataset.dkl = 1; var lg = 0; g.querySelectorAll('.btn-variant-content').forEach(function (c) { lg = Math.max(lg, c.textContent.trim().length); }); if (lg > 17) g.classList.add('dkf-larga'); }
    });
    var sab = sp.querySelector('.dkf-sab');
    if (sab) {
      var nombre = sels.join(' + ');
      sab.style.display = nombre ? '' : 'none';
      if (nombre && sab.lastChild.textContent !== nombre) { sab.lastChild.textContent = nombre; sab.firstChild.style.background = color(sels[0]); }
    }
    /* sellos adentro de la caja gris */
    var se = sp.querySelector('.dkf-sellos'), gal = sp.querySelector('.product-images-slider');
    if (se && gal && se.parentNode !== gal) gal.appendChild(se);
    /* sabores con su color + En stock */
    sp.querySelectorAll('.js-variant-button').forEach(function (b) {
      if (b.dataset.dkc) return; var t = b.textContent.trim(); b.dataset.dkc = 1; b.style.setProperty('--dkc', color(t));
    });
    var lab = sp.querySelector('.js-product-variants-group>.form-label');
    if (lab) {
      var stx = lab.querySelector('.dkf-st');
      if (!stx) { stx = document.createElement('span'); stx.className = 'dkf-st'; lab.appendChild(stx); }
      var add = sp.querySelector('.product-actions input.js-addtocart'), sin = !add || add.disabled || /sin stock/i.test(add.value || '');
      var t2 = sin ? 'Sin stock' : 'En stock';
      if (stx.textContent !== t2) stx.textContent = t2; stx.classList.toggle('no', sin);
    }
    /* llevá también: juntos */
    var lt = document.getElementById('dkf-lt');
    if (lt) {
      var big = document.querySelector('#dkfp .dkfp-big'), yo = big ? num(big.textContent) : 0;
      if (yo) {
        var j = yo + lt._precio, falta = 80000 - j;
        var h = 'Juntos: <b>' + plata(j) + '</b> con transferencia · ' + (falta > 0 ? 'te faltan ' + plata(falta) + ' para el envío <span class=\"dkg\">GRATIS</span> en CABA' : '¡envío <span class=\"dkg\">GRATIS</span> en CABA!');
        var jj = lt.querySelector('.lt-j'); if (jj._h !== h) { jj._h = h; jj.innerHTML = h; }
      }
    }
    /* "Gratis" de las opciones de envío / retiro: bien visible */
    sp.querySelectorAll('.product-shipping-wrapper *:not(.dkg-t)').forEach(function (e) {
      if (e.childElementCount === 0 && /^\s*gratis!?\s*$/i.test(e.textContent)) { e.classList.add('dkg-t'); e.textContent = 'GRATIS'; }
    });
    porcion();
    envio(sp);
    aclarar(sp);
  }

  function ciclo() {
    var sp = document.querySelector(SP); if (!sp || !sp.querySelector('.js-product-name')) return;
    try { if (!sp.dataset.dkfi) armar(sp); llevá(sp); pintar(sp); } catch (e) { }
  }
  ciclo(); setInterval(ciclo, 700);
})();
