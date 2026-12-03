/* ============================================================
   DRAKOFIT · MODO PRUEBA (no tocar este bloque)
   - drakofit.js         = lo que ven TODOS los clientes.
   - prueba/drakofit.js  = versión borrador, solo la ve quien entra con
     ?drk=prueba  (por ej. https://drakofit.com.ar/?drk=prueba).
     Para salir: ?drk=normal
   La línea del pie de Tienda Nube NO cambia: siempre carga drakofit.js
   y este bloque decide qué versión correr.
   ============================================================ */
(function(){
var DRK_VERSION = "prueba";
if (window.__DRK_CARGADO) return;
var drkModo = null;
try {
  var drkQ = location.search.match(/[?&]drk=(prueba|normal)(?:&|$)/);
  if (drkQ) {
    if (drkQ[1] === "prueba") localStorage.setItem("drk_modo", "prueba");
    else localStorage.removeItem("drk_modo");
  }
  drkModo = localStorage.getItem("drk_modo");
} catch (e) {}
if (drkModo === "prueba" && DRK_VERSION !== "prueba") {
  document.write('<script src="https://drakofitsuplementos-cyber.github.io/drakofit/prueba/drakofit.js?v=' + Date.now() + '"><\/script>');
  return;
}
window.__DRK_CARGADO = DRK_VERSION;
if (DRK_VERSION === "prueba") {
  var drkCartel = function(){
    if (document.getElementById("drk-cartel-prueba")) return;
    var a = document.createElement("a");
    a.id = "drk-cartel-prueba";
    a.href = location.pathname + "?drk=normal";
    a.textContent = "MODO PRUEBA · tocá para salir";
    a.setAttribute("style","position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#800020;color:#fff;border:2px solid #d4af37;border-radius:20px;padding:5px 14px;font:700 12px/1.2 Oswald,Arial,sans-serif;letter-spacing:.05em;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.5);");
    document.body.appendChild(a);
  };
  if (document.body) drkCartel(); else document.addEventListener("DOMContentLoaded", drkCartel);
}
/* ====================== FIN MODO PRUEBA ====================== */

/* ============================================================
   DRAKOFIT · BUNDLE COMPLETO (se carga con 1 línea en el pie)
   Incluye: barra Dónde estamos/Instagram, efecto scroll, solicitar
   stock, carrito, despacho, cuotas, envío progresivo, confianza,
   barra fija, voucher, cronómetro y reseñas. WhatsApp 11 7638-7287.
   ============================================================ */
(function(){var __c="\n    #barra-extra-nova {\n      display: flex !important;\n      align-items: stretch;\n      background: #141414;\n      border-bottom: 2px solid #d4af37;\n      font-family: 'Oswald','Arial Narrow',sans-serif;\n      text-transform: uppercase;\n      letter-spacing: .06em;\n      font-size: 13px;\n      font-weight: 600;\n      width: 100%;\n    }\n\n    #barra-extra-nova a {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 9px;\n      padding: 11px 16px;\n      flex: 1;\n      text-decoration: none;\n      color: #e8e8e8;\n      border-right: 1px solid rgba(212,175,55,.2);\n      transition: color .2s ease, background-color .2s ease;\n    }\n\n    #barra-extra-nova a:last-child { border-right: none; }\n    #barra-extra-nova a:hover { color: #d4af37; background: rgba(212,175,55,.06); }\n\n    #barra-extra-nova svg { width: 20px; height: 20px; flex: 0 0 auto; }\n\n    @media (max-width: 680px) {\n      #barra-extra-nova { font-size: 11px; letter-spacing: .03em; }\n      #barra-extra-nova a { padding: 9px 10px; gap: 6px; }\n      #barra-extra-nova svg { width: 17px; height: 17px; }\n    }\n  \n\n#cartel-envio-gratis {\n  background-color: #1f6f3f; color: #fff; padding: 12px 18px; border-radius: 8px;\n  margin: 12px 0; font-size: 14px; font-weight: bold; text-align: center; display: none;\n}\n#cartel-descuento {\n  background-color: #2d7a3a; color: #fff; padding: 14px 18px; border-radius: 8px;\n  margin: 12px 0; font-size: 14px; text-align: center; display: none;\n}\n#cartel-descuento .precio-final { font-size: 22px; font-weight: bold; }\n\n/* Despacho dentro del carrito */\n#nf-cart-despacho {\n  border: 1px solid #d4af37; background: rgba(212,175,55,.10); color: #e8e8e8;\n  border-radius: 8px; margin: 12px 0; padding: 10px 14px;\n  font-family: 'Oswald','Arial Narrow',sans-serif; text-align: center; font-size: 13px; display: none;\n}\n#nf-cart-despacho.nf-finde { border-color: #800020; background: rgba(128,0,32,.12); }\n#nf-cart-despacho .nf-hoy { color: #36d36a; font-weight: 700; text-transform: uppercase; }\n#nf-cart-despacho .nf-prep { color: #d4af37; font-weight: 700; text-transform: uppercase; }\n#nf-cart-despacho .nf-envio { color: #36d36a; font-weight: 700; text-transform: uppercase; }\n#nf-cart-despacho .nf-manana { color: #d4af37; font-weight: 700; text-transform: uppercase; }\n#nf-cart-despacho .nf-reloj { display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; justify-content: center; }\n#nf-cart-despacho .nf-cap {\n  font-family: 'Oswald', monospace; background: #d4af37; color: #141414; font-weight: 700;\n  font-size: 15px; padding: 3px 7px; border-radius: 5px; min-width: 26px; text-align: center; display: inline-block;\n}\n#nf-cart-despacho .nf-sep { color: #d4af37; font-weight: 700; font-size: 15px; }\n#nf-cart-despacho .nf-blink { animation: nfcblink 1s steps(2,start) infinite; }\n@keyframes nfcblink { 50%{opacity:.4} }\n\n/* Pago Nube: total tachado gris + precio verde + label dorado */\n.js-cart-total.nf-total-tachado {\n  text-decoration: line-through !important; color: #9a9a9a !important; opacity: .7 !important; font-size: 16px !important;\n}\n.js-payment-discount-price-cart.nf-pn-precio {\n  color: #36d36a !important; font-weight: 800 !important; font-size: 22px !important;\n}\n.js-payment-discount-name-cart.nf-pn-label { color: #d4af37 !important; font-weight: 700 !important; }\n\n\n#nf-despacho-bar {\n  width: 100%;\n  background: #141414;\n  color: #f2f2f2;\n  font-family: 'Oswald','Arial Narrow',sans-serif;\n  text-align: center;\n  padding: 10px 14px;\n  border-bottom: 2px solid #d4af37;\n  display: none;\n  box-sizing: border-box;\n}\n#nf-despacho-bar .nf-wrap {\n  display: inline-flex; align-items: center; justify-content: center;\n  gap: 14px; flex-wrap: wrap; max-width: 1100px;\n}\n#nf-despacho-bar .nf-txt {\n  text-transform: uppercase; letter-spacing: .06em; font-size: 14px;\n  display: inline-flex; align-items: center; gap: 8px; line-height: 1.35;\n}\n#nf-despacho-bar .nf-ico { color: #d4af37; font-size: 20px; line-height: 1; }\n#nf-despacho-bar .nf-hoy { color: #36d36a; font-weight: 700; }\n#nf-despacho-bar .nf-manana { color: #d4af37; font-weight: 700; }\n#nf-despacho-bar .nf-reloj { display: inline-flex; align-items: center; gap: 6px; }\n#nf-despacho-bar .nf-cap {\n  font-family: 'Oswald', monospace; background: #d4af37; color: #141414;\n  font-weight: 700; font-size: 16px; padding: 4px 8px; border-radius: 6px;\n  min-width: 28px; text-align: center; display: inline-block;\n}\n#nf-despacho-bar .nf-sep { color: #d4af37; font-weight: 700; font-size: 16px; }\n#nf-despacho-bar.nf-finde { border-bottom-color: #800020; }\n#nf-despacho-bar .nf-pulse { animation: nfpulse 1.6s ease-in-out infinite; display:inline-block; }\n#nf-despacho-bar .nf-blink { animation: nfblink 1s steps(2,start) infinite; }\n@keyframes nfpulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.18);opacity:.7} }\n@keyframes nfblink { 50%{opacity:.4} }\n@media (max-width:680px){\n  #nf-despacho-bar { padding: 8px 12px; }\n  #nf-despacho-bar .nf-wrap { gap: 8px; }\n  #nf-despacho-bar .nf-txt { font-size: 12px; letter-spacing: .03em; display: block; }\n  #nf-despacho-bar .nf-ico { font-size: 16px; vertical-align: -2px; margin-right: 4px; }\n  #nf-despacho-bar .nf-cap, #nf-despacho-bar .nf-sep { font-size: 14px; }\n  #nf-despacho-bar .nf-cap { min-width: 24px; padding: 3px 6px; }\n}\n\n\n#nf-cuotas{\n  display:none; margin:12px 0; padding:13px 16px; border-radius:10px;\n  background:linear-gradient(135deg, rgba(128,0,32,.40) 0%, rgba(20,20,20,.92) 60%);\n  border:1px solid #d4af37; box-shadow:0 0 16px rgba(212,175,55,.14);\n  font-family:'Oswald','Arial Narrow',sans-serif;\n}\n#nf-cuotas .nfc-row{ display:flex; align-items:center; justify-content:center; gap:13px; flex-wrap:wrap; }\n#nf-cuotas .nfc-ico{ width:32px; height:32px; flex:0 0 auto; }\n#nf-cuotas .nfc-txt{ text-align:left; line-height:1.15; }\n#nf-cuotas .nfc-label{\n  font-size:12px; letter-spacing:.07em; text-transform:uppercase; color:#e8e8e8; margin-bottom:2px;\n}\n#nf-cuotas .nfc-label b{ color:#d4af37; font-weight:700; }\n#nf-cuotas .nfc-badge{\n  display:inline-block; font-size:10px; letter-spacing:.05em; text-transform:uppercase; font-weight:700;\n  color:#06331b; background:#36d36a; border-radius:5px; padding:2px 7px; margin-left:5px; vertical-align:middle;\n}\n#nf-cuotas .nfc-monto{ font-size:23px; font-weight:700; color:#d4af37; line-height:1; }\n#nf-cuotas .nfc-monto span{ font-size:13px; color:#c0c0c0; font-weight:600; }\n\n\n#cartel-envio-gratis{ display:none !important; } /* oculta el cartel est\u00e1tico viejo */\n\n#nf-envio-prog{\n  display:none; margin:12px 0; padding:12px 15px; border-radius:10px;\n  background:#141414; border:1px solid #d4af37;\n  font-family:'Oswald','Arial Narrow',sans-serif;\n}\n#nf-envio-prog.nf-ok{ border-color:#36d36a; background:rgba(54,211,106,.10); }\n#nf-envio-prog .nfe-txt{\n  font-size:13px; letter-spacing:.03em; text-transform:uppercase;\n  color:#e8e8e8; text-align:center; margin-bottom:8px;\n}\n#nf-envio-prog .nfe-txt b{ color:#d4af37; }\n#nf-envio-prog.nf-ok .nfe-txt{ color:#36d36a; font-weight:700; }\n#nf-envio-prog .nfe-track{ height:9px; border-radius:6px; background:rgba(255,255,255,.08); overflow:hidden; }\n#nf-envio-prog .nfe-fill{ height:100%; width:0; border-radius:6px;\n  background:linear-gradient(90deg,#800020,#d4af37); transition:width .4s ease; }\n#nf-envio-prog.nf-ok .nfe-fill{ background:linear-gradient(90deg,#1f6f3f,#36d36a); }\n\n\n#nf-trust{\n  display:none; margin:12px 0; padding:11px 14px; border-radius:10px;\n  background:linear-gradient(135deg, rgba(128,0,32,.30) 0%, rgba(20,20,20,.92) 60%);\n  border:1px solid rgba(212,175,55,.4);\n  font-family:'Oswald','Arial Narrow',sans-serif;\n}\n#nf-trust ul{ list-style:none; margin:0; padding:0; display:flex; flex-wrap:wrap; gap:8px 16px; justify-content:center; }\n#nf-trust li{ display:flex; align-items:center; gap:6px; font-size:12px; letter-spacing:.03em; text-transform:uppercase; color:#e8e8e8; }\n#nf-trust li svg{ width:15px; height:15px; flex:0 0 auto; }\n\n\n#nf-sticky{\n  position:fixed; left:0; right:0; bottom:0; z-index:99990;\n  display:none; align-items:center; gap:10px;\n  background:#141414; border-top:2px solid #d4af37;\n  padding:9px 12px; padding-right:74px;   /* deja lugar al bot\u00f3n flotante de WhatsApp */\n  box-shadow:0 -6px 20px rgba(0,0,0,.55);\n  font-family:'Oswald','Arial Narrow',sans-serif; box-sizing:border-box;\n}\n#nf-sticky .nfs-info{ flex:1 1 auto; min-width:0; line-height:1.12; }\n#nf-sticky .nfs-lbl{ font-size:10px; letter-spacing:.07em; text-transform:uppercase; color:#c0c0c0; }\n#nf-sticky .nfs-price{ font-size:19px; font-weight:700; color:#d4af37; }\n#nf-sticky .nfs-old{ font-size:12px; color:#8a8a8a; text-decoration:line-through; margin-left:6px; font-weight:400; }\n#nf-sticky .nfs-btn{\n  flex:0 0 auto; border:none; cursor:pointer;\n  background:#C9A227; color:#fff;\n  font-family:'Oswald','Arial Narrow',sans-serif; font-weight:700;\n  text-transform:uppercase; letter-spacing:.04em; font-size:14px;\n  padding:12px 18px; border-radius:8px;\n}\n#nf-sticky.nfs-nostock{ border-top-color:#36d36a; }\n#nf-sticky.nfs-nostock .nfs-btn{ background:#25D366; border:2px solid #d4af37; }\n#nf-sticky.nfs-nostock .nfs-lbl{ color:#36d36a; font-weight:700; }\n@media (min-width:769px){ #nf-sticky{ display:none !important; } }\n\n\n#drk-trust2{max-width:1080px;margin:26px auto;padding:0 12px;box-sizing:border-box;}\n#drk-trust2 .drk-track{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}\n#drk-trust2 .card{position:relative;overflow:hidden;background:linear-gradient(180deg,#161313,#0f0f0f);border:1px solid rgba(212,175,55,.35);border-radius:16px;padding:26px 18px;text-align:center;display:flex;flex-direction:column;align-items:center;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;}\n#drk-trust2 .card:hover{transform:translateY(-4px);border-color:rgba(212,175,55,.75);box-shadow:0 10px 28px rgba(0,0,0,.5);}\n#drk-trust2 .ico{width:60px;height:60px;border-radius:50%;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 18px rgba(0,0,0,.4);flex:0 0 auto;}\n#drk-trust2 .ico svg{width:29px;height:29px;}\n#drk-trust2 .ico.g{background:radial-gradient(circle at 32% 30%,#2f7d4f,#1c5233);}\n#drk-trust2 .ico.gold{background:radial-gradient(circle at 32% 30%,#f6dd86,#b8901f);}\n#drk-trust2 .ico.b{background:radial-gradient(circle at 32% 30%,#a3324f,#5c0d23);}\n#drk-trust2 .txt{min-width:0;}\n#drk-trust2 .t{font-family:'Oswald','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.03em;font-weight:700;font-size:18px;color:#fff;margin:0 0 3px;line-height:1.1;}\n#drk-trust2 .t b{color:#d4af37;}\n#drk-trust2 .s{color:#b9b9b9;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;line-height:1.2;}\n#drk-trust2 .card.shine{border-color:rgba(212,175,55,.7);box-shadow:0 0 22px rgba(212,175,55,.15);}\n#drk-trust2 .card.shine::after{content:\"\";position:absolute;top:0;left:-60%;width:45%;height:100%;background:linear-gradient(100deg,transparent 0%,rgba(255,255,255,.14) 50%,transparent 100%);transform:skewX(-18deg);animation:drkShine 3.4s ease-in-out infinite;}\n@keyframes drkShine{0%{left:-60%}55%,100%{left:130%}}\n#drk-trust2 .drk-dup{display:none;}\n@media(max-width:720px){\n  #drk-trust2{overflow:hidden;padding:0;}\n  #drk-trust2 .drk-track{display:flex;grid-template-columns:none;gap:12px;width:max-content;animation:drkMarquee 26s linear infinite;}\n  #drk-trust2:hover .drk-track{animation-play-state:paused;}\n  #drk-trust2 .card{width:210px;flex:0 0 auto;padding:20px 16px;}\n  #drk-trust2 .ico{width:52px;height:52px;}\n  #drk-trust2 .ico svg{width:25px;height:25px;}\n  #drk-trust2 .drk-dup{display:flex;}\n}\n@keyframes drkMarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}\n@media(prefers-reduced-motion:reduce){#drk-trust2 .drk-track{animation:none!important;} #drk-trust2 .card.shine::after{animation:none;}}\n\n\n.drk-rev-mini{ display:flex; align-items:center; gap:5px; margin:7px 0 2px; text-decoration:none; }\n.drk-rev-mini .drk-stars{ display:inline-flex; gap:1px; }\n.drk-rev-mini .drk-stars svg{ width:13px; height:13px; }\n.drk-rev-mini .p{ font-family:'Oswald','Arial Narrow',sans-serif; font-weight:700; color:#d4af37; font-size:12px; }\n.drk-rev-mini .c{ color:#9a9a9a; font-size:11px; }\n.drk-rev-sum{ display:inline-flex; align-items:center; gap:9px; cursor:pointer; margin:2px 0 14px; text-decoration:none; }\n.drk-stars{ display:inline-flex; gap:2px; vertical-align:middle; }\n.drk-stars svg{ width:17px; height:17px; }\n.drk-rev-sum .prom{ font-family:'Oswald','Arial Narrow',sans-serif; font-weight:700; color:#d4af37; font-size:16px; }\n.drk-rev-sum .cnt{ color:#b9b9b9; font-size:13px; text-decoration:underline; }\n.drk-rev{ margin:26px 0; padding:24px; border-radius:14px; background:linear-gradient(180deg,#161313,#111); border:1px solid rgba(212,175,55,.2); font-family:-apple-system,'Segoe UI',Roboto,sans-serif; }\n.drk-rev__summary{ display:flex; gap:26px; align-items:center; flex-wrap:wrap; margin-bottom:18px; }\n.drk-rev__score{ text-align:center; }\n.drk-rev__num{ font-family:'Oswald','Arial Narrow',sans-serif; font-size:52px; font-weight:700; color:#d4af37; line-height:1; }\n.drk-rev__sub{ font-size:11px; color:#b9b9b9; text-transform:uppercase; letter-spacing:.05em; margin-top:5px; }\n.drk-rev__bars{ flex:1; min-width:220px; }\n.drk-rev__bar{ display:flex; align-items:center; gap:9px; margin:3px 0; }\n.drk-rev__bar .lvl{ color:#b9b9b9; font-size:12px; width:10px; font-family:'Oswald','Arial Narrow',sans-serif; }\n.drk-rev__bar .track{ flex:1; height:7px; border-radius:5px; background:rgba(255,255,255,.08); overflow:hidden; }\n.drk-rev__bar .fill{ display:block; height:100%; background:#d4af37; border-radius:5px; }\n.drk-rev__bar .pct{ color:#8a8a8a; font-size:11px; width:34px; text-align:right; }\n.drk-rev__toggle{ display:block; width:100%; margin:6px 0 0; cursor:pointer; background:transparent; border:1px solid #d4af37; color:#d4af37; font-family:'Oswald','Arial Narrow',sans-serif; text-transform:uppercase; letter-spacing:.05em; font-weight:700; font-size:14px; padding:11px; border-radius:9px; transition:background .2s ease; }\n.drk-rev__toggle:hover{ background:rgba(212,175,55,.1); }\n.drk-rev__list{ display:none; margin-top:16px; grid-template-columns:1fr 1fr; gap:12px; }\n.drk-rev.drk-open .drk-rev__list{ display:grid; }\n.drk-rev__card{ padding:14px 16px; border-radius:11px; background:#141414; border:1px solid rgba(212,175,55,.18); }\n.drk-rev__who{ font-family:'Oswald','Arial Narrow',sans-serif; font-weight:600; letter-spacing:.03em; color:#fff; font-size:15px; display:inline-flex; align-items:center; gap:8px; }\n.drk-rev__ver{ font-size:9px; text-transform:uppercase; letter-spacing:.05em; color:#06331b; background:#36d36a; border-radius:4px; padding:2px 6px; font-weight:700; }\n.drk-rev__meta{ display:flex; align-items:center; gap:8px; margin:6px 0; }\n.drk-stars.sm svg{ width:14px; height:14px; }\n.drk-rev__date{ color:#8a8a8a; font-size:11px; }\n.drk-rev__txt{ color:#d8d8d8; font-size:14px; line-height:1.5; margin:0; }\n@media(max-width:600px){ .drk-rev__list{ grid-template-columns:1fr; } }\n";try{var s=document.createElement('style');s.appendChild(document.createTextNode(__c));(document.head||document.documentElement).appendChild(s);}catch(e){}})();
(function(){var __h="<div id=\"barra-extra-nova\" style=\"display:none;\">\n\n  \n\n  <a href=\"https://maps.app.goo.gl/L39x7Emy4xjU8Z6D7\" target=\"_blank\" rel=\"noopener\">\n    <svg viewBox=\"0 0 24 24\"><defs><clipPath id=\"pinClip\"><path d=\"M12 2C7.9 2 4.5 5.4 4.5 9.5c0 5 7.5 12.5 7.5 12.5s7.5-7.5 7.5-12.5C19.5 5.4 16.1 2 12 2z\"/></clipPath></defs><g clip-path=\"url(#pinClip)\"><rect x=\"0\" y=\"0\" width=\"12\" height=\"10\" fill=\"#EA4335\"/><rect x=\"12\" y=\"0\" width=\"12\" height=\"10\" fill=\"#4285F4\"/><rect x=\"0\" y=\"10\" width=\"10\" height=\"14\" fill=\"#FBBC04\"/><rect x=\"10\" y=\"10\" width=\"14\" height=\"14\" fill=\"#34A853\"/><polygon points=\"24,7 24,24 6,24\" fill=\"#34A853\"/></g><circle cx=\"12\" cy=\"9.3\" r=\"3\" fill=\"#fff\"/></svg>\n    D\u00f3nde estamos\n  </a>\n\n  <a href=\"https://www.instagram.com/drakofitsuplementos\" target=\"_blank\" rel=\"noopener\">\n    <svg viewBox=\"0 0 24 24\"><defs><radialGradient id=\"igGrad\" cx=\"30%\" cy=\"107%\" r=\"150%\"><stop offset=\"0%\" stop-color=\"#fdf497\"/><stop offset=\"5%\" stop-color=\"#fdf497\"/><stop offset=\"45%\" stop-color=\"#fd5949\"/><stop offset=\"60%\" stop-color=\"#d6249f\"/><stop offset=\"90%\" stop-color=\"#285AEB\"/></radialGradient></defs><rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"6\" fill=\"url(#igGrad)\"/><rect x=\"5.2\" y=\"5.2\" width=\"13.6\" height=\"13.6\" rx=\"4.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"3.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/><circle cx=\"16.6\" cy=\"7.4\" r=\"1.15\" fill=\"#fff\"/></svg>\n    Instagram\n  </a>\n\n</div>\n\n\n\n\n\n\n<div id=\"cartel-envio-gratis\">\u2705 \u00a1Env\u00edo gratis desbloqueado! (compras desde $140.000)</div>\n\n<div id=\"cartel-descuento\">\n  \u2705 Pagando con Transferencia o Efectivo obten\u00e9s un <strong>15% OFF</strong><br>\n  <span style=\"font-size: 13px;\">En el paso de pago tu precio final ser\u00e1 </span>\n  <span class=\"precio-final\" id=\"precio-con-descuento\"></span>\n</div>\n\n<div id=\"nf-cart-despacho\"></div>\n\n\n\n\n\n\n<div id=\"nf-despacho-bar\"></div>";function inj(){try{var d=document.createElement('div');d.innerHTML=__h;while(d.firstChild){document.body.appendChild(d.firstChild);}}catch(e){}}if(document.body){inj();}else{document.addEventListener('DOMContentLoaded',inj);}})();

window.DRK_WSP = "5491176387287";

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    document.body.classList.add("scrolled");
  } else {
    document.body.classList.remove("scrolled");
  }
});


document.addEventListener("DOMContentLoaded", function () {

  /* ========= OBTENER SABOR REAL ========= */
  function obtenerSaborActual() {
    var sabor = "No especificado";

    var selectVariante = document.querySelector(
      'select[name="variant"], select.js-variant-select, select[data-variant-id]'
    );
    if (selectVariante && selectVariante.selectedIndex >= 0) {
      var texto = selectVariante.options[selectVariante.selectedIndex].text.trim();
      if (texto) return texto;
    }

    var varianteActiva = document.querySelector(
      ".js-insta-variant.active, .js-insta-variant.selected, .variant-option.active, .variant-option.selected"
    );
    if (varianteActiva) {
      return (
        varianteActiva.dataset.option ||
        varianteActiva.dataset.value ||
        varianteActiva.innerText.trim()
      );
    }

    return sabor;
  }

  /* ========= BOTON FICHA PRODUCTO ========= */
  function actualizarBotonProducto() {
    var botonAdd = document.querySelector("input.js-addtocart, button.js-addtocart");
    if (botonAdd && botonAdd.closest("#quickshop-form")) botonAdd = null; // dejar el quickshop a su propio script
    if (!botonAdd) return;

    botonAdd.style.backgroundColor = "#C9A227";
    botonAdd.style.borderColor = "#C9A227";
    botonAdd.style.color = "#fff";

    var esSinStock = botonAdd.classList.contains("nostock") || botonAdd.disabled;
    var botonConsulta = document.querySelector(".btn-consultar-stock");

    var producto =
      (document.querySelector("h1") && document.querySelector("h1").innerText.trim()) || "Producto";

    if (esSinStock) {
      botonAdd.style.display = "none";

      if (!botonConsulta) {
        botonConsulta = document.createElement("a");
        botonConsulta.className = "btn btn-consultar-stock btn-block mb-4";
        botonConsulta.innerHTML = '<svg viewBox="0 0 24 24" fill="#fff" style="width:19px;height:19px;flex:0 0 auto;"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.003a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 5.82 2.41 8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42-.14 0-.31-.02-.47-.02-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03 0 1.19.87 2.35.99 2.51.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg> Solicitar stock';
        botonConsulta.href = "#";

        /* ===== VISUAL DEL BOTON (solo estetica) ===== */
        botonConsulta.style.backgroundColor = "#25D366";
        botonConsulta.style.color = "#ffffff";
        botonConsulta.style.fontFamily = "'Oswald','Arial Narrow',sans-serif";
        botonConsulta.style.fontWeight = "700";
        botonConsulta.style.textTransform = "uppercase";
        botonConsulta.style.letterSpacing = ".05em";
        botonConsulta.style.fontSize = "15px";
        botonConsulta.style.padding = "14px";
        botonConsulta.style.textAlign = "center";
        botonConsulta.style.display = "flex";
        botonConsulta.style.alignItems = "center";
        botonConsulta.style.justifyContent = "center";
        botonConsulta.style.gap = "8px";
        botonConsulta.style.border = "2px solid #d4af37";
        botonConsulta.style.borderRadius = "8px";
        botonConsulta.style.textDecoration = "none";
        botonConsulta.style.marginBottom = "8px";
        botonConsulta.style.boxShadow = "0 0 12px rgba(37,211,102,.45)";

        botonConsulta.addEventListener("click", function (e) {
          e.preventDefault();

          var sabor = obtenerSaborActual();

          var mensaje =
            "Hola! Queria consultar stock del producto:\n\n" +
            producto +
            "\nSabor: " +
            sabor;

          window.location.href =
            "https://wa.me/" + (window.DRK_WSP || "5491176387287") + "?text=" +
              encodeURIComponent(mensaje);
        });

        botonAdd.parentNode.insertBefore(botonConsulta, botonAdd);
      }

      /* ===== CARTELITO EXPLICATIVO (solo si esta sin stock) ===== */
      if (botonConsulta && !document.getElementById("nf-solicitar-info")) {
        var info = document.createElement("div");
        info.id = "nf-solicitar-info";
        info.style.border = "1px solid #800020";
        info.style.background = "rgba(128,0,32,.12)";
        info.style.borderRadius = "8px";
        info.style.padding = "12px 14px";
        info.style.marginBottom = "16px";
        info.style.fontSize = "13px";
        info.style.lineHeight = "1.5";
        info.style.color = "#e8e8e8";
        info.innerHTML =
          '<strong style="color:#d4af37;">&iquest;Sin stock? Lo conseguimos para vos.</strong><br>' +
          'Toc&aacute; <strong>&ldquo;Solicitar stock&rdquo;</strong> y coordinamos por WhatsApp: lo traemos, ' +
          'lo damos de alta y te avisamos apenas est&eacute; disponible.';
        botonConsulta.parentNode.insertBefore(info, botonConsulta.nextSibling);
      }

    } else {
      if (botonConsulta) botonConsulta.remove();
      var infoViejo = document.getElementById("nf-solicitar-info");
      if (infoViejo) infoViejo.remove();
      botonAdd.style.display = "";
    }
  }

  /* ========= EVENTOS VARIANTES ========= */
  document.addEventListener("change", function (e) {
    if (
      e.target.matches(
        'select[name="variant"], select.js-variant-select, select[data-variant-id]'
      )
    ) {
      setTimeout(actualizarBotonProducto, 100);
    }
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest(".js-insta-variant, .variant-option")) {
      setTimeout(actualizarBotonProducto, 100);
    }
  });

  /* ===== correr al cargar + reintentos cortos (sin loops infinitos) ===== */
  actualizarBotonProducto();
  [150, 400, 800, 1500, 2500].forEach(function (t) {
    setTimeout(actualizarBotonProducto, t);
  });
  setInterval(actualizarBotonProducto, 1000);
});


document.addEventListener("DOMContentLoaded", function () {

  function actualizarCartelListado() {

    var labels = document.querySelectorAll(".js-stock-label, .item-stock");

    labels.forEach(function(label) {

      var texto = label.innerText.trim().toLowerCase();

      if (texto === "sin stock" || texto === "agotado") {
        label.style.display = "none";   /* cartelito oculto: dejamos solo el boton de abajo */
      }
    });
  }

  /* correr al cargar + al scrollear + reintentos + intervalo.
     Es idempotente (dataset.consultarActivo), así que no reprocesa. */
  actualizarCartelListado();
  document.addEventListener("scroll", actualizarCartelListado);
  [150, 400, 800, 1500, 2500].forEach(function (t) {
    setTimeout(actualizarCartelListado, t);
  });
  setInterval(actualizarCartelListado, 1000);
});


(function() {
  function moverBarra() {
    var barra = document.getElementById("barra-extra-nova");
    if (!barra) return;

    var header = document.querySelector("header, .site-header, .js-header, .header");

    if (header && header.parentNode) {
      header.parentNode.insertBefore(barra, header.nextSibling);
      barra.style.display = "flex";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", moverBarra);
  } else {
    moverBarra();
  }
})();


(function () {
  var PISO_ENVIO = 140000;
  var HORA_PEDIDO = 11;
  var HORA_REPARTO = 14;
  var HORA_CIERRE = 21;
  var yaCartel = false, yaDespacho = false;

  function num(txt){ var l=(txt||'').replace(/[^\d.,]/g,'').replace(/\./g,'').replace(',','.'); var n=parseFloat(l); return (!isNaN(n)&&n>0)?n:null; }
  function fmt(n){ return '$'+n.toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function ahoraAR(){ return new Date(new Date().toLocaleString('en-US',{timeZone:'America/Argentina/Buenos_Aires'})); }
  function dd(n){ return (n<10?'0':'')+n; }

  function getSubtotal(){
    var el = document.querySelector('.js-cart-subtotal-price, .js-subtotal-price');
    return el ? num(el.innerText) : null;
  }
  function getTransfer(){
    var el = document.querySelector('.js-payment-discount-price-cart');
    if (el){
      var n2 = num(el.innerText);
      if (n2) return n2;
      var raw = el.getAttribute('data-priceraw-without-shipping') || el.getAttribute('data-priceraw');
      if (raw){ var n = parseFloat(raw); if(!isNaN(n)&&n>0) return n/100; }
    }
    return null;
  }

  function insertarCartel(){
    if (yaCartel) return;
    var cD=document.getElementById('cartel-descuento'), cE=document.getElementById('cartel-envio-gratis');
    if(!cD||!cE) return;
    var ref = document.querySelector('.js-subtotal-price, .js-cart-subtotal-price, .js-cart-total-container');
    if (ref){
      var cont = ref.closest('.js-cart-summary, [class*="cart-summary"], [class*="cart-resume"]') || ref.parentNode;
      if (cont && cont.parentNode){
        cont.parentNode.insertBefore(cD, cont);
        cont.parentNode.insertBefore(cE, cD);
        yaCartel = true;
      }
    }
  }
  function actualizarCartel(){
    var cD=document.getElementById('cartel-descuento'), cE=document.getElementById('cartel-envio-gratis');
    var pe=document.getElementById('precio-con-descuento');
    if(!cD||!pe) return;
    var sub=getSubtotal(), tr=getTransfer();
    if(tr){ pe.innerText=fmt(tr); cD.style.display='block'; } else { cD.style.display='none'; }
    if(cE) cE.style.display=(sub && sub>=PISO_ENVIO)?'block':'none';
  }

  function renderDespacho(bar){
    var a=ahoraAR(), dia=a.getDay(), hora=a.getHours(), min=a.getMinutes(), seg=a.getSeconds();
    var esFinde=(dia===0||dia===6);
    bar.classList.remove('nf-finde');

    if(!esFinde && hora < HORA_PEDIDO){
      var rest=((HORA_PEDIDO-hora)*3600)-(min*60)-seg;
      var h=Math.floor(rest/3600), m=Math.floor((rest%3600)/60), s=rest%60;
      return '&#9201; Ped&iacute; antes de las ' + HORA_PEDIDO + ':00 y <span class="nf-hoy">lo despachamos hoy</span>' +
        '<span class="nf-reloj"><span class="nf-cap">'+dd(h)+'</span><span class="nf-sep">:</span>'+
        '<span class="nf-cap">'+dd(m)+'</span><span class="nf-sep">:</span>'+
        '<span class="nf-cap nf-blink">'+dd(s)+'</span></span>';
    }
    if(!esFinde && hora >= HORA_PEDIDO && hora < HORA_REPARTO){
      return '&#128230; <span class="nf-prep">Estamos preparando los despachos de hoy</span> &middot; las entregas salen desde las 14:00';
    }
    if(!esFinde && hora >= HORA_REPARTO && hora < HORA_CIERRE){
      return '&#128676; <span class="nf-envio">Estamos entregando en AMBA</span> &middot; hoy hasta las 21:00';
    }
    bar.classList.add('nf-finde');
    var prox;
    if(dia===5 && hora>=HORA_PEDIDO) prox='el <span class="nf-manana">lunes</span>';
    else if(dia===6) prox='el <span class="nf-manana">lunes</span>';
    else if(dia===0) prox='el <span class="nf-manana">lunes</span>';
    else prox='<span class="nf-manana">ma&ntilde;ana</span>';
    return '&#128230; Despachamos tu pedido ' + prox + ' &middot; ped&iacute; antes de las 11:00';
  }
  function insertarDespacho(){
    if(yaDespacho) return;
    var bar=document.getElementById('nf-cart-despacho');
    if(!bar) return;
    var ref=document.querySelector('.js-cart-total-container');
    if(ref && ref.parentNode){
      ref.parentNode.insertBefore(bar, ref);
      bar.style.display='block';
      yaDespacho=true;
    }
  }
  function actualizarDespacho(){
    var bar=document.getElementById('nf-cart-despacho');
    if(bar && bar.style.display!=='none') bar.innerHTML=renderDespacho(bar);
  }

  function destacarPagoNube(){
    var total=document.querySelector('.js-cart-total');
    if(total) total.classList.add('nf-total-tachado');
    var precio=document.querySelector('.js-payment-discount-price-cart');
    if(precio) precio.classList.add('nf-pn-precio');
    var label=document.querySelector('.js-payment-discount-name-cart');
    if(label) label.classList.add('nf-pn-label');
  }

  function tick(){
    insertarCartel(); actualizarCartel();
    insertarDespacho(); actualizarDespacho();
    destacarPagoNube();
  }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();


(function () {
  var HORA_PEDIDO = 11;
  var HORA_REPARTO = 14;
  var HORA_CIERRE = 21;
  var yaInsertadaDespacho = false;

  function ahoraArgentina() {
    var str = new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' });
    return new Date(str);
  }
  function dd(n) { return (n < 10 ? '0' : '') + n; }

  function render() {
    var bar = document.getElementById('nf-despacho-bar');
    if (!bar) return '';
    var ahora = ahoraArgentina();
    var dia = ahora.getDay(), hora = ahora.getHours(), min = ahora.getMinutes(), seg = ahora.getSeconds();
    var esFinde = (dia === 0 || dia === 6);
    bar.classList.remove('nf-finde');

    if (!esFinde && hora < HORA_PEDIDO) {
      var rest = ((HORA_PEDIDO - hora) * 3600) - (min * 60) - seg;
      var h = Math.floor(rest / 3600), m = Math.floor((rest % 3600) / 60), s = rest % 60;
      return '<span class="nf-wrap">' +
        '<span class="nf-txt"><span class="nf-ico nf-pulse">&#9201;</span> Ped&iacute; antes de las ' + HORA_PEDIDO + ':00 y <span class="nf-hoy">despachamos HOY</span></span>' +
        '<span class="nf-reloj">' +
          '<span class="nf-cap">' + dd(h) + '</span><span class="nf-sep">:</span>' +
          '<span class="nf-cap">' + dd(m) + '</span><span class="nf-sep">:</span>' +
          '<span class="nf-cap nf-blink">' + dd(s) + '</span>' +
        '</span>' +
      '</span>';
    }
    if (!esFinde && hora >= HORA_PEDIDO && hora < HORA_REPARTO) {
      return '<span class="nf-wrap"><span class="nf-txt"><span class="nf-ico">&#128230;</span> <span class="nf-manana">Preparando los despachos de hoy</span> &middot; salen desde las 14:00</span></span>';
    }
    if (!esFinde && hora >= HORA_REPARTO && hora < HORA_CIERRE) {
      return '<span class="nf-wrap"><span class="nf-txt"><span class="nf-ico">&#128676;</span> <span class="nf-hoy">Entregando en AMBA</span> &middot; hoy hasta las 21:00</span></span>';
    }

    bar.classList.add('nf-finde');
    var proximo;
    if (dia === 5 && hora >= HORA_PEDIDO) proximo = 'el <span class="nf-manana">lunes</span>';
    else if (dia === 6) proximo = 'el <span class="nf-manana">lunes</span>';
    else if (dia === 0) proximo = 'el <span class="nf-manana">lunes</span>';
    else proximo = '<span class="nf-manana">ma&ntilde;ana</span>';
    return '<span class="nf-wrap"><span class="nf-txt"><span class="nf-ico">&#128230;</span> Despachamos tu pedido ' + proximo +
           ' &middot; ped&iacute; antes de las 11:00</span></span>';
  }

  function insertarBarra() {
    if (yaInsertadaDespacho) return;
    var bar = document.getElementById('nf-despacho-bar');
    if (!bar) return;
    var header = document.querySelector('header, .site-header, .js-header, .header');
    if (header && header.parentNode) {
      header.parentNode.insertBefore(bar, header);
      bar.style.display = 'block';
      yaInsertadaDespacho = true;
    }
  }

  function actualizar() {
    var bar = document.getElementById('nf-despacho-bar');
    if (bar) bar.innerHTML = render();
    var fichas = document.querySelectorAll('.nf-despacho-ficha');
    for (var i = 0; i < fichas.length; i++) fichas[i].innerHTML = render();
  }

  function tick() { insertarBarra(); actualizar(); }

  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();


(function () {
  var WSP = window.DRK_WSP || "5491176387287";

  function saborActualQS(scope) {
    var sel = scope.querySelector('.js-insta-variant.selected');
    if (sel) return (sel.getAttribute('data-option') || sel.innerText || 'No especificado').trim();
    return 'No especificado';
  }
  function nombreQS(scope) {
    var n = scope.querySelector('.js-item-name');
    return n ? n.innerText.trim() : 'Producto';
  }

  function actualizarQuickshop() {
    var form = document.getElementById('quickshop-form');
    if (!form) return;                          // no hay quickshop abierto
    var scope = form.closest('.js-item-variants') || form.parentNode;

    var btn = form.querySelector('input.js-addtocart, button.js-addtocart');
    if (!btn) return;

    var sinStock = (function(){
      var sel = scope.querySelector('.js-insta-variant.selected');
      if (sel && sel.classList.contains('btn-variant-no-stock')) return true;
      var cont = scope.querySelector('[data-variants]') || document.querySelector('#quickshop-modal [data-variants]');
      var vs = null; if (cont){ try{ vs = JSON.parse(cont.getAttribute('data-variants')); }catch(e){} }
      if (vs && vs.length){
        var opt = sel ? (sel.getAttribute('data-option')||'').trim() : null;
        if (opt){ for (var i=0;i<vs.length;i++){ if ((vs[i].option0||'')===opt) return vs[i].available===false; } }
        else { if (vs.length===1) return vs[0].available===false; var todas=true; for (var j=0;j<vs.length;j++){ if (vs[j].available!==false){ todas=false; break; } } if (todas) return true; }
      }
      if (btn.disabled || btn.classList.contains('nostock')) return true;
      var ph = form.querySelector('.js-addtocart-placeholder'); if (ph){ var st=getComputedStyle(ph); if (st.display!=='none' && ph.offsetParent!==null) return true; }
      return false;
    })();
    var yaExiste = form.querySelector('.btn-solicitar-qs');

    if (sinStock) {
      btn.style.display = 'none';
      var ph = form.querySelector('.js-addtocart-placeholder');
      if (ph) ph.style.display = 'none';

      if (!yaExiste) {
        var a = document.createElement('a');
        a.className = 'btn btn-solicitar-qs';
        a.href = '#';
        a.innerHTML = '<svg viewBox="0 0 24 24" fill="#fff" style="width:19px;height:19px;flex:0 0 auto;"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.003a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 5.82 2.41 8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42-.14 0-.31-.02-.47-.02-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03 0 1.19.87 2.35.99 2.51.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg> Solicitar stock';
        a.style.backgroundColor = '#25D366';
        a.style.color = '#ffffff';
        a.style.fontFamily = "'Oswald','Arial Narrow',sans-serif";
        a.style.fontWeight = '700';
        a.style.textTransform = 'uppercase';
        a.style.letterSpacing = '.05em';
        a.style.fontSize = '15px';
        a.style.padding = '14px';
        a.style.width = '100%';
        a.style.textAlign = 'center';
        a.style.display = 'flex';
        a.style.alignItems = 'center';
        a.style.justifyContent = 'center';
        a.style.gap = '8px';
        a.style.border = '2px solid #d4af37';
        a.style.borderRadius = '8px';
        a.style.textDecoration = 'none';
        a.style.boxShadow = '0 0 12px rgba(37,211,102,.45)';

        a.addEventListener('click', function (e) {
          e.preventDefault();
          var msg = "Hola! Queria consultar stock del producto:\n\n" +
                    nombreQS(scope) + "\nSabor: " + saborActualQS(scope);
          window.location.href = "https://wa.me/" + WSP + "?text=" + encodeURIComponent(msg);
        });

        btn.parentNode.insertBefore(a, btn);
      }
    } else {
      if (yaExiste) yaExiste.remove();
      btn.style.display = '';
    }
  }

  document.addEventListener('DOMContentLoaded', actualizarQuickshop);

  /* respuesta inmediata al cambiar de sabor (evento, no loop) */
  document.addEventListener('click', function (e) {
    if (e.target.closest('.js-insta-variant')) {
      setTimeout(actualizarQuickshop, 120);
      setTimeout(actualizarQuickshop, 400);
    }
  });

  setInterval(actualizarQuickshop, 800);
})();


(function () {
  var CUOTAS = 2;   // <-- cuotas sin interés a mostrar
  var yaCuotas = false;

  function num(txt){ var l=(txt||'').replace(/[^\d.,]/g,'').replace(/\./g,'').replace(',','.'); var n=parseFloat(l); return (!isNaN(n)&&n>0)?n:null; }
  function fmt(n){ return '$'+n.toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2}); }

  /* total de TARJETA (el monto tachado): las cuotas se calculan sobre ese valor */
  function getTotalTarjeta(){
    var el = document.querySelector('.js-cart-total');
    return el ? num(el.innerText) : null;
  }

  function insertar(){
    if (yaCuotas) return;
    if (document.getElementById('nf-cuotas')) { yaCuotas = true; return; }
    var ref = document.querySelector('.js-cart-total-container');
    if (ref && ref.parentNode){
      var d = document.createElement('div');
      d.id = 'nf-cuotas';
      ref.parentNode.insertBefore(d, ref);
      yaCuotas = true;
    }
  }

  function actualizar(){
    var d = document.getElementById('nf-cuotas');
    if (!d) return;
    var total = getTotalTarjeta();
    if (total){
      var cuota = total / CUOTAS;
      d.innerHTML =
        '<div class="nfc-row">' +
          '<svg class="nfc-ico" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2" stroke-linejoin="round">' +
            '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 9.5h20"/><path d="M5.5 14.5h4.5"/>' +
          '</svg>' +
          '<div class="nfc-txt">' +
            '<div class="nfc-label">Pag&aacute; en <b>' + CUOTAS + ' cuotas</b>' +
              '<span class="nfc-badge">Sin inter&eacute;s</span></div>' +
            '<div class="nfc-monto">' + fmt(cuota) + ' <span>c/u</span></div>' +
          '</div>' +
        '</div>';
      d.style.display = 'block';
    } else {
      d.style.display = 'none';
    }
  }

  function tick(){ insertar(); actualizar(); }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();


(function(){
  var PISO_PAIS = 140000;   // envío gratis a todo el país (config nativa)
  var PISO_CABA = 80000;    // envío gratis CABA sobre subtotal de lista/tarjeta (config nativa)
  var yaProg = false;

  function num(txt){ var l=(txt||'').replace(/[^\d.,]/g,'').replace(/\./g,'').replace(',','.'); var n=parseFloat(l); return (!isNaN(n)&&n>0)?n:null; }
  function fmt(n){ return '$'+n.toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function getSub(){ var el=document.querySelector('.js-cart-subtotal-price, .js-subtotal-price'); return el?num(el.innerText):null; }
  /* detecta si la opción de envío elegida es CABA (mismo criterio que el voucher) */
  function esCABA(){
    var sel=document.querySelector('input.js-shipping-method:checked')||document.querySelector('input.js-shipping-method');
    if(!sel) return null;                       // todavía no cotizó -> null
    var li=sel.closest('.js-shipping-list-item')||sel.closest('li'); if(!li) return false;
    var n=li.querySelector('[data-component="option.name"]');
    return n ? /C\.?A\.?B\.?A/i.test(n.innerText) : false;   // acepta CABA y C.A.B.A
  }

  function insertar(){
    if(yaProg) return;
    if(document.getElementById('nf-envio-prog')){ yaProg=true; return; }
    var ref=document.querySelector('.js-subtotal-price, .js-cart-subtotal-price, .js-cart-total-container');
    if(ref){
      var cont=ref.closest('.js-cart-summary, [class*="cart-summary"], [class*="cart-resume"]')||ref.parentNode;
      if(cont && cont.parentNode){
        var d=document.createElement('div'); d.id='nf-envio-prog';
        d.innerHTML='<div class="nfe-txt"></div><div class="nfe-track"><div class="nfe-fill"></div></div>';
        cont.parentNode.insertBefore(d, cont);
        yaProg=true;
      }
    }
  }
  function actualizar(){
    var d=document.getElementById('nf-envio-prog'); if(!d) return;
    var sub=getSub();
    if(sub===null){ d.style.display='none'; return; }
    /* elegir piso según zona: si eligió CABA -> 80.000; si no (interior o sin cotizar) -> 140.000 */
    var caba=esCABA();
    var PISO = (caba===true) ? PISO_CABA : PISO_PAIS;
    var zona = (caba===true) ? ' en CABA' : '';
    var txt=d.querySelector('.nfe-txt'), fill=d.querySelector('.nfe-fill');
    var pct=Math.min(100, (sub/PISO)*100);
    fill.style.width=pct+'%';
    if(sub>=PISO){
      d.classList.add('nf-ok');
      txt.innerHTML='&#127881; &iexcl;Ten&eacute;s env&iacute;o GRATIS'+zona+'!';
    } else {
      d.classList.remove('nf-ok');
      txt.innerHTML='Te faltan <b>'+fmt(PISO-sub)+'</b> para env&iacute;o <b>GRATIS'+zona+'</b>'+(caba===true?' &#128690;':'');
    }
    d.style.display='block';
  }
  function tick(){ insertar(); actualizar(); }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();


(function(){
  /* ►► Editá acá tus diferenciales (que sean 100% verdaderos) */
  var ITEMS = [
    "Productos 100% originales",
    "Dep\u00f3sito propio en Caballito",
    "Env\u00edo propio en CABA",
    "Atenci\u00f3n real por WhatsApp"
  ];
  var yaTrust=false;
  var CHK='<svg viewBox="0 0 24 24" fill="none" stroke="#36d36a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';

  function insertar(){
    if(yaTrust) return;
    if(document.getElementById('nf-trust')){ yaTrust=true; return; }
    var ref=document.querySelector('.js-cart-total-container');
    if(ref && ref.parentNode){
      var d=document.createElement('div'); d.id='nf-trust';
      var html='<ul>';
      for(var i=0;i<ITEMS.length;i++){ html+='<li>'+CHK+ITEMS[i]+'</li>'; }
      html+='</ul>';
      d.innerHTML=html;
      ref.parentNode.insertBefore(d, ref.nextSibling);
      d.style.display='block';
      yaTrust=true;
    }
  }
  document.addEventListener('DOMContentLoaded', insertar);
  setInterval(insertar, 1000);
})();


(function(){
  var WSP = window.DRK_WSP || "5491176387287";
  var bar = null;

  function q(s){ return document.querySelector(s); }
  function t(el){ return el ? el.innerText.trim() : ''; }
  function realBtn(){
    var b = q('input.js-addtocart[data-store="product-buy-button"]');
    if (b && b.closest('#quickshop-form')) return null;   // nunca el del quickshop
    return b;
  }
  function esFicha(){
    // solo es ficha de producto si estan el titulo Y el boton de compra reales
    return !!(q('h1.js-product-name') && realBtn());
  }
  function carritoAbierto(){
    var m = document.getElementById('modal-cart');
    return !!(m && m.classList.contains('modal-show'));
  }
  function btnSolicitarReal(){
    // el boton verde "Solicitar stock" que inserta tu otro script en la ficha
    var b = q('.btn-consultar-stock');
    return (b && b.offsetParent !== null) ? b : null;
  }
  function sabor(){
    var s = q('.js-insta-variant.selected');
    return s ? (s.getAttribute('data-option') || s.innerText || '').trim() : '';
  }

  function crear(){
    if (bar) return;
    if (!esFicha()) return;                  // solo en la ficha de producto
    bar = document.createElement('div');
    bar.id = 'nf-sticky';
    bar.innerHTML =
      '<div class="nfs-info">' +
        '<div class="nfs-lbl">Transferencia</div>' +
        '<div><span class="nfs-price"></span><span class="nfs-old"></span></div>' +
      '</div>' +
      '<button class="nfs-btn" type="button">Agregar</button>';
    document.body.appendChild(bar);

    bar.querySelector('.nfs-btn').addEventListener('click', function(){
      var rb = realBtn();
      var sinStock = rb && (rb.classList.contains('nostock') || rb.disabled);
      if (sinStock){
        var prod = t(q('h1.js-product-name')) || 'Producto';
        var msg = "Hola! Queria consultar stock del producto:\n\n" + prod +
                  "\nSabor: " + (sabor() || 'No especificado');
        window.location.href = "https://wa.me/" + WSP + "?text=" + encodeURIComponent(msg);
      } else if (rb){
        rb.click();
      }
    });
  }

  function refrescar(){
    if (!esFicha()){ if (bar) bar.style.display='none'; return; }  // fuera de la ficha: no mostrar
    if (!bar){ crear(); if (!bar) return; }
    var rb = realBtn();
    if (!rb){ bar.style.display='none'; return; }

    var lbl = bar.querySelector('.nfs-lbl');
    var price = bar.querySelector('.nfs-price');
    var old = bar.querySelector('.nfs-old');
    var btn = bar.querySelector('.nfs-btn');

    var sinStock = rb.classList.contains('nostock') || rb.disabled;

    if (sinStock){
      bar.classList.add('nfs-nostock');
      lbl.style.display=''; lbl.innerText='¿Sin stock? Te lo conseguimos';
      price.style.display='none'; old.style.display='none';
      btn.innerText='Solicitar stock';
    } else {
      bar.classList.remove('nfs-nostock');
      lbl.style.display=''; lbl.innerText='Transferencia';
      price.style.display='';
      var tr = t(q('.js-payment-discount-price-product'));
      var lista = t(q('.js-price-display'));
      if (tr){                 // ya cargó el de transferencia
        lbl.innerText='Transferencia';
        price.innerText = tr;
        if (lista && lista !== tr){ old.innerText = lista; old.style.display=''; }
        else { old.style.display='none'; }
      } else {                 // todavía no cargó: muestro el de lista mientras tanto
        lbl.innerText='Precio';
        price.innerText = lista || '';
        old.style.display='none';
      }
      btn.innerText='Agregar';
    }

    /* BUG 2: si el carrito lateral está abierto, ocultar la barra */
    if (carritoAbierto()){ bar.style.display='none'; return; }

    /* mostrar SOLO cuando el botón de acción real está fuera de pantalla.
       BUG 3: si está sin stock, el botón real está oculto -> me fijo en el
       botón verde "Solicitar stock" que sí se ve. */
    var target = rb;
    if (sinStock){
      var verde = btnSolicitarReal();
      if (verde) target = verde;
    }
    var visibleReal = false;
    if (target && target.offsetParent !== null){
      var r = target.getBoundingClientRect();
      visibleReal = (r.top < window.innerHeight && r.bottom > 0);
    }
    bar.style.display = visibleReal ? 'none' : 'flex';
  }

  document.addEventListener('DOMContentLoaded', refrescar);
  window.addEventListener('scroll', refrescar, {passive:true});
  window.addEventListener('resize', refrescar);
  setInterval(refrescar, 1000);
})();


(function(){
  var TARJETAS=[
    {c:'g',   st:'#fff',    shine:false, t:'Env\u00edos en 24hs',      s:'En CABA con moto propia',
      ico:'<path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7z"/><circle cx="7" cy="17" r="1.7"/><circle cx="17.5" cy="17" r="1.7"/>'},
    {c:'gold',st:'#141414', shine:true,  t:'Compra <b>100% Segura</b>', s:'Pago protegido',
      ico:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'},
    {c:'b',   st:'#fff',    shine:false, t:'Hasta 2 cuotas',           s:'Sin inter\u00e9s',
      ico:'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 9.5h20"/><path d="M5.5 14.5h4.5"/>'},
    {c:'gold',st:'#141414', shine:false, t:'Productos originales',     s:'100% garantizados',
      ico:'<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'}
  ];
  function card(c,dup){
    return '<div class="card'+(c.shine?' shine':'')+(dup?' drk-dup':'')+'"><div class="ico '+c.c+'">'+
      '<svg viewBox="0 0 24 24" fill="none" stroke="'+c.st+'" stroke-width="2" stroke-linejoin="round">'+c.ico+'</svg></div>'+
      '<div class="txt"><div class="t">'+c.t+'</div><div class="s">'+c.s+'</div></div></div>';
  }
  function insertar(){
    if(document.getElementById('drk-trust2')) return;
    var ref=document.querySelector('.js-section-products-featured, .section-featured-home');
    if(!ref||!ref.parentNode) return;
    var h='';
    for(var i=0;i<TARJETAS.length;i++) h+=card(TARJETAS[i],false);   // set original (compu + celular)
    for(var j=0;j<TARJETAS.length;j++) h+=card(TARJETAS[j],true);    // copia (solo celular, para loop continuo)
    var cont=document.createElement('div'); cont.id='drk-trust2';
    cont.innerHTML='<div class="drk-track">'+h+'</div>';
    ref.parentNode.insertBefore(cont, ref);
  }
  document.addEventListener('DOMContentLoaded', insertar);
  setInterval(insertar, 1000);
})();


(function(){
  var CORTE = 11;
  var IC = {
    bag:'<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    moto:'<svg viewBox="0 0 24 24"><circle cx="6" cy="17" r="2.4"/><circle cx="18" cy="17" r="2.4"/><path d="M8.4 17h7.2l2.4-5h-4l-2-3H8"/></svg>',
    pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    motoH:'<svg viewBox="0 0 24 24" fill="none" stroke="#36d36a" stroke-width="2" stroke-linejoin="round"><circle cx="6" cy="17" r="2.4"/><circle cx="18" cy="17" r="2.4"/><path d="M8.4 17h7.2l2.4-5h-4l-2-3H8"/></svg>',
    truck:'<svg viewBox="0 0 24 24" fill="none" stroke="#36d36a" stroke-width="2" stroke-linejoin="round"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7z"/><circle cx="7" cy="17" r="1.6"/><circle cx="17.5" cy="17" r="1.6"/></svg>',
    card:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 9.5h20"/></svg>'
  };
  function render(el, html){ if(el.getAttribute('data-sig')!==html){ el.setAttribute('data-sig',html); el.innerHTML=html; } }
  function ahoraAR(){ return new Date(new Date().toLocaleString('en-US',{timeZone:'America/Argentina/Buenos_Aires'})); }
  function despachoTxt(){
    var a=ahoraAR(), d=a.getDay(), h=a.getHours();
    if(d===0||d===6) return 'El lunes';
    if(d===5 && h>=CORTE) return 'El lunes';
    if(h<CORTE) return 'Hoy';
    return 'Ma\u00f1ana';
  }
  function caba(){ var t=despachoTxt(); return { despacho:t, entrega:t, hoy:(t==='Hoy') }; }
  function paso(ico,t,d,hoy){ return '<div class="drk-vs__step'+(hoy?' hoy':'')+'"><div class="drk-vs__ic">'+ico+'</div><div class="drk-vs__t">'+t+'</div><div class="drk-vs__d">'+d+'</div></div>'; }
  function voucherHTML(head,despacho,entrega,hoy,foot){
    return '<div class="drk-vch__h">'+head+'</div><div class="drk-vs"><div class="drk-vs__line"></div>'+
      paso(IC.bag,'Compra','Hoy',false)+paso(IC.moto,'Despacho',despacho,false)+paso(IC.pin,'Entrega',entrega,hoy)+
      '</div><div class="drk-vch__foot">'+foot+'</div>';
  }
  function envioSel(){
    var sel=document.querySelector('input.js-shipping-method:checked')||document.querySelector('input.js-shipping-method');
    if(!sel) return null;
    var li=sel.closest('.js-shipping-list-item')||sel.closest('li'); if(!li) return null;
    var n=li.querySelector('[data-component="option.name"]'), f=li.querySelector('[data-component="option.date"]');
    return { name:(n?n.innerText:'').trim(), date:(f?f.innerText:'').trim() };
  }
  function rango(txt){ var m=(txt||'').match(/\d{2}\/\d{2}/g); if(!m) return (txt||'').replace(/^Llega\s*/i,'')||'A coordinar'; return m.length>=2?(m[0]+' al '+m[m.length-1]):m[0]; }
  function nombreCorto(n){ return (n||'').split(' - ')[0].split('(')[0].trim()||'Correo Argentino'; }

  function tickCarrito(){
    var ref=document.querySelector('.js-cart-total-container'), cont=document.getElementById('drk-vch-cart'), opt=envioSel();
    if(!ref||!opt){ if(cont) cont.remove(); return; }
    if(!cont){ cont=document.createElement('div'); cont.id='drk-vch-cart'; cont.className='drk-vch'; ref.parentNode.insertBefore(cont,ref); }
    if(/C\.?A\.?B\.?A/i.test(opt.name)){   // acepta CABA y C.A.B.A
      var f=caba();
      render(cont, voucherHTML(IC.motoH+' Env\u00edo en moto propia \u00b7 CABA',f.despacho,f.entrega,f.hoy,'Ped\u00ed antes de las <b>11:00</b> (d\u00edas h\u00e1biles) y te llega <b>el mismo d\u00eda</b>'));
    } else {
      render(cont, voucherHTML(IC.truck+' '+nombreCorto(opt.name),despachoTxt(),rango(opt.date),false,'Entrega estimada por el correo seg\u00fan tu c\u00f3digo postal'));
    }
  }

  /* ===== FICHA ===== */
  function transferFicha(){ var all=document.querySelectorAll('.js-payment-discount-price-product-container'),r=null; all.forEach(function(el){ if(!el.closest('.js-item-product')) r=el; }); return r; }
  function precioLista(){
    var el=document.getElementById('price_display')||document.querySelector('.js-price-container .js-price-display');
    if(!el) return null;
    var raw=el.getAttribute('data-product-price');
    if(raw && !isNaN(parseInt(raw,10))) return parseInt(raw,10)/100;
    var t=(el.textContent||'').replace(/[^\d,]/g,'').replace(/\./g,'').replace(',','.');
    var n=parseFloat(t); return isNaN(n)?null:n;
  }
  function fmt(n){ return '$'+n.toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function cuotasHTML(){
    var p=precioLista(); if(!p) return '';
    return IC.card+'<span>Hasta <b>2 cuotas</b> de <b>'+fmt(p/2)+'</b> c/u <span class="si">Sin inter\u00e9s</span></span>';
  }
  function tickFicha(){
    if(!document.querySelector('h1.js-product-name')) return;
    var box=transferFicha()||document.querySelector('.js-price-container');
    if(!box||!box.parentNode) return;

    /* cuotas (discreto) */
    var cuo=document.getElementById('drk-cuo-ficha'), ch=cuotasHTML();
    if(ch){
      if(!cuo){ cuo=document.createElement('div'); cuo.id='drk-cuo-ficha'; cuo.className='drk-cuo'; box.parentNode.insertBefore(cuo, box.nextSibling); }
      render(cuo, ch);
    } else if(cuo){ cuo.parentNode.removeChild(cuo); cuo=null; }

    /* voucher (despues de cuotas, o de la caja) */
    var f=caba();
    var head=IC.motoH+' \u00bfSos de CABA? Te llega '+(f.hoy?'HOY':'r\u00e1pido')+' en moto';
    var foot='Ped\u00ed antes de las <b>11:00</b> (d\u00edas h\u00e1biles) y te llega <b>el mismo d\u00eda</b>';
    var vch=document.getElementById('drk-vch-ficha');
    if(!vch){ vch=document.createElement('div'); vch.id='drk-vch-ficha'; vch.className='drk-vch drk-vch--ficha'; var after=cuo||box; after.parentNode.insertBefore(vch, after.nextSibling); }
    render(vch, voucherHTML(head,f.despacho,f.entrega,f.hoy,foot));
  }

  function tick(){ tickCarrito(); tickFicha(); }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();

/* (cronómetro viejo por producto REMOVIDO — reemplazado por el voucher promo) */



(function(){
  /* ►►►► PEGÁ ACÁ TU URL (la "raw" de GitHub, termina en /resenas.json) ◄◄◄◄ */
  var URL_JSON = "https://raw.githubusercontent.com/drakofitsuplementos-cyber/drakofit/refs/heads/main/resenas.json";

  var RESENAS = null;

  try {
    fetch(URL_JSON, {cache:"no-store"})
      .then(function(r){ return r.json(); })
      .then(function(d){ RESENAS = d; })
      .catch(function(){ /* si falla, simplemente no muestra reseñas */ });
  } catch(e){}

  function slugFrom(u){ var m=(u||'').match(/\/productos\/([^\/?#]+)/); return m?m[1]:null; }
  function get(s){ return (RESENAS && s && RESENAS[s]) ? RESENAS[s] : null; }
  function promTxt(p){ return (''+p).replace('.',','); }
  function starsSVG(val){
    var f='<svg viewBox="0 0 24 24" fill="#d4af37"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.1 21.7l1.8-7.3L1.2 9.5 8.7 8.9z"/></svg>';
    var e='<svg viewBox="0 0 24 24" fill="none" stroke="#6a5a1e" stroke-width="1.6"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.1 21.7l1.8-7.3L1.2 9.5 8.7 8.9z"/></svg>';
    var o=''; for(var i=1;i<=5;i++){ o += (i<=Math.round(val)?f:e); } return o;
  }

  function procesarNombres(){
    var names=document.querySelectorAll('.js-item-name[data-store]');
    for(var i=0;i<names.length;i++){
      var el=names[i]; if(el.dataset.drkDone) continue;
      var card=el.closest('.js-item-product, .js-item-container, .item, li');
      var link=(card?card.querySelector('a[href*="/productos/"]'):null) || el.closest('a[href*="/productos/"]');
      var d=link?get(slugFrom(link.getAttribute('href'))):null;
      if(!d){ if(RESENAS) el.dataset.drkDone='skip'; continue; }
      el.dataset.drkDone='1';
      var mini=document.createElement('div'); mini.className='drk-rev-mini';
      mini.innerHTML='<span class="drk-stars">'+starsSVG(d.prom)+'</span><span class="p">'+promTxt(d.prom)+'</span><span class="c">('+d.cnt+')</span>';
      el.parentNode.insertBefore(mini, el.nextSibling);
    }
  }

  function procesarFicha(){
    var h1=document.querySelector('h1.js-product-name'); if(!h1) return;
    var d=get(slugFrom(location.pathname)); if(!d) return;

    if(!document.getElementById('drk-rev-sum')){
      var a=document.createElement('a'); a.id='drk-rev-sum'; a.className='drk-rev-sum'; a.href='#';
      a.innerHTML='<span class="drk-stars">'+starsSVG(d.prom)+'</span><span class="prom">'+promTxt(d.prom)+'</span><span class="cnt">'+d.cnt+' rese\u00f1as</span>';
      a.addEventListener('click',function(e){e.preventDefault();var s=document.getElementById('drk-rev');if(s)s.scrollIntoView({behavior:'smooth'});});
      h1.parentNode.insertBefore(a,h1.nextSibling);
    }

    if(!document.getElementById('drk-rev')){
      var anchor=document.querySelector('.js-product-description, [data-store="product-description"], .product-description');
      if(!anchor){ var rb=document.querySelector('input.js-addtocart[data-store="product-buy-button"]'); anchor=rb?rb.closest('form.js-product-form,.js-product-container,.product-detail'):null; }
      if(!anchor||!anchor.parentNode) return;

      var bars='';
      for(var lvl=5; lvl>=1; lvl--){
        var c=d.dist[5-lvl]; var pct=d.cnt?Math.round((c/d.cnt)*100):0;
        bars+='<div class="drk-rev__bar"><span class="lvl">'+lvl+'</span><span class="track"><span class="fill" style="width:'+pct+'%"></span></span><span class="pct">'+pct+'%</span></div>';
      }
      var cards='';
      for(var i=0;i<d.reviews.length;i++){
        var r=d.reviews[i];
        cards+='<div class="drk-rev__card"><span class="drk-rev__who">'+r.n+' <span class="drk-rev__ver">Verificada</span></span>'+
               '<div class="drk-rev__meta"><span class="drk-stars sm">'+starsSVG(r.s)+'</span><span class="drk-rev__date">'+r.d+'</span></div>'+
               (r.t?'<p class="drk-rev__txt">'+r.t+'</p>':'')+'</div>';
      }
      var sec=document.createElement('div'); sec.id='drk-rev'; sec.className='drk-rev';
      sec.innerHTML=
        '<div class="drk-rev__summary"><div class="drk-rev__score"><div class="drk-rev__num">'+promTxt(d.prom)+'</div>'+
          '<div class="drk-stars">'+starsSVG(d.prom)+'</div><div class="drk-rev__sub">'+d.cnt+' rese\u00f1as verificadas</div></div>'+
          '<div class="drk-rev__bars">'+bars+'</div></div>'+
        '<button type="button" class="drk-rev__toggle">Ver opiniones</button>'+
        '<div class="drk-rev__list">'+cards+'</div>';
      anchor.parentNode.insertBefore(sec, anchor.nextSibling);
      var tgl=sec.querySelector('.drk-rev__toggle');
      tgl.addEventListener('click',function(){ var o=sec.classList.toggle('drk-open'); tgl.innerText=o?'Ocultar opiniones':'Ver opiniones'; });
    }
  }

  function tick(){ if(!RESENAS) return; procesarNombres(); procesarFicha(); }
  setInterval(tick, 1000);
})();

/* ============================================================
   LISTADO · botón "Solicitar stock" dentro del marco (donde iría "Comprar")
   Se inserta justo debajo de las cuotas/precio, centrado y con ancho
   de botón (no barra). Abre WhatsApp con el producto. Solo si TODAS
   las variantes están sin stock; se quita solo si vuelve el stock.
   ============================================================ */
(function(){
  var WSP = window.DRK_WSP || "5491176387287";
  var WA = '<svg viewBox="0 0 24 24" fill="#fff" style="width:17px;height:17px;flex:0 0 auto;"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.003a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 5.82 2.41 8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42-.14 0-.31-.02-.47-.02-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03 0 1.19.87 2.35.99 2.51.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>';

  function todasSinStock(cont){
    var vs=null; try{ vs=JSON.parse(cont.getAttribute('data-variants')); }catch(e){ return false; }
    if(!vs||!vs.length) return false;
    for(var i=0;i<vs.length;i++){ if(vs[i].available!==false) return false; }
    return true;
  }
  function nombreCard(card){
    var n=card.querySelector('.js-item-name');
    if(n && n.innerText.trim()) return n.innerText.trim();
    var l=card.querySelector('a[href*="/productos/"]');
    return l ? ((l.getAttribute('title')||l.innerText||'Producto').trim()) : 'Producto';
  }
  function tickCards(){
    var conts=document.querySelectorAll('.js-quickshop-container[data-variants]');
    for(var i=0;i<conts.length;i++){
      var cont=conts[i];
      if(cont.closest('#quickshop-modal')) continue;                 // solo tarjetas del listado
      var card=cont.closest('.js-item-product'); if(!card) continue;
      var yaHay=card.querySelector('.drk-stock-listado');
      if(todasSinStock(cont)){
        if(yaHay) continue;
        /* ancla: debajo de las cuotas / precio, dentro del marco */
        var ancla=card.querySelector('.js-max-installments-container')
               || card.querySelector('.item-price-container')
               || card.querySelector('.js-payment-discount-price-product-container');
        var b=document.createElement('div');
        b.className='drk-stock-listado';
        b.setAttribute('role','button'); b.setAttribute('tabindex','0');
        b.innerHTML='Solicitar stock';
        b.style.cssText='display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;width:fit-content;max-width:calc(100% - 8px);margin:12px auto 6px;padding:9px 16px;background:#25D366;color:#fff;font-family:\'Oswald\',\'Arial Narrow\',sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.03em;font-size:13px;line-height:1;border:1.5px solid #d4af37;border-radius:8px;text-decoration:none;box-shadow:0 0 10px rgba(37,211,102,.35);cursor:pointer;overflow:hidden;';
        (function(tarjeta){
          b.addEventListener('click', function(e){
            e.preventDefault(); e.stopPropagation();
            var msg="Hola! Queria solicitar stock del producto:\n\n"+nombreCard(tarjeta);
            window.location.href="https://wa.me/"+WSP+"?text="+encodeURIComponent(msg);
          });
        })(card);
        if(ancla && ancla.parentNode){ ancla.parentNode.insertBefore(b, ancla.nextSibling); }
        else { var desc=card.querySelector('.js-item-description'); if(desc){ desc.appendChild(b); } }
      } else {
        if(yaHay) yaHay.parentNode.removeChild(yaHay);
      }
    }
  }
  document.addEventListener('DOMContentLoaded', tickCards);
  setInterval(tickCards, 1000);
})();

/* ============================================================
   DESPACHO BAR · NORMAL (no fija) — scrollea con la página.
   Va arriba de todo; al bajar se va con el contenido y no tapa.
   El header sigue fijo por su cuenta (no lo tocamos).
   Ya NO empuja el body ni mueve el header (eso cortaba el logo).
   ============================================================ */
(function(){
  try{
    var c='#nf-despacho-bar{padding:12px 16px !important;position:static !important;top:auto !important;left:auto !important;right:auto !important;width:100% !important;z-index:auto !important;margin:0 !important;}'+
      '#nf-despacho-bar .nf-txt{font-size:16px !important;}'+
      '#nf-despacho-bar .nf-ico{font-size:23px !important;}'+
      '#nf-despacho-bar .nf-cap,#nf-despacho-bar .nf-sep{font-size:18px !important;}'+
      '@media(max-width:680px){'+
      '#nf-despacho-bar{padding:9px 12px !important;}'+
      '#nf-despacho-bar .nf-wrap{display:flex !important;flex-wrap:nowrap !important;align-items:center !important;justify-content:center !important;gap:8px !important;max-width:100% !important;}'+
      '#nf-despacho-bar .nf-txt{display:inline-flex !important;align-items:center !important;gap:5px !important;font-size:11px !important;letter-spacing:.02em !important;line-height:1.1 !important;}'+
      '#nf-despacho-bar .nf-ico{font-size:16px !important;}'+
      '#nf-despacho-bar .nf-reloj{flex:0 0 auto !important;gap:3px !important;}'+
      '#nf-despacho-bar .nf-cap{font-size:12px !important;min-width:22px !important;padding:3px 5px !important;}'+
      '#nf-despacho-bar .nf-sep{font-size:12px !important;}'+
      '}';
    var s=document.createElement('style');s.appendChild(document.createTextNode(c));(document.head||document.documentElement).appendChild(s);
  }catch(e){}
  /* Limpieza defensiva: si alguna versión anterior dejó el empuje
     puesto (padding-top en body / top en header), lo sacamos. */
  function limpiar(){
    try{
      document.body.style.removeProperty('padding-top');
      var head=document.querySelector('header.js-head-main, header.head-main, header');
      if(head) head.style.removeProperty('top');
    }catch(e){}
  }
  window.addEventListener('resize', limpiar);
  window.addEventListener('load', limpiar);
  document.addEventListener('DOMContentLoaded', limpiar);
  limpiar();
})();

/* ============================================================
   OPINIONES DE CLIENTES · carrusel al final del home
   DESACTIVADO el 2026-09-30: lo reemplaza el carrusel de resenas
   REALES de Google (bloque "RESEÑAS DE GOOGLE", mas abajo).
   Para volver a mostrarlo, poner DESACTIVADO = false. Ojo: si lo
   prendes, quedan DOS carruseles de resenas seguidos en el home.
   Esto NO afecta las estrellitas por producto, que siguen saliendo
   del mismo resenas.json en otro bloque.
   ============================================================ */
(function(){
  var DESACTIVADO = true;
  if(DESACTIVADO) return;
  var URL="https://raw.githubusercontent.com/drakofitsuplementos-cyber/drakofit/refs/heads/main/resenas.json";
  var CSS=".drk-op{padding:34px 0 30px;background:linear-gradient(180deg,#0d0d0d,#0b0b0b);overflow:hidden;}"+
    ".drk-op__h{text-align:center;margin-bottom:22px;padding:0 16px;}"+
    ".drk-op__h .t{font-family:'Oswald','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.05em;font-weight:700;font-size:26px;color:#fff;margin:0;}"+
    ".drk-op__badge{display:inline-flex;align-items:center;gap:10px;margin-top:12px;background:#141414;border:1px solid rgba(212,175,55,.4);border-radius:40px;padding:8px 18px;}"+
    ".drk-op__badge .num{font-family:'Oswald','Arial Narrow',sans-serif;font-weight:700;font-size:24px;color:#d4af37;line-height:1;}"+
    ".drk-op__badge .st{color:#d4af37;font-size:16px;letter-spacing:1px;}"+
    ".drk-op__badge .cnt{color:#b9b9b9;font-size:12px;border-left:1px solid rgba(255,255,255,.15);padding-left:10px;}"+
    ".drk-op__mask{overflow:hidden;position:relative;}"+
    ".drk-op__track{display:flex;gap:16px;width:max-content;padding:6px 16px;animation:drkOpM 45s linear infinite;}"+
    ".drk-op__mask:hover .drk-op__track{animation-play-state:paused;}"+
    "@keyframes drkOpM{from{transform:translateX(0)}to{transform:translateX(-50%)}}"+
    ".op-card{flex:0 0 auto;width:290px;background:linear-gradient(180deg,#181818,#111);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:18px;box-shadow:0 6px 18px rgba(0,0,0,.35);box-sizing:border-box;}"+
    ".op-card__top{display:flex;align-items:center;gap:11px;margin-bottom:10px;}"+
    ".op-card__av{width:42px;height:42px;border-radius:50%;flex:0 0 auto;display:flex;align-items:center;justify-content:center;font-family:'Oswald','Arial Narrow',sans-serif;font-weight:700;font-size:17px;color:#141414;background:linear-gradient(135deg,#f6dd86,#c9a227);}"+
    ".op-card__who{min-width:0;}"+
    ".op-card__nm{font-weight:600;color:#fff;font-size:14.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}"+
    ".op-card__ver{display:inline-flex;align-items:center;gap:3px;color:#36d36a;font-size:10px;font-weight:700;text-transform:uppercase;}"+
    ".op-card__ver svg{width:11px;height:11px;}"+
    ".op-card__date{color:#8a8a8a;font-size:11px;margin-top:1px;}"+
    ".op-card__stars{color:#f5b840;font-size:14px;letter-spacing:1px;margin-bottom:7px;}"+
    ".op-card__txt{color:#d8d8d8;font-size:13px;line-height:1.5;margin:0;}"+
    ".op-card__q{color:rgba(212,175,55,.3);font-size:30px;font-family:Georgia,serif;line-height:0;margin-left:-2px;}"+
    ".drk-op__foot{text-align:center;color:#7a7a7a;font-size:11px;margin-top:20px;display:flex;align-items:center;justify-content:center;gap:6px;}"+
    ".drk-op__foot svg{width:13px;height:13px;}";
  try{var s=document.createElement('style');s.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(s);}catch(e){}

  function esHome(){ return location.pathname==='/' || location.pathname===''; }
  function stars(n){var o="";for(var i=0;i<5;i++)o+=(i<n?'\u2605':'\u2606');return o;}
  var CK='<svg viewBox="0 0 24 24" fill="none" stroke="#36d36a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
  var puesto=false;

  function colocar(revs, prom, total){
    if(puesto || !esHome()) return;
    var cont=document.querySelector('.js-home-sections-container') || document.querySelector('footer');
    if(!cont) return;
    var sec=document.createElement('div'); sec.className='drk-op'; sec.id='drk-opiniones';
    var cards=revs.map(function(r){
      return '<div class="op-card"><div class="op-card__top"><div class="op-card__av">'+(r.n||'?').charAt(0)+'</div>'+
        '<div class="op-card__who"><div class="op-card__nm">'+(r.n||'')+' <span class="op-card__ver">'+CK+'Verificada</span></div>'+
        '<div class="op-card__date">'+(r.d||'')+'</div></div></div>'+
        '<div class="op-card__stars">'+stars(r.s||5)+'</div>'+
        '<p class="op-card__txt"><span class="op-card__q">\u201C</span>'+(r.t||'')+'</p></div>';
    }).join('');
    sec.innerHTML='<div class="drk-op__h"><h2 class="t">Opiniones de nuestros clientes</h2>'+
      '<div class="drk-op__badge"><span class="num">'+prom+'</span><span class="st">\u2605\u2605\u2605\u2605\u2605</span><span class="cnt">'+total+' opiniones</span></div></div>'+
      '<div class="drk-op__mask"><div class="drk-op__track">'+cards+cards+'</div></div>'+
      '<div class="drk-op__foot">'+CK+' Todas las opiniones son de compras verificadas</div>';
    if(cont.tagName==='FOOTER'){ cont.parentNode.insertBefore(sec, cont); } else { cont.appendChild(sec); }
    puesto=true;
  }

  function init(){
    if(!esHome()) return;
    fetch(URL).then(function(r){return r.json();}).then(function(d){
      var revs=[], total=0, suma=0;
      for(var slug in d){ if(!d.hasOwnProperty(slug)) continue;
        var info=d[slug]; total+=(info.cnt||0); suma+=(info.prom||0)*(info.cnt||0);
        (info.reviews||[]).forEach(function(r){ if(r.t) revs.push(r); });
      }
      /* mezclar un poco para variedad */
      revs.sort(function(){return Math.random()-0.5;});
      revs=revs.slice(0,20);
      var prom=total? (suma/total).toFixed(1).replace('.',',') : '5,0';
      var iv=setInterval(function(){ colocar(revs, prom, total); if(puesto) clearInterval(iv); }, 700);
    }).catch(function(){});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ============================================================
   PROTEÍNAS OFF · VOUCHER DEL HOME (tipografia monumental)
   "PROTEÍNAS" grande + "OFF" en contorno dorado que se va llenando
   a medida que avanza la promo. Debajo, el cronometro compacto y una
   barra del 20/10 al 5/11. Sin porcentaje a la vista.
   Anclado a .js-section-products-best-seller. Desaparece solo.
   Editar: FIN, INICIO, ANCLA.
   ============================================================ */
(function(){
  var INICIO = new Date('2026-10-20T00:00:00-03:00').getTime();
  var FIN    = new Date('2026-11-05T23:59:59-03:00').getTime();
  var URG_H  = 6;   // horas finales -> modo rojo
  var ANCLA  = '.js-section-products-best-seller, [data-store="home-products-best-seller"]';

  var CSS=".drk-promo{position:relative;overflow:hidden;border-radius:16px;margin:0 0 16px;padding:40px 28px 26px;"+
      "background:radial-gradient(130% 80% at 50% 120%, rgba(128,0,32,.55), transparent 62%),linear-gradient(180deg,#171013,#0b0b0b);"+
      "border:1px solid rgba(212,175,55,.28);font-family:'Oswald','Arial Narrow',sans-serif;}"+
    ".drk-promo.urgente{border-color:rgba(255,59,92,.55);"+
      "background:radial-gradient(130% 80% at 50% 120%, rgba(150,0,25,.6), transparent 62%),linear-gradient(180deg,#1a0e11,#0b0b0b);}"+
    ".drk-promo__kicker{display:flex;align-items:center;gap:10px;justify-content:center;font-size:11px;letter-spacing:.22em;"+
      "color:#c9a86a;text-transform:uppercase;margin-bottom:16px;}"+
    ".drk-promo.urgente .drk-promo__kicker{color:#ff9fb0;}"+
    ".drk-promo__dot{width:7px;height:7px;border-radius:50%;background:#f6dd86;animation:drkPrLat 1.3s infinite;flex:0 0 auto;}"+
    ".drk-promo.urgente .drk-promo__dot{background:#ff3b5c;animation-duration:.6s;}"+
    "@keyframes drkPrLat{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.25;transform:scale(.7)}}"+
    ".drk-promo__tit{text-align:center;line-height:.82;text-transform:uppercase;font-weight:700;font-size:clamp(44px,11vw,118px);letter-spacing:-.01em;margin:0;}"+
    ".drk-promo__tit .l1{display:block;background:linear-gradient(180deg,#fff 36%,#b9b9b9);-webkit-background-clip:text;background-clip:text;color:transparent;}"+
    ".drk-promo__tit .l2{display:block;position:relative;color:transparent;-webkit-text-stroke:2.5px #d4af37;letter-spacing:.06em;}"+
    ".drk-promo.urgente .drk-promo__tit .l2{-webkit-text-stroke-color:#ff3b5c;}"+
    ".drk-promo__tit .l2::after{content:'OFF';position:absolute;left:0;right:0;top:0;bottom:0;"+
      "background:linear-gradient(180deg,#f6dd86,#b8901f);-webkit-background-clip:text;background-clip:text;color:transparent;"+
      "clip-path:inset(var(--corte,58%) 0 0 0);}"+
    ".drk-promo.urgente .drk-promo__tit .l2::after{background:linear-gradient(180deg,#ff8fa1,#ff3b5c);-webkit-background-clip:text;background-clip:text;}"+
    ".drk-promo__rule{height:1px;background:linear-gradient(90deg,transparent,#d4af37,transparent);margin:24px 0 18px;}"+
    ".drk-promo__row{display:flex;align-items:center;justify-content:center;gap:20px;flex-wrap:wrap;}"+
    ".drk-promo__lbl{font-size:11px;letter-spacing:.14em;color:#9a9a9a;text-transform:uppercase;}"+
    ".drk-promo__clk{display:flex;align-items:baseline;gap:4px;font-variant-numeric:tabular-nums;}"+
    ".drk-promo__n{font-size:38px;font-weight:700;color:#f6dd86;line-height:1;}"+
    ".drk-promo.urgente .drk-promo__n{color:#ff8fa1;}"+
    ".drk-promo__u{font-size:12px;color:#8d7a4f;margin-right:9px;letter-spacing:.06em;}"+
    ".drk-promo__bar{margin-top:22px;height:3px;border-radius:2px;background:rgba(255,255,255,.07);overflow:hidden;}"+
    ".drk-promo__fill{height:100%;background:linear-gradient(90deg,#800020,#d4af37);width:0;transition:width .6s ease;}"+
    ".drk-promo.urgente .drk-promo__fill{background:linear-gradient(90deg,#800020,#ff3b5c);}"+
    ".drk-promo__foot{display:flex;justify-content:space-between;font-size:10px;letter-spacing:.1em;color:#6b6b6b;margin-top:7px;text-transform:uppercase;}"+
    "@media(max-width:560px){.drk-promo{padding:30px 18px 20px;}.drk-promo__n{font-size:30px;}.drk-promo__kicker{font-size:9.5px;letter-spacing:.16em;}}"+
    /* titulo nativo de la seccion, unido al voucher */
    ".drk-promo-activa .drk-promo{border-radius:16px 16px 0 0 !important;border-bottom:none !important;margin-bottom:0 !important;}"+
    ".drk-promo-activa .js-products-best-seller-title{position:relative;font-family:'Oswald','Arial Narrow',sans-serif !important;color:#fff !important;"+
      "font-size:22px !important;text-transform:uppercase !important;font-weight:600 !important;letter-spacing:.06em !important;text-align:center !important;"+
      "background:linear-gradient(180deg,#120d0f,#0b0b0b) !important;border:1px solid rgba(212,175,55,.28) !important;border-top:none !important;"+
      "border-radius:0 0 16px 16px !important;padding:13px 18px !important;margin:0 0 14px !important;}"+
    ".drk-promo-activa .js-products-best-seller-title::before,.drk-promo-activa .js-products-best-seller-title::after{content:'';display:inline-block;"+
      "width:26px;height:1px;background:linear-gradient(90deg,transparent,#d4af37);vertical-align:middle;margin:0 12px 5px;}"+
    ".drk-promo-activa .js-products-best-seller-title::after{background:linear-gradient(90deg,#d4af37,transparent);}";
  try{var st=document.createElement('style');st.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(st);}catch(e){}

  function z(n){return(n<10?'0':'')+n;}

  function build(){
    if(document.getElementById('drk-promo')) return true;
    var sec=document.querySelector(ANCLA); if(!sec) return false;
    var d=document.createElement('div'); d.id='drk-promo'; d.className='drk-promo';
    d.innerHTML='<div class="drk-promo__kicker"><span class="drk-promo__dot"></span> <span class="drk-promo__tagtxt">Oferta por tiempo limitado</span></div>'+
      '<div class="drk-promo__tit"><span class="l1">Proteínas</span><span class="l2">OFF</span></div>'+
      '<div class="drk-promo__rule"></div>'+
      '<div class="drk-promo__row"><span class="drk-promo__lbl">Termina en</span>'+
        '<span class="drk-promo__clk">'+
          '<b class="drk-promo__n" data-u="d">00</b><span class="drk-promo__u">d</span>'+
          '<b class="drk-promo__n" data-u="h">00</b><span class="drk-promo__u">h</span>'+
          '<b class="drk-promo__n" data-u="m">00</b><span class="drk-promo__u">m</span>'+
          '<b class="drk-promo__n" data-u="sc">00</b><span class="drk-promo__u">s</span>'+
        '</span>'+
      '</div>'+
      '<div class="drk-promo__bar"><div class="drk-promo__fill"></div></div>'+
      '<div class="drk-promo__foot"><span>20 oct</span><span class="drk-promo__restan"></span><span>5 nov</span></div>';
    sec.insertBefore(d, sec.firstChild);
    sec.classList.add('drk-promo-activa');
    return true;
  }

  function tick(){
    var ahora=Date.now(), r=FIN-ahora, d=document.getElementById('drk-promo');
    if(r<=0){
      if(d&&d.parentNode) d.parentNode.removeChild(d);
      var sx=document.querySelector(ANCLA); if(sx) sx.classList.remove('drk-promo-activa');
      return;
    }
    if(!d){ if(!build()) return; d=document.getElementById('drk-promo'); }
    var s=Math.floor(r/1000);
    d.querySelector('[data-u="d"]').textContent=z(Math.floor(s/86400));
    d.querySelector('[data-u="h"]').textContent=z(Math.floor(s%86400/3600));
    d.querySelector('[data-u="m"]').textContent=z(Math.floor(s%3600/60));
    d.querySelector('[data-u="sc"]').textContent=z(s%60);

    var pct=Math.min(100,Math.max(0,(ahora-INICIO)/(FIN-INICIO)*100));
    d.querySelector('.drk-promo__fill').style.width=pct+'%';
    d.querySelector('.drk-promo__restan').textContent=Math.floor(s/86400)+' días restantes';
    // el OFF se va llenando de oro con el avance
    var l2=d.querySelector('.drk-promo__tit .l2');
    if(l2) l2.style.setProperty('--corte',(100-pct).toFixed(1)+'%');

    var urg = r <= URG_H*3600*1000;
    d.classList.toggle('urgente', urg);
    d.querySelector('.drk-promo__tagtxt').textContent = urg ? '¡Últimas horas!' : 'Oferta por tiempo limitado';
  }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();

/* ============================================================
   SELLO DE OFERTA (bandera bordó) · SOLO en los 10 productos de
   la promo · en la tarjeta del LISTADO (sobre la imagen, arriba izq).
   Contador sincronizado al mismo FIN del voucher (domingo 23).
   Desaparece solo al terminar. NO toca otros productos.
   ============================================================ */
(function(){
  var FIN = new Date('2026-11-05T23:59:59-03:00').getTime();
  var OFF = 'OFF';
  var PROMO = {
    "gold-100-whey-protein-5lbs-1fcf6":1,
    "star-nutrition-just-plant-2lb-f5qjc":1,
    "gold-vegetal-protein-isolate-2lbs-c4jxy":1,
    "ena-starter-protein-400grs-1aizt":1,
    "gold-100-whey-protein-2lbs-1or33":1,
    "body-advance-whey-protein-2lb-doypack-1wi5n":1,
    "one-fit-classic-whey-protein-907g-10qme":1,
    "body-advance-whey-protein-2lb":1,
    "ena-100-whey-2lbs-1dm3m":1,
    "ena-diet-protein-13nk7":1,
    "star-nutrition-just-whey-2lb-1ke13":1,
    "ena-whey-protein-truemade-2lb":1,
    "star-nutrition-whey-protein-platinum-1kg-pote":1,
    "star-nutrition-platinum-whey-protein-1kg-doypack":1
  };
  var CSS=".drk-of{display:inline-flex;align-items:center;gap:7px;position:relative;background:linear-gradient(180deg,#a3122f,#7a0020);color:#fff;font-family:'Oswald','Arial Narrow',sans-serif;font-weight:700;padding:7px 14px 7px 12px;box-shadow:0 4px 12px rgba(0,0,0,.45);border-top:1px solid rgba(246,221,134,.6);border-bottom:1px solid rgba(0,0,0,.3);z-index:6;}"+
    ".drk-of::after{content:'';position:absolute;right:-11px;top:0;bottom:0;width:11px;background:linear-gradient(180deg,#a3122f,#7a0020);clip-path:polygon(0 0,100% 50%,0 100%);}"+
    ".drk-of__off{color:#f6dd86;font-size:14px;letter-spacing:.03em;text-shadow:0 1px 0 rgba(0,0,0,.3);}"+
    ".drk-of__di{width:1px;height:15px;background:rgba(246,221,134,.4);}"+
    ".drk-of__t{display:inline-flex;align-items:center;gap:5px;font-size:13px;}"+
    ".drk-of__t svg{width:13px;height:13px;stroke:#f6dd86;fill:none;}"+
    ".drk-of__n{color:#fff;font-variant-numeric:tabular-nums;}"+
    ".drk-of-wrap{position:absolute;left:0;top:12px;z-index:6;}"+
    ".js-item-image-padding,.item-image{position:relative;}";
  try{var s=document.createElement('style');s.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(s);}catch(e){}

  var RELOJ='<svg viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>';
  function z(n){return(n<10?'0':'')+n;}
  function slugFrom(u){ var m=(u||'').match(/\/productos\/([^\/?#]+)/); return m?m[1]:null; }
  function txtTiempo(){
    var r=FIN-Date.now(); if(r<=0) return null;
    var s=Math.floor(r/1000), d=Math.floor(s/86400), h=Math.floor(s%86400/3600), m=Math.floor(s%3600/60), sc=s%60;
    return (d>0?d+'d ':'')+z(h)+':'+z(m)+':'+z(sc);
  }
  function tick(){
    var t=txtTiempo();
    var cards=document.querySelectorAll('.js-item-product');
    for(var i=0;i<cards.length;i++){
      var card=cards[i];
      var link=card.querySelector('a[href*="/productos/"]');
      var slug=link?slugFrom(link.getAttribute('href')):null;
      var wrap=card.querySelector('.drk-of-wrap');
      if(!slug || !PROMO[slug] || !t){ if(wrap) wrap.parentNode.removeChild(wrap); continue; }
      var img=card.querySelector('.js-item-image-padding')||card.querySelector('.item-image');
      if(!img) continue;
      if(!wrap){
        wrap=document.createElement('div'); wrap.className='drk-of-wrap';
        wrap.innerHTML='<span class="drk-of"><span class="drk-of__off">'+OFF+'</span><span class="drk-of__di"></span><span class="drk-of__t">'+RELOJ+'<span class="drk-of__n"></span></span></span>';
        img.appendChild(wrap);
      }
      var n=wrap.querySelector('.drk-of__n'); if(n) n.textContent=t;
    }
  }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();

/* ============================================================
   PROTEÍNAS OFF · FICHA · regla de tiempo
   Solo en los productos de PROMO, debajo del precio. Una regla con
   una marca por dia (las de cada semana mas altas), el tramo
   recorrido en degradado bordo->oro y un pulso dorado en el hoy.
   Arriba la etiqueta y el tiempo restante. Sin porcentaje a la vista.
   Editar: FIN, INICIO.
   ============================================================ */
(function(){
  var INICIO = new Date('2026-10-20T00:00:00-03:00').getTime();
  var FIN    = new Date('2026-11-05T23:59:59-03:00').getTime();
  var PROMO = {
    "gold-100-whey-protein-5lbs-1fcf6":1,
    "star-nutrition-just-plant-2lb-f5qjc":1,
    "gold-vegetal-protein-isolate-2lbs-c4jxy":1,
    "ena-starter-protein-400grs-1aizt":1,
    "gold-100-whey-protein-2lbs-1or33":1,
    "body-advance-whey-protein-2lb-doypack-1wi5n":1,
    "one-fit-classic-whey-protein-907g-10qme":1,
    "body-advance-whey-protein-2lb":1,
    "ena-100-whey-2lbs-1dm3m":1,
    "ena-diet-protein-13nk7":1,
    "star-nutrition-just-whey-2lb-1ke13":1,
    "ena-whey-protein-truemade-2lb":1,
    "star-nutrition-whey-protein-platinum-1kg-pote":1,
    "star-nutrition-platinum-whey-protein-1kg-doypack":1
  };

  var CSS=".drk-fp{margin:15px 0 2px;padding:15px 15px 13px;border-radius:12px;"+
      "background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));"+
      "border:1px solid rgba(212,175,55,.22);font-family:'Oswald','Arial Narrow',sans-serif;}"+
    ".drk-fp__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:14px;}"+
    ".drk-fp__lab{display:flex;align-items:center;gap:7px;font-size:9.5px;letter-spacing:.18em;color:#c9a86a;text-transform:uppercase;white-space:nowrap;}"+
    ".drk-fp__lab b{color:#fff;font-weight:600;letter-spacing:.07em;}"+
    ".drk-fp__dot{width:6px;height:6px;border-radius:50%;background:#f6dd86;flex:0 0 auto;animation:drkFpLat 1.4s infinite;}"+
    "@keyframes drkFpLat{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.22;transform:scale(.68)}}"+
    ".drk-fp__big{font-size:25px;font-weight:500;color:#f6dd86;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;}"+
    ".drk-fp__big small{font-size:11px;color:#8d7a4f;font-weight:400;margin-left:1px;}"+
    ".drk-fp__regla{position:relative;height:26px;}"+
    ".drk-fp__ticks{position:absolute;left:0;right:0;top:11px;height:1px;background:rgba(212,175,55,.18);}"+
    ".drk-fp__tick{position:absolute;top:7px;width:1px;height:5px;background:rgba(212,175,55,.3);}"+
    ".drk-fp__tick.alto{top:4px;height:11px;background:rgba(212,175,55,.5);}"+
    ".drk-fp__pas{position:absolute;left:0;top:11px;height:1px;width:0;background:linear-gradient(90deg,#800020,#d4af37);transition:width .6s ease;}"+
    ".drk-fp__mar{position:absolute;top:4px;width:2px;height:15px;background:#f6dd86;box-shadow:0 0 8px rgba(246,221,134,.8);transition:left .6s ease;}"+
    ".drk-fp__ejes{display:flex;justify-content:space-between;font-size:8.5px;letter-spacing:.12em;color:#6b6b6b;text-transform:uppercase;margin-top:2px;}"+
    "@media(max-width:420px){.drk-fp{padding:13px 12px 11px;}.drk-fp__big{font-size:21px;}.drk-fp__lab{font-size:8.5px;letter-spacing:.12em;}}";
  try{var st=document.createElement('style');st.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(st);}catch(e){}

  function z(n){return(n<10?'0':'')+n;}
  function slugFrom(u){ var m=(u||'').match(/\/productos\/([^\/?#]+)/); return m?m[1]:null; }
  function fechaCorta(ms){
    var MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    var f=new Date(new Date(ms).toLocaleString('en-US',{timeZone:'America/Argentina/Buenos_Aires'}));
    return f.getDate()+' '+MES[f.getMonth()];
  }

  function build(){
    var d=document.createElement('div'); d.id='drk-fp'; d.className='drk-fp';
    d.innerHTML='<div class="drk-fp__top">'+
        '<span class="drk-fp__lab"><span class="drk-fp__dot"></span> <b>Proteínas OFF</b></span>'+
        '<span class="drk-fp__big"><span data-u="d">00</span><small>d</small> <span data-u="hms">00:00:00</span></span>'+
      '</div>'+
      '<div class="drk-fp__regla">'+
        '<div class="drk-fp__ticks"></div>'+
        '<div class="drk-fp__pas"></div>'+
        '<div class="drk-fp__mar"></div>'+
      '</div>'+
      '<div class="drk-fp__ejes"><span>'+fechaCorta(INICIO)+'</span><span>'+fechaCorta(FIN)+'</span></div>';
    // una marca por dia; mas alta cada 7
    var regla=d.querySelector('.drk-fp__regla');
    var dias=Math.max(1, Math.round((FIN-INICIO)/86400000));
    for(var i=0;i<=dias;i++){
      var t=document.createElement('div');
      t.className='drk-fp__tick'+(i%7===0?' alto':'');
      t.style.left=(i/dias*100)+'%';
      regla.appendChild(t);
    }
    return d;
  }

  function tick(){
    if(!document.querySelector('h1.js-product-name')) return;      // solo en ficha
    var slug=slugFrom(location.pathname);
    var d=document.getElementById('drk-fp');
    var ahora=Date.now(), r=FIN-ahora;
    if(!slug || !PROMO[slug] || r<=0){ if(d&&d.parentNode) d.parentNode.removeChild(d); return; }
    if(!d){
      var box=document.querySelector('.js-price-container') ||
              document.querySelector('.js-product-price-container') ||
              document.querySelector('h1.js-product-name');
      if(!box||!box.parentNode) return;
      d=build();
      box.parentNode.insertBefore(d, box.nextSibling);
    }
    var s=Math.floor(r/1000);
    d.querySelector('[data-u="d"]').textContent=z(Math.floor(s/86400));
    d.querySelector('[data-u="hms"]').textContent=z(Math.floor(s%86400/3600))+':'+z(Math.floor(s%3600/60))+':'+z(s%60);
    var pct=Math.min(100,Math.max(0,(ahora-INICIO)/(FIN-INICIO)*100));
    d.querySelector('.drk-fp__pas').style.width=pct+'%';
    d.querySelector('.drk-fp__mar').style.left='calc('+pct+'% - 1px)';
  }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();

/* ============================================================
   ENVÍO GRATIS CABA · cartel en la ficha, igual al nativo
   Se agrega debajo del "Envío gratis superando los $140.000".
   Texto informativo fijo (regla real: CABA gratis desde $80.000
   sobre precio de lista). Solo en la ficha.
   ============================================================ */
(function(){
  var CSS=".drk-envio-caba{margin-top:6px;}"+
    ".drk-envio-caba .ec-line{display:inline-flex;align-items:center;gap:6px;}"+
    ".drk-envio-caba .ec-moto{font-size:15px;line-height:1;}"+
    ".drk-envio-caba .ec-ac{color:#36d36a;font-weight:600;}";
  try{var st=document.createElement('style');st.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(st);}catch(e){}

  function tick(){
    if(!document.querySelector('h1.js-product-name')) return;   // solo ficha
    var nat=document.querySelector('.js-free-shipping-minimum-message');
    if(!nat) return;
    if(document.getElementById('drk-envio-caba')) return;       // ya está
    var d=document.createElement('div'); d.id='drk-envio-caba'; d.className='drk-envio-caba';
    /* copia las clases del nativo para heredar el mismo estilo/tamaño */
    d.innerHTML='<span class="ec-line"><span class="ec-moto">\ud83d\udef5</span> <span class="text-accent ec-ac">Env\u00edo gratis en CABA</span> <span class="js-shipping-minimum-label">superando los <span>$80.000,00</span></span></span>';
    nat.appendChild(d);
  }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();

/* ============================================================
   VOUCHER URGENCIA SUTIL · debajo del carrusel "Ofertas de la
   semana" (section.js-section-products-featured). Una sola línea
   fina con contador. Sincronizado al FIN de la promo (domingo 30).
   Desaparece solo al llegar a 0. Ancla estable (no por posición).
   ============================================================ */
(function(){
  var FIN = new Date('2026-11-05T23:59:59-03:00').getTime();
  var ANCLA = 'section.js-section-products-featured, .section-featured-home, [data-store="home-products-featured"]';

  var CSS=".drk-vu{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;"+
    "max-width:560px;margin:6px auto 22px;padding:12px 20px;border-radius:12px;"+
    "background:linear-gradient(135deg,rgba(128,0,32,.32),rgba(20,20,20,.6));"+
    "border:1px solid rgba(212,175,55,.4);font-family:'Oswald','Arial Narrow',sans-serif;}"+
    ".drk-vu__l{display:flex;align-items:center;gap:9px;}"+
    ".drk-vu__dot{width:7px;height:7px;border-radius:50%;background:#f6dd86;"+
    "box-shadow:0 0 8px rgba(246,221,134,.8);animation:drkVuPulse 1.3s infinite;}"+
    "@keyframes drkVuPulse{0%,100%{opacity:1}50%{opacity:.3}}"+
    ".drk-vu__txt{text-transform:uppercase;letter-spacing:.04em;font-size:13px;color:#e8dcae;font-weight:600;}"+
    ".drk-vu__txt b{color:#f6dd86;}"+
    ".drk-vu__tmr{display:inline-flex;gap:5px;align-items:flex-start;}"+
    ".drk-vu__u{display:flex;flex-direction:column;align-items:center;}"+
    ".drk-vu__n{font-weight:700;font-size:17px;color:#141414;background:linear-gradient(180deg,#f6dd86,#d4af37);"+
    "border-radius:6px;padding:4px 7px;min-width:30px;text-align:center;line-height:1;font-variant-numeric:tabular-nums;}"+
    ".drk-vu__s{color:#d4af37;font-weight:700;font-size:15px;margin-top:3px;}"+
    ".drk-vu__cap{font-size:8px;color:#c9a86a;text-transform:uppercase;letter-spacing:.06em;margin-top:2px;}"+
    "@media(max-width:680px){.drk-vu{gap:10px;padding:10px 14px;}.drk-vu__txt{font-size:11px;}.drk-vu__n{font-size:15px;min-width:26px;padding:3px 5px;}}";
  try{var st=document.createElement('style');st.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(st);}catch(e){}

  function z(n){return(n<10?'0':'')+n;}
  function esHome(){ return location.pathname==='/' || location.pathname===''; }
  function build(){
    if(document.getElementById('drk-vu-semana')) return true;
    var sec=document.querySelector(ANCLA); if(!sec) return false;
    var d=document.createElement('div'); d.id='drk-vu-semana'; d.className='drk-vu';
    d.innerHTML='<div class="drk-vu__l"><span class="drk-vu__dot"></span>'+
      '<span class="drk-vu__txt">Prote\u00ednas OFF termina en</span></div>'+
      '<div class="drk-vu__tmr">'+
        '<span class="drk-vu__u"><span class="drk-vu__n" data-vu="d">00</span><span class="drk-vu__cap">d\u00edas</span></span><span class="drk-vu__s">:</span>'+
        '<span class="drk-vu__u"><span class="drk-vu__n" data-vu="h">00</span><span class="drk-vu__cap">hs</span></span><span class="drk-vu__s">:</span>'+
        '<span class="drk-vu__u"><span class="drk-vu__n" data-vu="m">00</span><span class="drk-vu__cap">min</span></span><span class="drk-vu__s">:</span>'+
        '<span class="drk-vu__u"><span class="drk-vu__n" data-vu="s">00</span><span class="drk-vu__cap">seg</span></span>'+
      '</div>';
    sec.parentNode.insertBefore(d, sec);   // ARRIBA de la seccion entera (antes del carrusel, fuera del Swiper)
    return true;
  }
  function tick(){
    if(!esHome()) return;
    var r=FIN-Date.now(), d=document.getElementById('drk-vu-semana');
    if(r<=0){ if(d&&d.parentNode) d.parentNode.removeChild(d); return; }   // termino -> desaparece
    if(!d){ if(!build()) return; d=document.getElementById('drk-vu-semana'); }
    var s=Math.floor(r/1000);
    d.querySelector('[data-vu="d"]').textContent=z(Math.floor(s/86400));
    d.querySelector('[data-vu="h"]').textContent=z(Math.floor(s%86400/3600));
    d.querySelector('[data-vu="m"]').textContent=z(Math.floor(s%3600/60));
    d.querySelector('[data-vu="s"]').textContent=z(s%60);
  }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();

/* ============================================================
   ENVÍO GRATIS CABA · cinta DENTRO de la imagen del producto
   (abajo, full width, estilo A). Solo en productos con precio
   de tarjeta >= $80.000 (regla real: envío gratis CABA desde
   $80.000 sobre precio de lista). Lee data-product-price (centavos).
   No estira la ficha. Aparece/desaparece solo según el precio.
   ============================================================ */
(function(){
  var MIN = 80000;   // mínimo precio tarjeta para envío gratis CABA

  var CSS=".drk-envcaba{position:absolute;left:0;right:0;bottom:0;z-index:5;"+
    "background:linear-gradient(0deg,rgba(20,20,20,.94),rgba(20,20,20,.72));"+
    "display:flex;align-items:center;justify-content:center;gap:6px;padding:6px;"+
    "border-top:1px solid rgba(212,175,55,.4);}"+
    ".drk-envcaba .moto{font-size:13px;line-height:1;}"+
    ".drk-envcaba .t{color:#f6dd86;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.02em;font-family:'Oswald','Arial Narrow',sans-serif;}"+
    "@media(max-width:680px){.drk-envcaba{padding:5px;}.drk-envcaba .t{font-size:10px;}}";
  try{var st=document.createElement('style');st.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(st);}catch(e){}

  function precioTarjeta(card){
    var el=card.querySelector('.js-price-display, [data-product-price]');
    if(!el) return null;
    var raw=el.getAttribute('data-product-price');
    if(raw && !isNaN(parseInt(raw,10))) return parseInt(raw,10)/100;
    var t=(el.textContent||'').replace(/[^\d,]/g,'').replace(/\./g,'').replace(',','.');
    var n=parseFloat(t); return isNaN(n)?null:n;
  }

  function tick(){
    var cards=document.querySelectorAll('.js-item-product');
    for(var i=0;i<cards.length;i++){
      var card=cards[i];
      var ya=card.querySelector('.drk-envcaba');
      var precio=precioTarjeta(card);
      if(precio!==null && precio>=MIN){
        if(ya) continue;   // ya lo tiene
        /* dentro de la imagen (misma zona que el sello de oferta) */
        var img=card.querySelector('.js-item-image-padding')||card.querySelector('.item-image');
        if(!img) continue;
        if(getComputedStyle(img).position==='static'){ img.style.position='relative'; }
        var d=document.createElement('div'); d.className='drk-envcaba';
        d.innerHTML='<span class="moto">\ud83d\udef5</span><span class="t">Env\u00edo gratis CABA</span>';
        img.appendChild(d);
      } else {
        if(ya) ya.parentNode.removeChild(ya);   // si bajó de precio y ya no califica, se saca solo
      }
    }
  }
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1000);
})();

/* ============================================================
   RESEÑAS DE GOOGLE · carrusel al final del home
   Lee resenas-google.json (GitHub) con las reseñas REALES del
   perfil de Google Maps de Drakofit. Mismo formato que el widget
   del competidor: cabecera con promedio + boton, y carrusel de
   3 tarjetas que se desplaza solo, con sello "Publicado en Google".
   Cuando Google apruebe la Business Profile API, un GitHub Action
   reescribe ese JSON y aca no hay que tocar nada.
   ============================================================ */
(function(){
  var URL_JSON = "https://raw.githubusercontent.com/drakofitsuplementos-cyber/drakofit/refs/heads/main/resenas-google.json";

  /* ---- Ajustes rapidos ---- */
  var ROTAR_MS = 2000;   // cada cuanto avanza solo (2000 = 2 segundos)
  var VISIBLES = 3;      // tarjetas a la vista en compu

  /* Poner en false si queres mantener TAMBIEN el carrusel viejo de
     "Opiniones de nuestros clientes". Por defecto se oculta para no
     tener dos carruseles de resenas seguidos en el home. */
  var OCULTAR_CARRUSEL_VIEJO = false;   // el carrusel viejo ya esta desactivado en su propio bloque

  var CSS =
    "#drk-gr{max-width:1160px;margin:34px auto;padding:0 16px;box-sizing:border-box;font-family:-apple-system,'Segoe UI',Roboto,Arial,sans-serif;}"+
    "#drk-gr *{box-sizing:border-box;}"+
    "#drk-gr .grw{background:#f7f7f7;border-radius:14px;padding:18px 20px;}"+
    "#drk-gr .grw__top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;background:#f0f0f0;border-radius:12px;padding:16px 20px;margin-bottom:18px;}"+
    "#drk-gr .grw__brand{font-size:21px;font-weight:700;letter-spacing:-.3px;margin-bottom:6px;color:#1a1a1a;}"+
    "#drk-gr .grw__brand .c1{color:#4285F4}#drk-gr .grw__brand .c2{color:#EA4335}#drk-gr .grw__brand .c3{color:#FBBC05}"+
    "#drk-gr .grw__brand .c4{color:#4285F4}#drk-gr .grw__brand .c5{color:#34A853}#drk-gr .grw__brand .c6{color:#EA4335}"+
    "#drk-gr .grw__score{display:flex;align-items:center;gap:9px;flex-wrap:wrap;}"+
    "#drk-gr .grw__num{font-size:23px;font-weight:700;line-height:1;color:#1a1a1a;}"+
    "#drk-gr .grw__cnt{font-size:13px;color:#777;}"+
    "#drk-gr .grw__btn{flex:0 0 auto;background:#4285F4;color:#fff;border:none;border-radius:6px;padding:12px 20px;font-size:14px;font-weight:500;cursor:pointer;text-decoration:none;display:inline-block;transition:background .2s;}"+
    "#drk-gr .grw__btn:hover{background:#3367d6;color:#fff;}"+
    "#drk-gr .grs{display:inline-flex;gap:1px;}"+
    "#drk-gr .grs svg{width:19px;height:19px;}"+
    "#drk-gr .grs.sm svg{width:15px;height:15px;}"+
    "#drk-gr .grw__car{position:relative;padding:0 44px;}"+
    "#drk-gr .grw__view{overflow:hidden;}"+
    "#drk-gr .grw__track{display:flex;gap:16px;will-change:transform;}"+
    "#drk-gr .grw__track.anim{transition:transform .55s cubic-bezier(.4,0,.2,1);}"+
    "#drk-gr .grw__ar{position:absolute;top:50%;transform:translateY(-50%);width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;border:1px solid #bbb;background:#fff;color:#666;font-size:17px;line-height:1;padding:0;z-index:2;}"+
    "#drk-gr .grw__ar:hover{background:#eee;}"+
    "#drk-gr .grw__ar.izq{left:0;}#drk-gr .grw__ar.der{right:0;}"+
    "#drk-gr .grv{flex:0 0 auto;background:#efefef;border-radius:12px;padding:18px;display:flex;flex-direction:column;min-height:210px;}"+
    "#drk-gr .grv__top{display:flex;align-items:center;gap:11px;margin-bottom:11px;}"+
    "#drk-gr .grv__av{width:40px;height:40px;border-radius:50%;flex:0 0 auto;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:600;color:#fff;}"+
    "#drk-gr .grv__nm{font-size:14.5px;font-weight:600;line-height:1.2;color:#1a1a1a;}"+
    "#drk-gr .grv__dt{font-size:12px;margin-top:2px;color:#777;}"+
    "#drk-gr .grv__tx{font-size:14px;line-height:1.55;margin:9px 0 14px;color:#333;overflow:hidden;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;}"+
    "#drk-gr .grv__src{display:flex;align-items:center;gap:8px;margin-top:auto;text-decoration:none;}"+
    "#drk-gr .grv__src svg{width:22px;height:22px;flex:0 0 auto;}"+
    "#drk-gr .grv__src .l1{font-size:11px;line-height:1.3;color:#888;display:block;}"+
    "#drk-gr .grv__src .l2{font-size:12px;color:#4285F4;line-height:1.3;display:block;}"+
    "@media(max-width:1000px){#drk-gr .grw__car{padding:0 38px;}}"+
    "@media(max-width:640px){#drk-gr .grw__car{padding:0;}#drk-gr .grw__ar{display:none;}}";

  try{ var st=document.createElement('style'); st.appendChild(document.createTextNode(CSS)); (document.head||document.documentElement).appendChild(st); }catch(e){}

  var GLOGO='<svg viewBox="0 0 48 48"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-2.7-.4-3.9H24v7.1h12.1c-.2 1.8-1.6 4.6-4.5 6.4l6.9 5.3c4.1-3.8 6.6-9.4 6.6-14.9z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-6.9-5.3c-1.9 1.3-4.4 2.2-7.6 2.2-5.8 0-10.7-3.8-12.5-9.1l-7.1 5.5C8.1 41.1 15.5 46 24 46z"/><path fill="#FBBC05" d="M11.5 28.5c-.5-1.4-.7-2.9-.7-4.5s.3-3.1.7-4.5l-7.1-5.5C2.9 17 2 20.4 2 24s.9 7 2.4 10z"/><path fill="#EA4335" d="M24 10.2c4.1 0 6.9 1.8 8.5 3.3l6.2-6C34.9 4 29.9 2 24 2 15.5 2 8.1 6.9 4.4 14l7.1 5.5c1.8-5.3 6.7-9.3 12.5-9.3z"/></svg>';
  var COLORES=['#C2185B','#1976D2','#388E3C','#F57C00','#7B1FA2','#00796B','#5D4037','#455A64'];
  var GAP=16;

  var DATA=null, puesto=false, idx=0, N=0, timer=null, animando=false;

  function esHome(){ return location.pathname==='/' || location.pathname===''; }

  function esc(s){
    return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  function estrellas(n){
    var o='';
    for(var i=0;i<5;i++){
      o+='<svg viewBox="0 0 24 24" fill="'+(i<n?'#FBBC04':'#d0d0d0')+'"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.1 21.7l1.8-7.3L1.2 9.5 8.7 8.9z"/></svg>';
    }
    return o;
  }

  /* Google muestra tiempo relativo, asi que lo recalculamos para que no quede viejo */
  function relativo(iso){
    var d=new Date(iso+'T12:00:00-03:00');
    if(isNaN(d.getTime())) return '';
    var dias=Math.floor((Date.now()-d.getTime())/86400000);
    if(dias<1) return 'hoy';
    if(dias===1) return 'ayer';
    if(dias<7) return 'hace '+dias+' días';
    if(dias<14) return 'hace una semana';
    if(dias<31) return 'hace '+Math.floor(dias/7)+' semanas';
    var m=Math.floor(dias/30);
    if(m===1) return 'hace un mes';
    if(m<12) return 'hace '+m+' meses';
    var a=Math.floor(dias/365);
    return a===1?'hace un año':'hace '+a+' años';
  }

  function colorDe(nombre){
    var s=0; for(var i=0;i<nombre.length;i++){ s+=nombre.charCodeAt(i); }
    return COLORES[s%COLORES.length];
  }

  function tarjeta(r){
    var nm=esc(r.n||'');
    return '<div class="grv">'+
      '<div class="grv__top">'+
        '<div class="grv__av" style="background:'+colorDe(nm)+'">'+esc((r.n||'?').charAt(0).toUpperCase())+'</div>'+
        '<div><div class="grv__nm">'+nm+'</div><div class="grv__dt">'+esc(relativo(r.f))+'</div></div>'+
      '</div>'+
      '<span class="grs sm">'+estrellas(r.s||5)+'</span>'+
      '<p class="grv__tx">'+esc(r.t||'')+'</p>'+
      '<a class="grv__src" href="'+esc(DATA.perfil)+'" target="_blank" rel="noopener nofollow">'+GLOGO+
        '<span><span class="l1">Publicado en</span><span class="l2">Google</span></span>'+
      '</a>'+
    '</div>';
  }

  function visibles(){
    var w=window.innerWidth;
    if(w<=640) return 1;
    if(w<=1000) return 2;
    return VISIBLES;
  }

  /* ancho de cada tarjeta segun cuantas entran */
  function medir(){
    var view=document.getElementById('drk-gr-view');
    var track=document.getElementById('drk-gr-track');
    if(!view||!track) return 0;
    var pp=visibles();
    var ancho=(view.clientWidth-GAP*(pp-1))/pp;
    var cards=track.children;
    for(var i=0;i<cards.length;i++){ cards[i].style.width=ancho+'px'; }
    return ancho+GAP;
  }

  function mover(conAnim){
    var track=document.getElementById('drk-gr-track'); if(!track) return;
    var paso=medir();
    track.classList.toggle('anim', !!conAnim);
    track.style.transform='translateX('+(-idx*paso)+'px)';
  }

  function avanzar(d){
    if(animando||!N) return;
    animando=true;
    idx+=d;
    if(idx<0){
      /* salto invisible al final del clon y despues animo hacia atras */
      idx=N-1;
      var t=document.getElementById('drk-gr-track');
      if(t){ t.classList.remove('anim'); t.style.transform='translateX('+(-N*medir())+'px)'; void t.offsetWidth; }
    }
    mover(true);
    setTimeout(function(){
      if(idx>=N){ idx-=N; mover(false); }
      animando=false;
    }, 580);
  }

  function arrancarTimer(){
    if(timer) clearInterval(timer);
    if(!ROTAR_MS) return;
    timer=setInterval(function(){ avanzar(1); }, ROTAR_MS);
  }

  function construir(cont){
    var d=document.createElement('div'); d.id='drk-gr';
    /* duplico la lista para que el loop sea continuo y sin rebote */
    var lista=DATA.reviews.concat(DATA.reviews);
    N=DATA.reviews.length;

    d.innerHTML=
      '<div class="grw">'+
        '<div class="grw__top">'+
          '<div>'+
            '<div class="grw__brand"><span class="c1">G</span><span class="c2">o</span><span class="c3">o</span><span class="c4">g</span><span class="c5">l</span><span class="c6">e</span> Reviews</div>'+
            '<div class="grw__score">'+
              '<span class="grw__num">'+esc(String(DATA.promedio).replace('.',','))+'</span>'+
              '<span class="grs">'+estrellas(Math.round(DATA.promedio))+'</span>'+
              '<span class="grw__cnt">'+esc(DATA.total)+' reseñas</span>'+
            '</div>'+
          '</div>'+
          '<a class="grw__btn" href="'+esc(DATA.escribir)+'" target="_blank" rel="noopener nofollow">Escribir una reseña</a>'+
        '</div>'+
        '<div class="grw__car">'+
          '<button class="grw__ar izq" id="drk-gr-izq" type="button" aria-label="Anterior">‹</button>'+
          '<div class="grw__view" id="drk-gr-view"><div class="grw__track" id="drk-gr-track">'+
            lista.map(tarjeta).join('')+
          '</div></div>'+
          '<button class="grw__ar der" id="drk-gr-der" type="button" aria-label="Siguiente">›</button>'+
        '</div>'+
      '</div>';

    if(cont.tagName==='FOOTER'){ cont.parentNode.insertBefore(d, cont); } else { cont.appendChild(d); }

    d.addEventListener('click', function(ev){
      var b=ev.target.closest ? ev.target.closest('#drk-gr-izq,#drk-gr-der') : null;
      if(b){ avanzar(b.id==='drk-gr-der'?1:-1); arrancarTimer(); }
    });

    /* pausa mientras el cliente esta leyendo */
    d.addEventListener('mouseenter', function(){ if(timer) clearInterval(timer); });
    d.addEventListener('mouseleave', arrancarTimer);

    window.addEventListener('resize', function(){ mover(false); });

    mover(false);
    setTimeout(function(){ mover(false); }, 300);   /* por si las fuentes cambian el ancho */
    arrancarTimer();
  }

  function colocar(){
    if(puesto || !DATA || !esHome()) return;
    if(document.getElementById('drk-gr')){ puesto=true; return; }
    var cont=document.querySelector('.js-home-sections-container') || document.querySelector('footer');
    if(!cont) return;
    construir(cont);
    puesto=true;
    if(OCULTAR_CARRUSEL_VIEJO){
      var viejo=document.getElementById('drk-opiniones');
      if(viejo) viejo.style.display='none';
    }
  }

  function init(){
    if(!esHome()) return;
    fetch(URL_JSON,{cache:'no-store'})
      .then(function(r){ return r.json(); })
      .then(function(d){
        if(!d || !d.reviews || !d.reviews.length) return;
        DATA=d;
        var iv=setInterval(function(){ colocar(); if(puesto) clearInterval(iv); }, 600);
        colocar();
      })
      .catch(function(){ /* si falla, simplemente no se muestra el bloque */ });
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();

  /* por si el carrusel viejo se inserta despues que nosotros */
  if(OCULTAR_CARRUSEL_VIEJO){
    setInterval(function(){
      if(!puesto) return;
      var viejo=document.getElementById('drk-opiniones');
      if(viejo && viejo.style.display!=='none') viejo.style.display='none';
    }, 1000);
  }
})();

/* ============================================================
   PROMO CLIENTES · hasta el viernes 11/12/2026
   1) Franja compacta en la home (arriba de "Destacados") con los 3 productos.
   2) Etiqueta dorada en la foto de esos productos en listados y home.
   3) Cinta en la ficha de esos productos.
   Precios = precio con transferencia (los carga Tienda Nube). Todo desaparece solo al pasar FIN.
   Editar: FIN, ITEMS.
   ============================================================ */
(function(){
  var FIN = new Date('2026-12-11T23:59:59-03:00').getTime();
  if(Date.now() > FIN) return;
  var ITEMS = [
    { slug:'star-nutrition-creatina-monohidratada-300g-doypack', nombre:'Creatina Star Nutrition', det:'300 g · doypack', antes:'$23.000', ahora:'$22.000',
      img:'https://acdn-us.mitiendanube.com/stores/007/984/010/products/37-50332f649d2bf7253c17849133206940-640-0.webp' },
    { slug:'body-advance-whey-protein-2lb', nombre:'Proteína Body Advance', det:'2 lb · pote', antes:'$36.900', ahora:'$35.000',
      img:'https://acdn-us.mitiendanube.com/stores/007/984/010/products/57-ccf9066138ebfdc3c317848354206682-640-0.webp' },
    { slug:'body-advance-whey-protein-2lb-doypack-1wi5n', nombre:'Proteína Body Advance', det:'2 lb · doypack', antes:'', ahora:'$32.000',
      img:'https://acdn-us.mitiendanube.com/stores/007/984/010/products/chocolate-11-ddce0ff13098693f0717901230949691-640-0.webp' }
  ];
  var BY = {}; ITEMS.forEach(function(it){ BY[it.slug]=it; });
  var ETQ = 'PROMO HASTA EL 11/12';
  var FLECHA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  var CSS=
    ".drk-pc{max-width:1140px;margin:26px auto 6px;padding:0 15px;box-sizing:border-box;font-family:Inter,system-ui,sans-serif;}"+
    ".drk-pc__box{border-top:1px solid rgba(212,175,55,.4);border-bottom:1px solid rgba(212,175,55,.4);padding:14px 0 12px;}"+
    ".drk-pc__top{display:flex;align-items:center;justify-content:space-between;gap:12px 20px;flex-wrap:wrap;margin-bottom:16px;}"+
    ".drk-pc__ey{display:block;font-family:Inter,system-ui,sans-serif;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#d4af37;margin-bottom:4px;}"+
    ".drk-pc__t{margin:0;font-family:'Oswald','Arial Narrow',sans-serif;font-weight:600;text-transform:uppercase;letter-spacing:.03em;font-size:30px;color:#fff;line-height:1.05;}"+
    ".drk-pc__t b{color:#d4af37;font-weight:600;}"+
    ".drk-pc__cd{display:flex;align-items:center;gap:8px;}"+
    ".drk-pc__cl{font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#a39d93;margin-right:4px;}"+
    ".drk-pc__u{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:6px 4px 5px;border:1px solid rgba(212,175,55,.45);border-radius:8px;background:rgba(212,175,55,.07);}"+
    ".drk-pc__u b{font-family:'Oswald','Arial Narrow',sans-serif;font-weight:600;font-size:24px;line-height:1;color:#d4af37;font-variant-numeric:tabular-nums;}"+
    ".drk-pc__u i{font-style:normal;font-size:9px;font-weight:600;letter-spacing:.14em;color:#a39d93;margin-top:3px;}"+
    ".drk-pc__sep{font-family:'Oswald',sans-serif;font-size:20px;color:#6d675e;margin-top:-12px;}"+
    ".drk-pc__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));}"+
    ".drk-pc__it{display:flex;align-items:center;gap:12px;padding:6px 14px;text-decoration:none!important;color:#f1ede6;border-left:1px solid #2a2724;min-width:0;}"+
    ".drk-pc__it:first-child{border-left:0;padding-left:0;}"+
    ".drk-pc__img{flex:none;width:64px;height:64px;background:#fff;border-radius:8px;overflow:hidden;}"+
    ".drk-pc__img img{width:100%;height:100%;object-fit:cover;transform:scale(1.2);}"+
    ".drk-pc__tx{min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;}"+
    ".drk-pc__n{font-family:'Oswald','Arial Narrow',sans-serif;font-weight:500;text-transform:uppercase;font-size:14px;letter-spacing:.02em;line-height:1.2;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"+
    ".drk-pc__d{font-size:12px;color:#8f887d;}"+
    ".drk-pc__p{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;}"+
    ".drk-pc__h{font-family:'Oswald','Arial Narrow',sans-serif;font-weight:600;font-size:20px;color:#d4af37;line-height:1.1;}"+
    ".drk-pc__a{font-size:12px;color:#7d776d;text-decoration:line-through;}"+
    ".drk-pc__c{font-size:11px;color:#8f887d;}"+
    ".drk-pc__go{flex:none;width:18px;height:18px;color:#6d675e;transition:color .2s,transform .2s;}"+
    ".drk-pc__it:hover .drk-pc__go{color:#d4af37;transform:translateX(2px);}"+
    ".drk-pc__it:hover .drk-pc__n{color:#f6dd86;}"+
    "@media(max-width:760px){"+
      ".drk-pc{margin-top:18px;}"+
      ".drk-pc__t{font-size:24px;}"+
      ".drk-pc__cd{width:100%;justify-content:space-between;gap:6px;}"+
      ".drk-pc__cl{display:none;}"+
      ".drk-pc__u{flex:1;min-width:0;}"+
      ".drk-pc__grid{grid-template-columns:minmax(0,1fr);}"+
      ".drk-pc__it{border-left:0;border-top:1px solid #2a2724;padding:10px 0;}"+
      ".drk-pc__it:first-child{border-top:0;padding-top:2px;}"+
      ".drk-pc__img{width:56px;height:56px;}"+
    "}"+
    ".drk-pc-tag{position:absolute;right:8px;top:8px;z-index:7;background:#d4af37;color:#141414;font-family:'Oswald','Arial Narrow',sans-serif;font-weight:600;font-size:11px;letter-spacing:.05em;padding:4px 8px;border-radius:5px;box-shadow:0 2px 6px rgba(0,0,0,.35);pointer-events:none;white-space:nowrap;}"+
    ".drk-pc-ficha{display:flex;align-items:baseline;justify-content:space-between;gap:4px 10px;flex-wrap:wrap;margin:10px 0;padding:8px 0;border-top:1px solid rgba(212,175,55,.4);border-bottom:1px solid rgba(212,175,55,.4);font-family:'Oswald','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.05em;color:#fff;font-size:14px;}"+
    ".drk-pc-ficha b{color:#d4af37;font-weight:500;}"+
    ".drk-pc-ficha span{font-family:Inter,system-ui,sans-serif;text-transform:none;letter-spacing:0;font-size:12px;color:#a39d93;font-variant-numeric:tabular-nums;}";
  try{var st=document.createElement('style');st.appendChild(document.createTextNode(CSS));(document.head||document.documentElement).appendChild(st);}catch(e){}

  function z(n){return(n<10?'0':'')+n;}
  function resta(){
    var r=FIN-Date.now(); if(r<=0) return null;
    var s=Math.floor(r/1000), d=Math.floor(s/86400);
    return (d>0?d+(d===1?' día ':' días '):'')+z(Math.floor(s%86400/3600))+':'+z(Math.floor(s%3600/60))+':'+z(s%60);
  }
  function esHome(){ return location.pathname==='/' || location.pathname===''; }
  function slugFrom(u){ var m=(u||'').match(/\/productos\/([^\/?#]+)/); return m?m[1]:null; }

  function bloqueHome(){
    if(!esHome() || document.getElementById('drk-promo-clientes')) return;
    var ref=document.querySelector('section.js-section-products-featured, .section-featured-home, [data-store="home-products-featured"]');
    var cont=document.querySelector('.js-home-sections-container');
    if(!ref && !cont) return;
    var d=document.createElement('div'); d.id='drk-promo-clientes'; d.className='drk-pc';
    var items=ITEMS.map(function(it){
      return '<a class="drk-pc__it" href="/productos/'+it.slug+'/">'+
        '<span class="drk-pc__img"><img loading="lazy" alt="" src="'+it.img+'"></span>'+
        '<span class="drk-pc__tx"><span class="drk-pc__n">'+it.nombre+'</span>'+
        '<span class="drk-pc__d">'+it.det+'</span>'+
        '<span class="drk-pc__p"><span class="drk-pc__h">'+it.ahora+'</span>'+(it.antes?'<span class="drk-pc__a">'+it.antes+'</span>':'')+'<span class="drk-pc__c">con transferencia</span></span></span>'+
        '<span class="drk-pc__go">'+FLECHA+'</span></a>';
    }).join('');
    var U=function(k,l){return '<span class="drk-pc__u"><b data-pc="'+k+'">00</b><i>'+l+'</i></span>';}, SP='<span class="drk-pc__sep">:</span>';
    d.innerHTML='<div class="drk-pc__box"><div class="drk-pc__top"><div><span class="drk-pc__ey">Promo clientes</span><h2 class="drk-pc__t">Precios especiales <b>hasta el viernes 11/12</b></h2></div>'+
      '<div class="drk-pc__cd"><span class="drk-pc__cl">Termina en</span>'+U('d','DÍAS')+SP+U('h','HS')+SP+U('m','MIN')+SP+U('s','SEG')+'</div></div>'+
      '<div class="drk-pc__grid">'+items+'</div></div>';
    if(ref){ ref.parentNode.insertBefore(d, ref); } else { cont.insertBefore(d, cont.firstChild); }
  }

  function etiquetas(){
    var cards=document.querySelectorAll('.js-item-product');
    for(var i=0;i<cards.length;i++){
      var card=cards[i];
      if(card.querySelector('.drk-pc-tag')) continue;
      var link=card.querySelector('a[href*="/productos/"]');
      if(!link || !BY[slugFrom(link.getAttribute('href'))]) continue;
      var img=card.querySelector('.js-item-image-padding')||card.querySelector('.item-image');
      if(!img) continue;
      var t=document.createElement('span'); t.className='drk-pc-tag'; t.textContent=ETQ;
      img.appendChild(t);
    }
  }

  function cintaFicha(){
    var it=BY[slugFrom(location.pathname)];
    if(!it || document.getElementById('drk-pc-ficha')) return;
    var h1=document.querySelector('h1'); if(!h1) return;
    var d=document.createElement('div'); d.id='drk-pc-ficha'; d.className='drk-pc-ficha';
    d.innerHTML='<div>Precio especial <b>· hasta el viernes 11/12</b></div><span data-pc="t"></span>';
    h1.parentNode.insertBefore(d, h1.nextSibling);
  }

  function tick(){
    var t=resta();
    if(!t){
      ['drk-promo-clientes','drk-pc-ficha'].forEach(function(id){ var e=document.getElementById(id); if(e&&e.parentNode) e.parentNode.removeChild(e); });
      document.querySelectorAll('.drk-pc-tag').forEach(function(e){ e.parentNode.removeChild(e); });
      return;
    }
    bloqueHome(); etiquetas(); cintaFicha();
    document.querySelectorAll('[data-pc="t"]').forEach(function(e){ e.textContent=t; });
    var r=Math.floor((FIN-Date.now())/1000), v={d:Math.floor(r/86400),h:Math.floor(r%86400/3600),m:Math.floor(r%3600/60),s:r%60};
    ['d','h','m','s'].forEach(function(k){ document.querySelectorAll('[data-pc="'+k+'"]').forEach(function(e){ e.textContent=z(v[k]); }); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', tick); else tick();
  setInterval(tick, 1000);
})();

/* ===== cierre del bloque MODO PRUEBA (no borrar) ===== */
})();
