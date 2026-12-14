/* Drakofit · carrito lateral como el diseño (tablero: Cel-carrito / Web-carrito / Carrito-vacio / Carrito-gratis).
   El carrito de Ipanema no se puede cambiar por dentro, así que acá se re-estiliza y se le suman piezas:
   - Cabecera "TU CARRITO" con la cantidad en dorado.
   - Tarjeta de envío gratis con el dragón y el selector CABA / Resto del país.
   - Voucher "Si comprás ahora" (Comprás · Despachamos · Te llega) con reloj hasta las 11:00.
   - Productos con precio con transferencia, cantidad y "Quitar" (los botones son los reales del tema).
   - Calculá tu envío y cupón (los reales del tema, con otra ropa).
   - Pie con dos botones grandes: Tarjeta (bordó) y Transferencia (verde). Los dos van al checkout real.
   - Carrito vacío con atajos a lo más buscado. */
(function () {
  if (window.__drkCar) return; window.__drkCar = 1;
  var A = 'https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@e2a219321c870257478c29bb450e71979089bced/ipanema/prediseno/assets/';
  var TOPE = { caba: 80000, pais: 140000 }, CORTE = 11, DESC = 0.15;
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var F = 'Oswald,"Arial Narrow",sans-serif';

  function ic(d, w, col, sw) {
    return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="' + col + '" stroke-width="' + (sw || 2) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  }
  var BOLSA = '<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>';
  var M = '#modal-cart';
  var css = [
    /* armazón */
    M + '{font-family:Inter,Arial,sans-serif;color:#141414;z-index:2147483002!important}',
    '@media (min-width:768px){' + M + '.modal-md-width-small{width:430px;max-width:100%}}',
    M + ' .modal-form{display:flex;flex-direction:column;height:100%;background:#fff}',
    M + ' .modal-header{flex:none;display:flex;align-items:center;height:62px;padding:0 12px 0 20px;border-bottom:1px solid #ece6df;margin:0;background:#fff}',
    M + ' .modal-title{display:flex;align-items:center;gap:10px;flex:1;font-family:' + F + ';font-size:22px;font-weight:600;letter-spacing:.4px;text-transform:uppercase;color:#141414}',
    '.dkcar-n{display:inline-flex;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:11px;background:#c9a227;color:#141414;font-family:Inter,Arial,sans-serif;font-size:12px;font-weight:700;align-items:center;justify-content:center;letter-spacing:0}',
    M + ' .modal-close{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;position:static;transition:background .15s}',
    M + ' .modal-close:hover{background:#f3eee8}',
    M + ' .modal-body{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:14px 16px 16px}',
    /* tarjeta envío gratis */
    '#dkg{position:relative;border:1px solid #ece6df;border-radius:14px;background:#fbf8f4;padding:14px 16px 12px;transition:background .4s,border-color .4s}',
    '#dkg.ok{background:#fff8ec;border-color:#e9c98a}',
    '#dkg .g-a{display:flex;align-items:flex-start;gap:10px;min-height:40px}',
    '#dkg .g-ck{display:none;flex:none;width:24px;height:24px;border-radius:50%;background:#1f6f3f;place-items:center;margin-top:1px}',
    '#dkg.ok .g-ck{display:grid}',
    '#dkg .g-t{margin:0;flex:1;font-size:15px;font-weight:600;line-height:1.35}',
    '#dkg .g-t b{color:#800020;font-weight:800}#dkg.ok .g-t b{color:#1f6f3f}',
    '#dkg .g-p{flex:none;font-family:' + F + ';font-size:15px;font-weight:600;color:#800020}',
    '#dkg .g-b{position:relative;height:44px;margin:8px 0 2px;border-radius:22px;background:#ede4da;box-shadow:inset 0 1px 3px rgba(0,0,0,.12);overflow:hidden}',
    '#dkg .g-f{position:absolute;left:0;top:0;bottom:0;width:88px;border-radius:22px;background:linear-gradient(90deg,#5c0017,#800020 55%,#a3122f);transition:width .7s cubic-bezier(.2,.7,.2,1);overflow:hidden}',
    '#dkg .g-br{display:none;position:absolute;top:0;bottom:0;left:0;width:16%;background:linear-gradient(90deg,transparent,rgba(232,197,90,.45),transparent);animation:dkBrillo 2.4s ease-in-out infinite}',
    '#dkg .g-gr{display:none;position:absolute;left:18px;top:0;line-height:44px;font-family:' + F + ';font-size:15px;font-weight:600;letter-spacing:1px;color:#fff;text-transform:uppercase;white-space:nowrap}',
    '#dkg.ok .g-br,#dkg.ok .g-gr{display:block}',
    '#dkg .g-fig{position:absolute;right:12px;top:2px;width:63px;height:40px;background:url(' + A + 'drag-blanco.webp) no-repeat 0 0/567px 40px;animation:dkDrag 1.26s steps(9) infinite,dkFlota 1.26s ease-in-out infinite}',
    '#dkg.ok .g-fig{background-image:url(' + A + 'drag-oro.webp)}',
    '#dkg .g-pie{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:12px;color:#6b665f}',
    '#dkg .g-pie>span:first-child{flex:1}',
    '#dkg .g-z{height:26px;padding:0 10px;border-radius:999px;border:1px solid #ddd5cc;background:#fff;color:#4a4540;font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:background .15s,color .15s,border-color .15s}',
    '#dkg .g-z.on{border-color:#800020;background:#800020;color:#fff}',
    '@keyframes dkDrag{from{background-position:0 0}to{background-position:-567px 0}}',
    '@keyframes dkFlota{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}',
    '@keyframes dkBrillo{from{transform:translateX(-150%)}to{transform:translateX(650%)}}',
    /* voucher despacho */
    '#dkdp{box-sizing:border-box;margin-top:10px;padding:14px 14px 12px;border:1px solid #ece6df;border-radius:12px;background:#fff;line-height:1.4}',
    '#dkdp .d-h{display:flex;align-items:center;gap:8px;margin-bottom:12px}',
    '#dkdp .d-ti{font-size:12px;font-weight:600;color:#4a4540;flex:1}',
    '#dkdp .d-r{display:inline-flex;align-items:center;gap:2px;font-family:' + F + ';font-size:12.5px;font-weight:600}',
    '#dkdp .d-r b{background:#141414;color:#d4af37;border-radius:4px;padding:1px 5px;font-weight:600}',
    '#dkdp .d-r b:last-child{animation:cdParpa 1s steps(2,start) infinite}',
    '#dkdp .d-p{display:grid;grid-template-columns:1fr 1fr 1fr;position:relative}',
    '#dkdp .d-l{position:absolute;left:16.6%;right:16.6%;top:13px;height:2px;background:linear-gradient(90deg,#800020,#c9a227 50%,#ece6df 50%)}',
    '#dkdp .d-s{position:relative;text-align:center;font-family:' + F + '}',
    '#dkdp .d-n{position:relative;display:grid;place-items:center;width:26px;height:26px;margin:0 auto 7px;border-radius:50%;color:#141414;font-size:13px;font-weight:600}',
    '#dkdp .d-s:nth-child(2) .d-n{background:#c9a227;box-shadow:0 0 0 3px #f6ecc8}',
    '#dkdp .d-s:nth-child(3) .d-n{background:#e3c766}#dkdp .d-s:nth-child(4) .d-n{background:#f3e4ae}',
    '#dkdp .d-pu{position:absolute;inset:0;border-radius:50%;border:2px solid #c9a227;animation:cdOnda 1.8s ease-out infinite;pointer-events:none}',
    '#dkdp .d-t{display:block;font-size:14px;font-weight:600;letter-spacing:.4px;text-transform:uppercase;line-height:1.15}',
    '#dkdp .d-d{display:block;margin-top:2px;font-family:Inter,Arial,sans-serif;font-size:11.5px;font-weight:600;color:#6b665f}',
    '#dkdp .d-s:nth-child(2) .d-d,#dkdp .d-d.hoy{color:#141414}',
    '#dkdp .d-pie{display:block;margin-top:10px;padding-top:8px;border-top:1px dashed #ece6df;font-size:11px;color:#6b665f;text-align:center}',
    '@keyframes cdParpa{50%{opacity:.35}}@keyframes cdOnda{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.9);opacity:0}}',
    /* productos */
    M + ' .js-ajax-cart-list{margin-top:6px}',
    M + ' .cart-item{display:grid;grid-template-columns:76px auto 1fr auto;grid-template-areas:"img nom nom pre" "img qty del pre";column-gap:12px;row-gap:10px;align-items:start;padding:14px 0;margin:0;border:0;border-bottom:1px solid #ece6df;background:none}',
    M + ' .cart-item-info-container,' + M + ' .cart-item-product-info,' + M + ' .cart-item-totals-container{display:contents}',
    M + ' .cart-item-image-container{grid-area:img;width:76px;height:92px;border:1px solid #ece6df;border-radius:10px;background:#fff;overflow:hidden;margin:0;padding:0}',
    M + ' .cart-item-image-container a{display:block;width:100%;height:100%}',
    M + ' .cart-item-image{display:block;width:auto!important;height:100%!important;margin:0 auto;max-width:none;clip-path:inset(3% 4.4%);scale:1.06}',
    M + ' .cart-item-name-container{grid-area:nom;min-width:0;margin:0;padding:0}',
    M + ' .cart-item-name{display:block;font-size:14px;font-weight:600;line-height:1.3;color:#141414;text-decoration:none}',
    M + ' .cart-item-variant{display:block;margin-top:2px;font-size:12.5px;color:#6b665f}',
    M + ' .cart-item-quantity{grid-area:qty;margin:0;align-self:center}',
    M + ' .cart-item-quantity .form-group{margin:0}',
    M + ' .cart-item-quantity .form-quantity{display:inline-flex;align-items:center;height:34px;width:auto;border:1px solid #ddd5cc;border-radius:8px;background:#fff;padding:0;margin:0;transition:border-color .15s}',
    M + ' .cart-item-quantity .form-quantity:hover{border-color:#800020}',
    M + ' .cart-item-quantity .grid{display:flex!important;align-items:center}',
    M + ' .cart-quantity-btn{width:32px;height:32px;padding:0;display:grid;place-items:center;border:0;background:transparent;color:#141414}',
    M + ' .cart-quantity-btn svg{width:12px;height:12px}',
    M + ' .cart-quantity-input{width:22px!important;min-width:22px;height:32px;border:0!important;padding:0!important;text-align:center;font-weight:600;font-size:14px;background:transparent;box-shadow:none!important}',
    M + ' .cart-item-delete{grid-area:del;align-self:center;justify-self:start;margin:0;padding:0}',
    M + ' .cart-item-delete-button{padding:0;border:0;background:transparent;font-size:12.5px;color:#6b665f;text-decoration:underline;text-transform:none;letter-spacing:0;font-weight:400}',
    M + ' .cart-item-delete-button:hover{color:#800020}',
    M + ' .cart-item-subtotal{grid-area:pre;text-align:right;margin:0}',
    M + ' .cart-item-subtotal .cart-compare-price-container{display:none!important}',
    /* transferencia primero y grande; tarjeta chica abajo (pedido del dueño 14/12) */
    M + ' .cart-item-subtotal{display:flex;flex-direction:column;align-items:flex-end}',
    M + ' .js-cart-item-subtotal{order:2;margin-top:2px;font-family:Inter,Arial,sans-serif;font-size:12px;font-weight:500;color:#8a847c;white-space:nowrap}',
    M + ' .js-cart-item-subtotal:before{content:"Tarjeta ";font-weight:400}',
    '.dkcar-tr{order:1;display:block;font-family:' + F + ';font-size:19px;font-weight:600;line-height:1.1;color:#1f6f3f;white-space:nowrap}',
    '.dkcar-tr small{display:block;font-family:Inter,Arial,sans-serif;font-size:11px;font-weight:600;letter-spacing:0;color:#1f6f3f}',
    /* calcular envío (el del tema) */
    M + ' .cart-fulfillment-info{margin-top:14px;padding:14px;border:1px solid #ece6df;border-radius:12px;background:#fbf8f4}',
    '.dkcar-eh{display:flex;align-items:center;gap:8px;margin-bottom:10px}',
    '.dkcar-eh b{flex:1;font-size:14px;font-weight:700}',
    '.dkcar-eh a{font-size:12px;color:#6b665f;text-decoration:underline}',
    M + ' .js-shipping-calculator-form .form-label,' + M + ' .js-shipping-calculator-form>a.btn-link{display:none}',
    M + ' .js-shipping-calculator-form .input-append{display:flex;gap:8px}',
    M + ' .js-shipping-input{flex:1;min-width:0;height:42px;box-sizing:border-box;padding:0 12px;border:1px solid #ddd5cc;border-radius:8px;font-size:14px;background:#fff}',
    M + ' .js-calculate-shipping{height:42px;padding:0 16px;border:0;border-radius:8px;background:#141414;color:#fff;font-weight:700;position:static;text-transform:none;letter-spacing:0}',
    M + ' .js-calculate-shipping:hover{background:#800020}',
    M + ' .shipping-calculator-response label,' + M + ' .shipping-calculator-response .radio-button{border-radius:10px}',
    /* cupón (el del tema) */
    M + ' .coupon-input{border:0;border-bottom:1px solid #ece6df;margin:0;padding:0;background:none}',
    M + ' .coupon-input .accordion-item-toggle{width:100%;display:flex;align-items:center;gap:10px;padding:14px 2px;border:0;background:transparent;font-size:14px;font-weight:600;color:#141414}',
    M + ' .coupon-input .accordion-item-toggle-text svg{fill:#800020;color:#800020}',
    M + ' .coupon-input .accordion-item-body{padding:0 0 14px}',
    M + ' .coupon-input:not(.dk-on) .accordion-item-body{display:none!important}',
    M + ' .coupon-input.dk-on .accordion-item-body{display:block!important}',
    M + ' .coupon-input .accordion-item-toggle-icon{display:none}',
    M + ' .coupon-input .accordion-item-toggle:after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid #141414;border-bottom:2px solid #141414;transform:translateY(-2px) rotate(45deg);transition:transform .2s}',
    M + ' .coupon-input.dk-on .accordion-item-toggle:after{transform:translateY(2px) rotate(-135deg)}',
    M + ' .coupon-input .input-append{display:flex;gap:8px}',
    M + ' .js-coupon-input{flex:1;min-width:0;height:42px;box-sizing:border-box;padding:0 12px;border:1px solid #ddd5cc;border-radius:8px;font-size:14px}',
    M + ' .js-apply-coupon{height:42px;padding:0 18px;border:0;border-radius:8px;background:#141414;color:#fff;font-weight:700;position:static}',
    /* totales del tema: se usan por dentro, se ven solo envío y descuentos */
    M + ' .cart-summary-free-shipping-bar,' + M + ' .cart-totals-subtotal,' + M + ' .cart-totals-total,' + M + ' .cart-totals-payment-info,' +
      M + ' .js-ajax-cart-submit,' + M + ' .cart-continue-shopping{display:none!important}',
    M + ' .cart-subtotals-container{margin:10px 0 0;padding:0;border:0}',
    M + ' .cart-totals-row{display:flex;justify-content:space-between;gap:10px;font-size:12.5px;color:#4a4540;margin:4px 0}',
    M + ' .js-empty-ajax-cart .alert{display:none}',
    M + ' .price-without-taxes-cart-container,' + M + ' .cart-totals-secondary{display:none!important}',
    M + ' .shipping-calculator .form-swap{height:auto!important;min-height:0!important}',
    M + ' .form-swap.with-form .form-swap-input,' + M + ' .form-swap:not(.with-form) .form-swap-value{position:relative!important}',
    /* pie con los dos botones */
    '#dkcar-pie{flex:none;padding:12px 16px;border-top:1px solid #ece6df;background:#fff;box-shadow:0 -8px 20px rgba(0,0,0,.05)}',
    '#dkcar-pie .p-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '#dkcar-pie .p-l{display:block;font-size:12.5px;font-weight:700;margin-bottom:5px}',
    '#dkcar-pie .p-b{display:flex;width:100%;align-items:center;justify-content:center;gap:8px;height:50px;border:0;border-radius:10px;color:#fff;font-family:' + F + ';font-size:21px;font-weight:600;cursor:pointer;transition:filter .15s}',
    '#dkcar-pie .p-b:hover{filter:brightness(1.08)}#dkcar-pie .p-b[disabled]{opacity:.5;cursor:not-allowed}',
    '#dkcar-pie .p-g{grid-template-columns:1.25fr 1fr}',
    '#dkcar-pie .p-g>div:last-child{order:-1}',
    '#dkcar-pie .p-v{background:#1f6f3f;height:54px;font-size:23px;box-shadow:0 4px 12px rgba(31,111,63,.28)}',
    '#dkcar-pie .p-t{background:#fff;color:#800020;border:1.5px solid #800020;font-size:17px;height:54px}',
    '#dkcar-pie .p-t svg{stroke:#800020}',
    '#dkcar-pie .p-g>div:first-child .p-l{color:#6b665f;font-weight:600}',
    '#dkcar-pie .p-s{display:block;margin-top:5px;font-size:12px;color:#4a4540}',
    '#dkcar-pie .p-s.v{color:#1f6f3f;font-weight:700}',
    '#dkcar-pie .p-seg{display:block;width:100%;margin-top:8px;padding:4px 0 0;border:0;background:transparent;font-size:13px;font-weight:600;color:#141414;text-decoration:underline;text-underline-offset:3px;cursor:pointer}',
    '#dkcar-pie .p-seg:hover{color:#800020}',
    '#dkcar-pie .p-c{display:flex;justify-content:center;align-items:center;gap:10px;margin-top:8px;font-size:10.5px;color:#9a948b;white-space:nowrap}',
    '#dkcar-pie .p-c span{display:flex;align-items:center;gap:4px}',
    /* sugerencia "Sumale" */
    '#dkcar-sug{display:flex;align-items:center;gap:10px;margin:12px 0 0;padding:10px 12px;border:1px dashed #e0d6c9;border-radius:12px;background:#fff}',
    '#dkcar-sug .s-i{flex:none;width:44px;height:52px;border-radius:8px;background:#f6f4f1;overflow:hidden;display:grid;place-items:center}',
    '#dkcar-sug .s-i img{max-width:100%;max-height:100%;width:auto;height:auto;clip-path:inset(3% 4.4%);mix-blend-mode:multiply}',
    '#dkcar-sug .s-t{flex:1;min-width:0;font-size:12.5px;line-height:1.3;color:#4a4540}',
    '#dkcar-sug .s-t small{display:block;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#a8841f}',
    '#dkcar-sug .s-t b{display:block;font-size:13px;color:#141414;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#dkcar-sug .s-t em{font-style:normal;color:#1f6f3f;font-weight:600}',
    '#dkcar-sug .s-b{flex:none;min-width:40px;height:40px;padding:0 10px;border:0;border-radius:50%;background:#800020;color:#fff;font-size:24px;font-weight:600;line-height:1;cursor:pointer;display:grid;place-items:center;box-shadow:0 4px 12px rgba(128,0,32,.25)}',
    '#dkcar-sug .s-b:disabled{border-radius:20px;font-size:12px;width:auto;background:#1f6f3f}',
    '#dkcar-sug .s-sel{display:block;margin-top:5px;width:100%;max-width:200px;height:30px;padding:0 8px;border:1px solid #d9d2c8;border-radius:7px;background:#fff;font-size:12.5px;color:#141414}',
    /* vacío */
    '#dkcar-v{display:flex;flex-direction:column}',
    '#dkcar-v .v-a{display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid #ece6df;border-radius:12px;background:#fbf8f4;font-size:13px;color:#4a4540}',
    '#dkcar-v .v-a b{color:#800020}',
    '#dkcar-v .v-c{display:flex;flex-direction:column;align-items:center;text-align:center;padding:56px 10px 0}',
    '#dkcar-v .v-i{width:64px;height:64px;border-radius:50%;background:#f6ecee;display:grid;place-items:center}',
    '#dkcar-v h3{margin:16px 0 6px;font-family:' + F + ';font-size:22px;font-weight:600;text-transform:uppercase;color:#141414}',
    '#dkcar-v p{margin:0 0 18px;color:#6b665f;font-size:14px}',
    '#dkcar-v .v-ch{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:340px}',
    '#dkcar-v .v-ch a{padding:8px 14px;border-radius:999px;background:#f3eee8;color:#141414;font-size:13px;font-weight:600;text-decoration:none;transition:background .15s,color .15s}',
    '#dkcar-v .v-ch a:hover{background:#800020;color:#fff}',
    '#dkcar-v .v-go{margin-top:26px;display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 26px;border-radius:10px;background:#c9a227;color:#141414;font-weight:700;font-size:15px;text-decoration:none;box-shadow:0 6px 16px rgba(201,162,39,.35)}',
    '@media (prefers-reduced-motion:reduce){#dkg .g-fig,#dkg .g-br,#dkdp .d-pu,#dkdp .d-r b{animation:none}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'dk-car-css'; st.textContent = css; document.head.appendChild(st);

  function num(t) { var l = (t || '').replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.'); var n = parseFloat(l); return isNaN(n) ? 0 : n; }
  function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function pon(el, h) { if (el && el._dkh !== h) { el._dkh = h; el.innerHTML = h; } }
  function dd(n) { return (n < 10 ? '0' : '') + n; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch (e) { return ''; } }
  function zona() {
    var z = ls('dkZona'); if (z === 'caba' || z === 'pais') return z;
    var cp = +ls('dkCP'); return cp && !(cp >= 1000 && cp <= 1499) ? 'pais' : 'caba';
  }
  function visible(el) { return !!el && getComputedStyle(el).display !== 'none'; }

  /* despacho: mismas reglas que el resto (hora Argentina, corte 11 de lunes a viernes) */
  function pasos() {
    var a = new Date(Date.now() - 3 * 3600 * 1000), d = a.getUTCDay();
    var seg = a.getUTCHours() * 3600 + a.getUTCMinutes() * 60 + a.getUTCSeconds();
    var hoy = d !== 0 && d !== 6 && seg < CORTE * 3600, resta = Math.max(0, CORTE * 3600 - seg);
    function habil(x) { do { x = (x + 1) % 7; } while (x === 0 || x === 6); return x; }
    function nom(x) { var df = (x - d + 7) % 7; return df === 0 ? 'Hoy' : df === 1 ? 'Mañana' : DIAS[x].charAt(0).toUpperCase() + DIAS[x].slice(1); }
    var sale = hoy ? d : habil(d), salida = nom(sale);
    return { hoy: hoy, hh: dd(Math.floor(resta / 3600)), mm: dd(Math.floor(resta % 3600 / 60)), ss: dd(resta % 60),
      salida: salida, llega: salida + ' / ' + nom(habil(sale)).toLowerCase() };
  }

  function armar(m) {
    m.dataset.dkcar = 1;
    var body = m.querySelector('.modal-body'), form = m.querySelector('.modal-form'), list = m.querySelector('.js-ajax-cart-list');
    var t = m.querySelector('.modal-title');
    if (t) t.innerHTML = ic(BOLSA, 22, '#800020') + '<span>Tu carrito</span><span class="dkcar-n" style="display:none"></span>';
    var top = document.createElement('div'); top.id = 'dkcar-top';
    top.innerHTML =
      '<section id="dkg" aria-live="polite"><div class="g-a"><span class="g-ck">' + ic('<path d="M5 12l5 5 9-10"/>', 14, '#fff', 3) + '</span><p class="g-t"></p><span class="g-p"></span></div>' +
      '<div class="g-b" aria-hidden="true"><div class="g-f"><span class="g-br"></span><span class="g-gr">¡Envío gratis!</span><span class="g-fig"></span></div></div>' +
      '<div class="g-pie"><span class="g-izq"></span><span>Envío a</span><button type="button" class="g-z" data-z="caba">CABA</button><button type="button" class="g-z" data-z="pais">Resto del país</button></div></section>' +
      '<div id="dkdp"><div class="d-h"><span class="d-ti"></span><span class="d-r"></span></div><div class="d-p"><div class="d-l"></div>' +
      '<div class="d-s"><span class="d-n">1<span class="d-pu"></span></span><span class="d-t">Comprás</span><span class="d-d hoy">Hoy</span></div>' +
      '<div class="d-s"><span class="d-n">2</span><span class="d-t">Despachamos</span><span class="d-d d-sa"></span></div>' +
      '<div class="d-s"><span class="d-n">3</span><span class="d-t">Te llega</span><span class="d-d d-ll"></span></div></div>' +
      '<span class="d-pie">Llegada en CABA · al resto del país, 3 a 6 días hábiles desde el despacho</span></div>';
    body.insertBefore(top, body.firstChild);
    top.addEventListener('click', function (e) { var b = e.target.closest('.g-z'); if (b) { ls('dkZona', b.dataset.z); pintar(m); } });

    var vac = m.querySelector('.js-empty-ajax-cart');
    if (vac) {
      var chips = [['Creatina', 'creatina'], ['Proteína', 'proteina'], ['Pre-entreno', 'pre+entreno'], ['Magnesio', 'magnesio'], ['Colágeno', 'colageno']]
        .map(function (c) { return '<a href="/search/?q=' + c[1] + '">' + c[0] + '</a>'; }).join('') + '<a href="/combos-y-promos/">Combos</a>';
      var v = document.createElement('div'); v.id = 'dkcar-v';
      v.innerHTML = '<div class="v-a">' + ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M10 2h4"/>', 20, '#800020') +
        '<span class="v-at"></span></div><div class="v-c"><div class="v-i">' + ic(BOLSA, 30, '#800020', 1.8) + '</div><h3>Tu carrito está vacío</h3>' +
        '<p>¿No sabés por dónde empezar? Esto es lo más buscado:</p><div class="v-ch">' + chips + '</div>' +
        '<a class="v-go" href="/productos/?sort_by=best-selling">Ver lo más vendido ' + ic('<path d="M5 12h14M13 6l6 6-6 6"/>', 16, '#141414', 2.4) + '</a></div>';
      vac.appendChild(v);
    }

    var calc = m.querySelector('.js-shipping-calculator-container');
    if (calc && !calc.querySelector('.dkcar-eh')) {
      var h = document.createElement('div'); h.className = 'dkcar-eh';
      h.innerHTML = ic('<path d="M1 6h13v10H1z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>', 20, '#800020') +
        '<b>Calculá tu envío</b><a href="https://www.correoargentino.com.ar/formularios/cpa" target="_blank" rel="noopener">No sé mi código postal</a>';
      calc.insertBefore(h, calc.firstChild);
    }

    var cup = m.querySelector('.coupon-input');
    if (cup) {
      var ap = cup.querySelector('.js-coupon-applied');
      if (ap && ap.style.display !== 'none') cup.classList.add('dk-on');
      cup.querySelector('.accordion-item-toggle').addEventListener('click', function (e) {
        e.preventDefault(); e.stopImmediatePropagation(); cup.classList.toggle('dk-on');
      }, true);
    }

    if (form) {
      var pie = document.createElement('div'); pie.id = 'dkcar-pie';
      pie.innerHTML = '<div class="p-g"><div><span class="p-l">Tarjeta</span><button type="button" class="p-b p-t" data-pagar="tarjeta">' +
        ic('<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 9.5h20"/>', 20, '#fff', 1.9) + '<span class="p-tt"></span></button><span class="p-s p-cu"></span></div>' +
        '<div><span class="p-l">Transferencia</span><button type="button" class="p-b p-v" data-pagar="transferencia">' +
        ic('<path d="M3 10l9-5 9 5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20h18"/>', 20, '#fff', 1.9) + '<span class="p-tv"></span></button><span class="p-s v p-ah"></span></div></div>' +
        '<button type="button" class="p-seg">Seguir comprando</button>' +
        '<div class="p-c"><span>' + ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', 12, '#9a948b') + 'Pago seguro</span>' +
        '<span>' + ic('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>', 12, '#9a948b') + 'Productos originales</span>' +
        '<span>' + ic('<path d="M3 12a9 9 0 0115.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 01-15.5 6.2L3 16M3 21v-5h5"/>', 12, '#9a948b') + 'Cambios y devoluciones</span></div>';
      form.appendChild(pie);
      pie.addEventListener('click', function (e) {
        if (e.target.closest('.p-seg')) { var c = m.querySelector('.cart-continue-shopping a, .modal-close'); if (c) c.click(); return; }
        var b = e.target.closest('[data-pagar]'); if (!b || b.disabled) return;
        try { sessionStorage.setItem('dkPago', b.dataset.pagar); } catch (x) { }
        var s = m.querySelector('.js-ajax-cart-submit input[type=submit], input[name=go_to_checkout]');
        if (s) s.click(); else form.submit();
      });
    }
  }

  /* "Sumale": si llevás proteína sin creatina sugerimos la Creatina One Fit (sin sabores, se suma con un toque);
     si llevás creatina sin proteína, la Platinum Whey Star 1 kg (buena ganancia, 12/12/2026) con selector de sabor. */
  var SUG = { crea: '/productos/one-fit-creatina-200g-vsn6v/', prot: '/productos/star-nutrition-platinum-whey-protein-1kg-doypack/' };
  function sugerir(m, items) {
    var txt = [].map.call(items, function (it) { var a = it.querySelector('.cart-item-name'); return a ? a.textContent : ''; }).join(' ').toLowerCase();
    var tieneP = /prote|whey/.test(txt), tieneC = /creatin/.test(txt);
    var url = tieneP && !tieneC ? SUG.crea : tieneC && !tieneP ? SUG.prot : (!tieneP && !tieneC ? SUG.crea : '');
    var box = document.getElementById('dkcar-sug');
    if (!url || !window.drkSumar) { if (box) box.style.display = 'none'; return; }
    drkSumar.datos(url, function (o) {
      var list = m.querySelector('.js-ajax-cart-list'); if (!list) return;
      if (!o) { if (box) box.style.display = 'none'; return; }
      /* puede haber quedado otro de una llamada anterior: dejar uno solo */
      var todos = document.querySelectorAll('#dkcar-sug'); for (var i = 1; i < todos.length; i++) todos[i].remove();
      box = todos[0] || null;
      if (!box) { box = document.createElement('div'); box.id = 'dkcar-sug'; list.parentNode.insertBefore(box, list.nextSibling); }
      if (box._url !== url) {
        box._url = url;
        box.innerHTML = '<span class="s-i">' + (o.img ? '<img src="' + o.img.replace(/"/g, '') + '" alt="">' : '') + '</span>' +
          '<span class="s-t"><small>' + (url === SUG.crea ? 'Sumale creatina' : 'Sumale proteína') + '</small><b>' + o.nombre.replace(/</g, '&lt;') + '</b><em>' + plata(o.variantes[0].precio) + '</em> con transferencia' +
          drkSumar.selector(o, 's-sel') + '</span>' +
          '<button type="button" class="s-b" aria-label="Sumar ' + o.nombre.replace(/"/g, '') + ' al carrito">+</button>';
        var se = box.querySelector('select'), em = box.querySelector('em');
        if (se) se.onchange = function () { var v = o.variantes.filter(function (x) { return String(x.id) === se.value; })[0]; if (v) em.textContent = plata(v.precio); };
        box.querySelector('.s-b').onclick = function () { drkSumar.agregar(o, se ? se.value : o.variantes[0].id, this); };
      }
      box.style.display = '';
    });
  }

  function pintar(m) {
    var list = m.querySelector('.js-ajax-cart-list'); if (!list) return;
    var items = list.querySelectorAll('.js-cart-item'), lleno = items.length > 0;
    var cant = 0;
    items.forEach(function (it) {
      var q = it.querySelector('.js-cart-quantity-input'); cant += q ? (+q.value || 0) : 1;
      var sEl = it.querySelector('.js-cart-item-subtotal');
      if (sEl) {
        if (/,00\s*$/.test(sEl.textContent)) sEl.textContent = sEl.textContent.replace(/,00\s*$/, '');
        var tr = it.querySelector('.dkcar-tr');
        if (!tr) { tr = document.createElement('span'); tr.className = 'dkcar-tr'; sEl.parentNode.appendChild(tr); }
        var esRegalo = it.getAttribute('data-gift') === 'true';
        pon(tr, esRegalo ? '' : plata(num(sEl.textContent) * (1 - DESC)) + '<small>con transferencia</small>');
      }
    });
    var n = m.querySelector('.dkcar-n');
    if (n) { n.style.display = cant ? '' : 'none'; pon(n, String(cant)); }
    var top = document.getElementById('dkcar-top'), pie = document.getElementById('dkcar-pie');
    if (top) top.style.display = lleno ? '' : 'none';
    if (pie) pie.style.display = lleno ? '' : 'none';
    var x = pasos();
    var va = m.querySelector('#dkcar-v .v-at');
    pon(va, x.hoy ? '<b>Despachamos hoy</b> si comprás antes de las 11:00 · enviamos a todo el país'
      : '<b>Despachamos ' + x.salida.toLowerCase() + '</b> · corte 11:00 de lunes a viernes · enviamos a todo el país');
    if (!lleno) { var sg = document.getElementById('dkcar-sug'); if (sg) sg.style.display = 'none'; return; }
    sugerir(m, items);

    var subEl = m.querySelector('.js-cart-subtotal');
    var sub = subEl ? num(subEl.textContent) : 0;
    if (!sub) { var raw = m.querySelector('.js-subtotal-price[data-priceraw]'); if (raw) sub = (+raw.getAttribute('data-priceraw') || 0) / 100; }
    var z = zona(), tope = TOPE[z], p = Math.min(1, sub / tope), ok = p >= 1;
    var g = document.getElementById('dkg');
    if (g) {
      g.classList.toggle('ok', ok);
      pon(g.querySelector('.g-t'), ok ? '¡Tu envío es <b>gratis</b>!' : 'Te faltan <b>' + plata(tope - sub) + '</b> para el envío gratis ' + (z === 'caba' ? 'en CABA' : 'al resto del país'));
      pon(g.querySelector('.g-p'), ok ? '' : Math.round(p * 100) + '%');
      g.querySelector('.g-f').style.width = 'max(88px, ' + (p * 100).toFixed(1) + '%)';
      pon(g.querySelector('.g-izq'), ok ? 'Lo despachamos sin costo' : 'Llevás ' + plata(sub) + ' · gratis desde ' + plata(tope));
      g.querySelectorAll('.g-z').forEach(function (b) { b.classList.toggle('on', b.dataset.z === z); });
    }
    var dp = document.getElementById('dkdp');
    if (dp) {
      pon(dp.querySelector('.d-ti'), x.hoy ? 'Si comprás ahora, sale hoy' : 'Si comprás ahora');
      pon(dp.querySelector('.d-r'), x.hoy ? '<b>' + x.hh + '</b>:<b>' + x.mm + '</b>:<b>' + x.ss + '</b>' : '');
      pon(dp.querySelector('.d-sa'), x.salida); pon(dp.querySelector('.d-ll'), x.llega);
      dp.querySelector('.d-sa').classList.toggle('hoy', x.salida === 'Hoy');
      dp.querySelector('.d-ll').classList.toggle('hoy', x.salida === 'Hoy');
    }
    /* totales: el total del tema ya incluye envío y descuentos; transferencia = 15% menos sobre los productos */
    var totEl = m.querySelector('.js-cart-total');
    var tot = totEl ? num(totEl.textContent) : sub;
    if (!tot) tot = sub;
    var envio = Math.max(0, tot - sub);
    var trEl = m.querySelector('.js-payment-discount-price-cart'), trv = trEl ? num(trEl.textContent) : 0;
    var totTr = trv > 0 && trv < tot ? trv : Math.round(sub * (1 - DESC) + envio);
    if (pie) {
      pon(pie.querySelector('.p-tt'), plata(tot));
      pon(pie.querySelector('.p-cu'), '3 x <b>' + plata(tot / 3) + '</b> sin interés');
      pon(pie.querySelector('.p-tv'), plata(totTr));
      pon(pie.querySelector('.p-ah'), 'Ahorrás ' + plata(tot - totTr));
      var sub_ = m.querySelector('.js-ajax-cart-submit');
      var puede = !sub_ || sub_.style.display !== 'none';
      pie.querySelectorAll('[data-pagar]').forEach(function (b) { b.disabled = !puede; });
    }
    /* código postal guardado en el encabezado → precargarlo en el cotizador */
    var cpIn = m.querySelector('.js-shipping-input'), cp = ls('dkCP');
    if (cpIn && cp && !cpIn.value && !cpIn.dataset.dkcp) { cpIn.dataset.dkcp = 1; cpIn.value = cp; }
  }

  function ciclo() {
    var m = document.querySelector(M); if (!m) return;
    try { if (!m.dataset.dkcar) armar(m); pintar(m); } catch (e) { }
  }
  ciclo();
  setInterval(ciclo, 500);
})();
