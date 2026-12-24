/* ARCHIVO ARMADO con herramientas/armar-ipanema.py: no editar a mano (editar ipanema/bloques y ipanema/src). */
/* Drakofit · modo VACACIONES. Se prende y se apaga solo por fecha (hora Argentina).
   DESDE: primer día cerrado. VUELVE: primer día que se despacha de nuevo (ese día la web ya está normal).
   Si cambia la vuelta: tocar VUELVE, DIA y CORTO acá, y data-hasta + textos de la placa en bloques/portada.html.
   Los demás archivos preguntan con drkVac() y usan estos textos. */
window.drkVacDatos = { DESDE: '2026-12-24', VUELVE: '2027-01-08', DIA: 'el 8 de enero', CORTO: '8/1' };
window.drkVac = function () {
  var h = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' });
  return h >= drkVacDatos.DESDE && h < drkVacDatos.VUELVE;
};
(function () {
  if (window.__drkVa || !drkVac()) return; window.__drkVa = 1;
  var DIA = drkVacDatos.DIA;
  function cambia(t) {
    if (/^\s*(agregar al carrito|agregar|comprar)\s*$/i.test(t)) return 'Reservar';
    if (/^\s*comprar ahora\s*$/i.test(t)) return 'Reservar ahora';
    return null;
  }
  function pintar() {
    if (!drkVac()) return;
    [].forEach.call(document.querySelectorAll('input.js-addtocart'), function (b) { if (b.disabled) return; var n = cambia(b.value); if (n) b.value = n; });
    [].forEach.call(document.querySelectorAll('.js-open-quickshop-wording,.js-addtocart-text,.js-addtocart-placeholder *,.dkpm-btn,#dkfb button,.dkf-ya b'), function (b) {
      if (b.childElementCount) return; var n = cambia(b.textContent); if (n) b.textContent = n;
    });
    /* plazos que calcula Tienda Nube ("Llega entre hoy y…", "Retiras hoy"): en la ficha y el carrito. El checkout no se puede tocar desde acá. */
    [].forEach.call(document.querySelectorAll('[class*="shipping"] *,#modal-cart *'), function (e) {
      if (e.childElementCount || e.closest('script,style')) return; var x = e.textContent.trim(), n = '';
      if (/^(llega|recibilo|recib[ií]s)\s+(hoy|ma[ñn]ana|entre|el|antes)\b/i.test(x)) n = 'Sale desde ' + DIA;
      else if (/^retir[aá]s\s+(hoy|ma[ñn]ana|entre|el|a partir)\b/i.test(x) && x.indexOf(DIA) < 0) n = 'Retirás desde ' + DIA;
      if (n) e.textContent = n;
    });
    var ya = document.querySelector('.dkf-ya small'), yt = 'Pagás ahora · sale desde ' + DIA;
    if (ya && ya.textContent !== yt) ya.textContent = yt;
    var act = document.querySelector('#single-product .product-actions');
    if (act && !document.getElementById('dkvac')) {
      var a = document.createElement('div'); a.id = 'dkvac'; a.setAttribute('role', 'note');
      a.innerHTML = '<b>Estamos de vacaciones</b><span>Reservá ahora y lo despachamos desde ' + DIA + '.</span>';
      act.parentNode.insertBefore(a, act);
    }
  }
  var s = document.createElement('style');
  s.textContent = '#dkvac{width:100%;box-sizing:border-box;margin:0 0 12px;padding:11px 14px;border-radius:10px;background:#fbf5e4;border:1px solid #d4af37;color:#141414;font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.4;text-align:left}#dkvac b{display:block;color:#800020}' +
    /* mensaje para clientes de Tienda Nube (venía naranja): letra verde y marco rojo, pedido del dueño 24/12 */
    '.shipping-emergency-container .alert{color:#15713a!important;border:2px solid #d3202f!important;border-radius:10px;font-size:13px;font-weight:600;line-height:1.45;padding:10px 12px}';
  document.head.appendChild(s);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintar); else pintar();
  setInterval(pintar, 300);
})();


(function () {
  var B = {"local": "<style>\n#dkl{text-align:left;font-family:Inter,system-ui,sans-serif;color:#141414;max-width:1280px;margin:0 auto;padding:52px 24px;display:flex;gap:32px;align-items:stretch;box-sizing:border-box}\n#dkl *{box-sizing:border-box}\n#dkl .dkl-tx{flex:1 1 380px;display:flex;flex-direction:column;gap:14px}\n#dkl h2{margin:0;font-family:Oswald,sans-serif;font-weight:600;font-size:32px;text-transform:uppercase}\n#dkl p{margin:0;font-size:17px}\n#dkl dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 18px;font-size:15px}\n#dkl dt{color:#5e5a55}#dkl dd{margin:0;font-weight:600}\n#dkl .dkl-bt{display:flex;gap:12px;flex-wrap:wrap;margin-top:6px}\n#dkl .dkl-bt a{font-weight:600;padding:13px 22px;border-radius:8px;text-decoration:none}\n#dkl .dkl-mapa{flex:1 1 560px;min-height:300px;border-radius:16px;overflow:hidden;background:#efece7}\n#dkl iframe{width:100%;height:100%;min-height:300px;border:0;display:block}\n@media (max-width:767px){#dkl{flex-direction:column;padding:36px 16px;gap:20px}#dkl h2{font-size:26px}#dkl .dkl-tx,#dkl .dkl-mapa{flex:none}#dkl .dkl-mapa,#dkl iframe{min-height:240px;height:240px}}\n</style>\n<section id=\"dkl\" aria-labelledby=\"dkl-t\">\n  <div class=\"dkl-tx\">\n    <h2 id=\"dkl-t\">Retirá gratis en Caballito</h2>\n    <p>José Bonifacio 256, Caballito, CABA</p>\n    <dl><dt>Lunes a viernes</dt><dd>9:00 a 17:30</dd><dt>Sábados y domingos</dt><dd>9:00 a 20:00</dd></dl>\n    <p class=\"dkl-vac\" hidden style=\"background:#fbf5e4;border:1px solid #d4af37;border-radius:10px;padding:11px 14px;font-size:15px\"></p>\n    <div class=\"dkl-bt\">\n      <a href=\"https://maps.google.com/?cid=3420037413311866864\" target=\"_blank\" rel=\"noopener\" style=\"background:#800020;color:#fff\">Cómo llegar</a>\n      <a href=\"https://wa.me/5491176387287\" target=\"_blank\" rel=\"noopener\" style=\"border:1.5px solid #141414;color:#141414;padding:11.5px 20px\">WhatsApp 11 7638-7287</a>\n    </div>\n  </div>\n  <div class=\"dkl-mapa\"><iframe title=\"Mapa: José Bonifacio 256, Caballito\" loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade\" src=\"https://maps.google.com/maps?q=Jos%C3%A9%20Bonifacio%20256%2C%20Caballito%2C%20CABA&z=16&output=embed\"></iframe></div>\n</section>\n<script>\n(function(){ var v=document.querySelector('#dkl .dkl-vac'); if(v&&window.drkVac&&drkVac()){ v.hidden=false; v.innerHTML='<b style=\"color:#800020\">Cerrado por vacaciones.</b> Volvemos '+drkVacDatos.DIA+'.'; } })();\n</script>\n", "marcas": "<style>\n#dkm{font-family:Inter,system-ui,sans-serif;color:#141414;padding:44px 0 40px;background:#fff;text-align:center;overflow:hidden}\n#dkm h2{margin:0 0 6px;font-family:Oswald,sans-serif;font-weight:600;font-size:28px;text-transform:uppercase;letter-spacing:.3px}\n#dkm p{margin:0 0 22px;font-size:14.5px;color:#6b665f}\n#dkm .dkm-v{position:relative;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}\n#dkm .dkm-t{display:flex;gap:16px;width:max-content;animation:dkm-c 32s linear infinite}\n#dkm .dkm-v:hover .dkm-t,#dkm .dkm-v:focus-within .dkm-t{animation-play-state:paused}\n#dkm a{flex:none;display:flex;align-items:center;justify-content:center;width:150px;height:96px;border:1px solid #ece6df;border-radius:14px;background:#fff;overflow:hidden;transition:border-color .2s,transform .2s}\n#dkm a:hover{border-color:#c9a227;transform:translateY(-2px)}\n#dkm img{width:100%;height:100%;object-fit:cover}\n@keyframes dkm-c{to{transform:translateX(calc(-50% - 8px))}}\n@media (prefers-reduced-motion:reduce){#dkm .dkm-t{animation:none;flex-wrap:wrap;justify-content:center;width:auto;padding:0 16px}#dkm .dkm-t [aria-hidden]{display:none}}\n@media (max-width:767px){#dkm{padding:34px 0 30px}#dkm h2{font-size:24px}#dkm a{width:120px;height:80px}}\n</style>\n<section id=\"dkm\" aria-labelledby=\"dkm-h\">\n  <h2 id=\"dkm-h\">Nuestras marcas</h2>\n  <p>Solo marcas reconocidas, con productos sellados de fábrica</p>\n  <div class=\"dkm-v\"><div class=\"dkm-t\"><a href=\"/search/?q=ENA\" aria-label=\"Ver productos ENA\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/ena.webp\" alt=\"ENA\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a href=\"/search/?q=Star+Nutrition\" aria-label=\"Ver productos Star Nutrition\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/star.webp\" alt=\"Star Nutrition\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a href=\"/search/?q=Gold+Nutrition\" aria-label=\"Ver productos Gold Nutrition\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/gold.webp\" alt=\"Gold Nutrition\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a href=\"/search/?q=One+Fit\" aria-label=\"Ver productos One Fit\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/onefit.webp\" alt=\"One Fit\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a href=\"/search/?q=Body+Advance\" aria-label=\"Ver productos Body Advance\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/bodyadvance.webp\" alt=\"Body Advance\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a href=\"/search/?q=Gentech\" aria-label=\"Ver productos Gentech\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/gentech.webp\" alt=\"Gentech\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a href=\"/search/?q=BSN\" aria-label=\"Ver productos BSN\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/bsn.webp\" alt=\"BSN\" width=\"160\" height=\"160\" loading=\"lazy\"></a><span aria-hidden=\"true\" style=\"display:contents\"><a tabindex=\"-1\" href=\"/search/?q=ENA\" aria-label=\"Ver productos ENA\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/ena.webp\" alt=\"ENA\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a tabindex=\"-1\" href=\"/search/?q=Star+Nutrition\" aria-label=\"Ver productos Star Nutrition\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/star.webp\" alt=\"Star Nutrition\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a tabindex=\"-1\" href=\"/search/?q=Gold+Nutrition\" aria-label=\"Ver productos Gold Nutrition\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/gold.webp\" alt=\"Gold Nutrition\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a tabindex=\"-1\" href=\"/search/?q=One+Fit\" aria-label=\"Ver productos One Fit\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/onefit.webp\" alt=\"One Fit\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a tabindex=\"-1\" href=\"/search/?q=Body+Advance\" aria-label=\"Ver productos Body Advance\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/bodyadvance.webp\" alt=\"Body Advance\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a tabindex=\"-1\" href=\"/search/?q=Gentech\" aria-label=\"Ver productos Gentech\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/gentech.webp\" alt=\"Gentech\" width=\"160\" height=\"160\" loading=\"lazy\"></a><a tabindex=\"-1\" href=\"/search/?q=BSN\" aria-label=\"Ver productos BSN\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@32637dbb44d92b841db64f9e4bfde60a240b161a/ipanema/prediseno/assets/marcas/bsn.webp\" alt=\"BSN\" width=\"160\" height=\"160\" loading=\"lazy\"></a></span></div></div>\n</section>\n", "objetivos": "<style>\n#dko{font-family:Inter,system-ui,sans-serif;color:#141414;max-width:1280px;margin:0 auto;padding:44px 24px 48px;box-sizing:border-box}\n#dko *{box-sizing:border-box}\n#dko .dko-cab{display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:26px;text-align:center}\n#dko .dko-kick{display:flex;align-items:center;gap:12px;font-family:Oswald,sans-serif;font-weight:600;font-size:13px;letter-spacing:.28em;color:#a8861c;text-transform:uppercase}\n#dko .dko-kick i{width:28px;height:2px;background:#c9a227}\n#dko h2{margin:0;font-family:Oswald,sans-serif;font-weight:600;font-size:34px;line-height:1.1;letter-spacing:.02em;text-transform:uppercase}\n#dko .dko-sub{color:#6b665f;font-size:15px}\n#dko .dko-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}\n#dko a{position:relative;height:176px;border-radius:18px;overflow:hidden;display:block;text-decoration:none;color:#fff;background:radial-gradient(120% 140% at 85% 20%,#3a000f 0%,#1c1c1c 45%,#0d0d0d 100%);border:1.5px solid #2a2a2a;box-shadow:0 8px 18px rgba(20,20,20,.16);transition:transform .22s,box-shadow .22s,border-color .22s}\n#dko a:hover{transform:translateY(-4px);box-shadow:0 18px 34px rgba(20,20,20,.28);border-color:#c9a227}\n#dko a:before{content:\"\";position:absolute;right:-40px;top:-40px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(201,162,39,.22),rgba(201,162,39,0) 65%)}\n#dko img{position:absolute;right:14px;bottom:10px;height:150px;width:auto;filter:drop-shadow(0 10px 12px rgba(0,0,0,.55));transition:transform .25s;pointer-events:none}\n#dko a:hover img{transform:translateY(-8px) rotate(-3deg)}\n#dko .dko-tx{position:relative;height:100%;padding:20px 22px;display:flex;flex-direction:column;width:62%}\n#dko .dko-n{font-family:Oswald,sans-serif;font-weight:600;font-size:13px;letter-spacing:.14em;color:#c9a227}\n#dko b{margin-top:4px;font-family:Oswald,sans-serif;font-weight:600;font-size:24px;line-height:1.05;letter-spacing:.02em;text-transform:uppercase}\n#dko .dko-det{margin-top:6px;font-size:12.5px;line-height:1.35;color:rgba(255,255,255,.66)}\n#dko .dko-ir{margin-top:auto;display:flex;align-items:center;gap:7px;font-size:13px;font-weight:700;color:#e3c562;transition:gap .2s}\n#dko a:hover .dko-ir{gap:12px}\n@media (max-width:900px){#dko .dko-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media (max-width:600px){#dko{padding:32px 16px}#dko h2{font-size:28px}#dko .dko-grid{grid-template-columns:1fr 1fr;gap:10px}#dko a{height:150px;border-radius:14px}#dko img{height:92px;right:6px;bottom:6px}#dko .dko-tx{width:100%;padding:14px}#dko b{font-size:17px}#dko .dko-det{display:none}#dko .dko-p{display:none}#dko img{height:70px}}\n@media (prefers-reduced-motion:reduce){#dko a,#dko img{transition:none}}\n</style>\n<section id=\"dko\" aria-labelledby=\"dko-t\">\n  <div class=\"dko-cab\"><span class=\"dko-kick\"><i></i>¿Qué querés lograr?<i></i></span><h2 id=\"dko-t\">Comprá por objetivo</h2><span class=\"dko-sub\">Elegí tu meta y te mostramos los suplementos que mejor la acompañan.</span></div>\n  <div class=\"dko-grid\">\n    <a href=\"/proteinas/\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/categorias/proteinas.webp\" alt=\"\"><span class=\"dko-tx\"><span class=\"dko-n\">01</span><b>Ganar músculo</b><span class=\"dko-det\">Proteínas para sumar masa magra y llegar a tu proteína diaria.</span><span class=\"dko-ir\">Ver<span class=\"dko-p\"> productos</span> →</span></span></a>\n    <a href=\"/creatinas/\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/categorias/creatinas.webp\" alt=\"\"><span class=\"dko-tx\"><span class=\"dko-n\">02</span><b>Fuerza y rendimiento</b><span class=\"dko-det\">Creatina para entrenar más pesado y rendir más en cada serie.</span><span class=\"dko-ir\">Ver<span class=\"dko-p\"> productos</span> →</span></span></a>\n    <a href=\"/pre-entrenos/\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/categorias/pre-entrenos.webp\" alt=\"\"><span class=\"dko-tx\"><span class=\"dko-n\">03</span><b>Energía para entrenar</b><span class=\"dko-det\">Pre-entrenos para llegar con todo al gimnasio.</span><span class=\"dko-ir\">Ver<span class=\"dko-p\"> productos</span> →</span></span></a>\n    <a href=\"/aminoacidos/\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/categorias/aminoacidos.webp\" alt=\"\"><span class=\"dko-tx\"><span class=\"dko-n\">04</span><b>Recuperarte mejor</b><span class=\"dko-det\">Aminoácidos y magnesio para el después del entrenamiento.</span><span class=\"dko-ir\">Ver<span class=\"dko-p\"> productos</span> →</span></span></a>\n    <a href=\"/ganadores-de-peso/\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/categorias/ganadores.webp\" alt=\"\"><span class=\"dko-tx\"><span class=\"dko-n\">05</span><b>Subir de peso</b><span class=\"dko-det\">Ganadores con calorías extra para cuando cuesta llegar.</span><span class=\"dko-ir\">Ver<span class=\"dko-p\"> productos</span> →</span></span></a>\n    <a href=\"/vitaminas-y-minerales/\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/categorias/vitaminas.webp\" alt=\"\"><span class=\"dko-tx\"><span class=\"dko-n\">06</span><b>Bienestar diario</b><span class=\"dko-det\">Vitaminas, colágeno y omega 3 para el día a día.</span><span class=\"dko-ir\">Ver<span class=\"dko-p\"> productos</span> →</span></span></a>\n  </div>\n</section>\n", "portada": "<style>\n#dkh{text-align:left;--dkh-b:#800020;--dkh-o:#c9a227;--dkh-o2:#e3c562;position:relative;overflow:hidden;width:100%;height:600px;font-family:Inter,system-ui,sans-serif;color:#141414;background:#141414;touch-action:pan-y}\n#dkh *{box-sizing:border-box}\n#dkh .dkh-s{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .6s,visibility .6s}\n#dkh .dkh-s.on{opacity:1;visibility:visible}\n#dkh .dkh-tx{position:absolute;left:7%;top:0;bottom:0;width:48%;display:flex;flex-direction:column;justify-content:center;gap:22px;z-index:2}\n#dkh .dkh-pill{align-self:flex-start;display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px;padding:8px 16px;border-radius:999px}\n#dkh h2{margin:0;font-family:Oswald,'Arial Narrow',sans-serif;font-weight:700;font-size:clamp(44px,6.4vw,96px);line-height:.95;text-transform:uppercase;letter-spacing:-.01em}\n#dkh h2 .dkh-tag{display:inline-block;padding:0 .25em .06em;border-radius:.2em;transform:rotate(-2deg);margin-top:.22em}\n#dkh p{margin:0;font-size:clamp(16px,1.6vw,22px);line-height:1.4;max-width:600px}\n#dkh .dkh-btn{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-weight:700;font-size:clamp(16px,1.4vw,20px);padding:17px 30px;border-radius:999px;transition:transform .15s,box-shadow .15s}\n#dkh .dkh-btn:hover{transform:translateY(-2px)}\n#dkh .dkh-fila{display:flex;align-items:center;gap:20px;flex-wrap:wrap}\n#dkh .dkh-reloj{display:flex;align-items:center;gap:6px;font-family:Oswald,sans-serif;font-size:28px;font-weight:600;font-variant-numeric:tabular-nums}\n#dkh .dkh-reloj small{font-family:Inter,sans-serif;font-size:13px;font-weight:600;color:#5e5a55;line-height:1.2;margin-right:4px}\n#dkh .dkh-reloj b{background:#141414;color:var(--dkh-o2);border-radius:10px;padding:3px 11px}\n#dkh .dkh-art{position:absolute;right:5%;top:50%;transform:translateY(-50%);width:42%;max-width:600px;aspect-ratio:1;z-index:1}\n#dkh .dkh-art img{position:absolute;filter:drop-shadow(0 14px 12px rgba(40,20,0,.32))}\n#dkh .dkh-flota{animation:dkhFlota 4s ease-in-out infinite}\n#dkh .dkh-flota.b{animation-delay:-1.3s}#dkh .dkh-flota.c{animation-delay:-2.6s}\n@keyframes dkhFlota{0%,100%{translate:0 0}50%{translate:0 -10px}}\n#dkh .dkh-card{position:absolute;display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:12px 20px 12px 12px;box-shadow:0 16px 40px rgba(20,20,20,.16);color:#141414}\n#dkh .dkh-card i{width:46px;height:46px;border-radius:50%;background:var(--dkh-b);display:flex;align-items:center;justify-content:center;flex:none}\n#dkh .dkh-card.env span{max-width:220px}\n#dkh .dkh-card span{display:flex;flex-direction:column;line-height:1.25;font-size:14px;color:#5e5a55}\n#dkh .dkh-card b{color:#141414}\n#dkh .dkh-card span>b:first-child{font-size:18px}\n#dkh .dkh-sello{position:absolute;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Oswald,sans-serif;font-weight:700;text-transform:uppercase;line-height:1.02;text-align:center}\n#dkh .dkh-pasos{display:flex;align-items:flex-start}\n#dkh .dkh-paso{width:130px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-weight:700;font-size:15px;line-height:1.25;opacity:.55;transition:opacity .3s}\n#dkh .dkh-paso i{width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-style:normal;font-family:Oswald,sans-serif;font-size:24px;display:flex;align-items:center;justify-content:center;transition:all .3s}\n#dkh .dkh-paso.on{opacity:1}\n#dkh .dkh-paso.on i{background:var(--dkh-o2);color:#141414;box-shadow:0 0 0 8px rgba(227,197,98,.25)}\n#dkh .dkh-linea{width:34px;height:3px;background:rgba(227,197,98,.5);margin-top:25px}\n#dkh .dkh-chat{position:absolute;right:7%;top:50%;width:min(470px,36%);background:#f6f4f1;border-radius:28px;box-shadow:0 40px 90px rgba(0,0,0,.5);overflow:hidden;color:#141414;transform:translateY(-50%) rotate(-2deg);z-index:1}\n#dkh .dkh-chat header{height:70px;background:var(--dkh-b);display:flex;align-items:center;gap:12px;padding:0 20px;color:#fff}\n#dkh .dkh-chat header img{width:46px;height:46px;border-radius:50%;background:#000;object-fit:cover}\n#dkh .dkh-msgs{position:relative;padding:20px;display:flex;flex-direction:column;gap:12px;min-height:330px}\n#dkh .dkh-msj{max-width:80%;border-radius:18px;padding:11px 15px;font-size:16px;line-height:1.4;opacity:0;transform:translateY(12px);transition:all .35s}\n#dkh .dkh-msj.yo{align-self:flex-end;background:var(--dkh-o2);border-bottom-right-radius:4px}\n#dkh .dkh-msj.el{align-self:flex-start;background:#fff;border-bottom-left-radius:4px;box-shadow:0 2px 6px rgba(0,0,0,.06)}\n#dkh .dkh-msj.ver{opacity:1;transform:none;animation:dkhPop .45s cubic-bezier(.3,1.6,.5,1)}\n@keyframes dkhPop{0%{opacity:0;transform:translateY(14px) scale(.85)}100%{opacity:1;transform:none}}\n#dkh .dkh-typ{position:absolute;left:20px;display:none;align-items:center;gap:5px;background:#fff;border-radius:18px;border-bottom-left-radius:4px;padding:13px 16px;box-shadow:0 2px 6px rgba(0,0,0,.06)}\n#dkh .dkh-typ.ver{display:flex}\n#dkh .dkh-typ i{width:8px;height:8px;border-radius:50%;background:#800020;opacity:.35;animation:dkhDot 1s infinite}\n#dkh .dkh-typ i:nth-child(2){animation-delay:.15s}#dkh .dkh-typ i:nth-child(3){animation-delay:.3s}\n@keyframes dkhDot{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-5px)}}\n#dkh .dkh-s.on .dkh-chat{animation:dkhFlota 5s ease-in-out infinite}\n@keyframes dkhFlota{0%,100%{translate:0 0}50%{translate:0 -10px}}\n#dkh .dkh-est{transition:opacity .2s}\n#dkh .dkh-flecha{position:absolute;top:50%;margin-top:-26px;width:52px;height:52px;border-radius:50%;border:0;background:rgba(255,255,255,.92);box-shadow:0 6px 18px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:5}\n#dkh .dkh-flecha.izq{left:20px}#dkh .dkh-flecha.der{right:20px}\n#dkh .dkh-puntos{position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;gap:10px;z-index:5}\n#dkh .dkh-puntos button{width:10px;height:10px;border-radius:5px;border:0;padding:0;background:rgba(255,255,255,.45);cursor:pointer;transition:width .3s}\n#dkh .dkh-puntos button.on{width:34px;background:#fff}\n#dkh .dkh-vac{background:#5bb6cf url(https://drakofitsuplementos-cyber.github.io/drakofit/ipanema/prediseno/assets/vacaciones-compu.webp) left center/cover no-repeat}\n#dkh .dkh-vt{position:absolute;right:4%;top:0;bottom:0;width:min(47%,700px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;z-index:2}\n#dkh .dkh-vt h2{color:#fff;-webkit-text-stroke:clamp(6px,.6vw,10px) #141414;paint-order:stroke fill;text-shadow:clamp(4px,.45vw,7px) clamp(4px,.45vw,7px) 0 #800020;line-height:.92;letter-spacing:.01em;font-size:clamp(62px,7.4vw,124px)}\n#dkh .dkh-vt h2 small{display:block;font-size:.57em}\n#dkh .dkh-vfe{display:inline-flex;align-items:baseline;gap:.35em;background:#800020;border:4px solid #141414;border-radius:12px;box-shadow:7px 7px 0 #141414;transform:rotate(-3deg);padding:4px 22px 8px;font-family:Oswald,sans-serif;font-weight:700;line-height:1;margin-top:4px}\n#dkh .dkh-vfe span{color:#fff;font-weight:600;font-size:clamp(28px,2.6vw,42px)}\n#dkh .dkh-vfe b{color:#f3cf5a;font-size:clamp(48px,4.6vw,74px)}\n#dkh .dkh-vpi{margin-top:10px;background:#141414;color:#fff;border-radius:999px;padding:10px 22px;font-family:Oswald,sans-serif;font-weight:600;font-size:clamp(14px,1.25vw,19px);letter-spacing:.1em;text-transform:uppercase;white-space:nowrap}\n#dkh .dkh-vpi b{color:#f3cf5a}\n@media (min-width:768px) and (max-width:1199px){#dkh .dkh-vac{background-position:-260px center}#dkh .dkh-vt{width:54%;right:2%}}\n#dkh.claro .dkh-puntos button{background:rgba(20,20,20,.3)}#dkh.claro .dkh-puntos button.on{background:#141414}\n@media (max-width:767px){\n  #dkh{height:auto;min-height:640px}\n  #dkh .dkh-s{display:flex;flex-direction:column}\n  #dkh .dkh-tx{position:relative;left:auto;width:auto;padding:34px 20px 0;gap:14px;align-items:flex-start}\n  #dkh h2{font-size:46px}\n  #dkh p{font-size:16px}\n  #dkh .dkh-btn{padding:14px 24px;font-size:16px}\n  #dkh .dkh-reloj{font-size:22px}\n  #dkh .dkh-art{position:relative;right:auto;top:auto;transform:none;width:300px;max-width:88%;margin:6px auto 0}\n  #dkh .dkh-card.env{display:none}\n  #dkh .dkh-paso{width:96px;font-size:13px}\n  #dkh .dkh-linea{width:14px}\n  #dkh .dkh-chat{position:relative;right:auto;top:auto;width:auto;margin:22px 20px 60px;transform:rotate(-1deg)}\n  #dkh .dkh-msgs{min-height:0;padding:14px;gap:9px}\n  #dkh .dkh-msj{font-size:14px}\n  #dkh .dkh-typ{left:14px}\n  #dkh .dkh-vac{background-image:url(https://drakofitsuplementos-cyber.github.io/drakofit/ipanema/prediseno/assets/vacaciones-cel.webp);background-position:center bottom;min-height:690px}\n  #dkh .dkh-vt{position:relative;right:auto;width:auto;padding:84px 16px 0;gap:16px}\n  #dkh .dkh-vt h2{font-size:64px;-webkit-text-stroke:6px #141414;text-shadow:4px 4px 0 #800020}\n  #dkh .dkh-vfe{border-width:3px;box-shadow:5px 5px 0 #141414;padding:3px 16px 6px}\n  #dkh .dkh-vfe span{font-size:26px}#dkh .dkh-vfe b{font-size:46px}\n  #dkh .dkh-vpi{font-size:12.5px;padding:8px 14px;letter-spacing:.07em}\n  #dkh .dkh-flecha{display:none}\n  #dkh .dkh-s{position:absolute}\n  #dkh .dkh-s.on{position:relative}\n}\n@media (prefers-reduced-motion:reduce){#dkh .dkh-flota,#dkh .dkh-chat,#dkh .dkh-msj.ver,#dkh .dkh-typ i{animation:none!important}#dkh .dkh-s{transition:none}}\n</style>\n<section id=\"dkh\" class=\"claro\" aria-roledescription=\"carrusel\" aria-label=\"Novedades de Drakofit\">\n  <!-- 1 · Despacho -->\n  <!-- 0 · Vacaciones (se saca sola el día de la vuelta: 8/1/2027) -->\n  <div class=\"dkh-s dkh-vac on\" data-claro=\"1\" data-hasta=\"2027-01-08\" aria-label=\"Estamos de vacaciones, volvemos el 8 de enero\">\n    <div class=\"dkh-vt\">\n      <h2><small>Estamos de</small>Vacaciones</h2>\n      <div class=\"dkh-vfe\"><span>VOLVEMOS EL</span><b>8/1</b></div>\n      <div class=\"dkh-vpi\">Reservá ahora • <b>despachamos desde el 8/1</b></div>\n    </div>\n  </div>\n  <div class=\"dkh-s\" data-claro=\"1\" style=\"background:radial-gradient(ellipse 70% 90% at 72% 55%,#fffaf0 0%,#f6e7bd 55%,#ecd391 100%)\" aria-label=\"1 de 3\">\n    <div class=\"dkh-tx\">\n      <span class=\"dkh-pill\" style=\"background:rgba(128,0,32,.1);color:#800020\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" aria-hidden=\"true\"><path d=\"M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.4\"/></svg>CABA y alrededores</span>\n      <h2 class=\"dkh-desp-tit\">Despachamos<br><span class=\"dkh-tag\" style=\"background:#800020;color:#fff\">hoy mismo</span></h2>\n      <p style=\"color:#3b3732\" class=\"dkh-desp-txt\">Pedí antes de las <b>11:00</b> (días hábiles) y tu pedido sale hoy. En CABA llega en 24 hs con moto propia.</p>\n      <div class=\"dkh-fila\">\n        <a class=\"dkh-btn\" href=\"/productos/\" style=\"background:#141414;color:#fff;box-shadow:0 10px 24px rgba(20,20,20,.25)\">Comprar ahora <span aria-hidden=\"true\">→</span></a>\n        <span class=\"dkh-reloj\" aria-live=\"off\"><small>CIERRA<br>EN</small><b data-dkh=\"hh\">00</b>:<b data-dkh=\"mm\">00</b>:<b data-dkh=\"ss\">00</b></span>\n      </div>\n    </div>\n    <div class=\"dkh-art\" aria-hidden=\"true\">\n      <span style=\"position:absolute;inset:6%;border-radius:50%;border:3px solid #c9a227;opacity:.45\"></span>\n      <img class=\"dkh-flota\" src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/body-whey.webp\" alt=\"\" style=\"left:6%;bottom:14%;height:52%;rotate:-7deg\">\n      <img class=\"dkh-flota b\" src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/star-creatina-1kg.webp\" alt=\"\" style=\"right:4%;bottom:14%;height:46%;rotate:7deg\">\n      <img class=\"dkh-flota c\" src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/onefit-whey.webp\" alt=\"\" style=\"left:28%;bottom:10%;height:60%\">\n      <img class=\"dkh-flota b\" src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/star-creatina-300.webp\" alt=\"\" style=\"right:20%;bottom:6%;height:30%;rotate:10deg\">\n      <span class=\"dkh-sello dkh-sello-hoy\" style=\"right:-2%;bottom:30%;width:104px;height:104px;border:4px solid #800020;color:#800020;background:rgba(255,250,240,.7);rotate:-14deg\"><span style=\"font-size:14px;letter-spacing:.12em\">Sale</span><span style=\"font-size:30px\" class=\"dkh-sale\">HOY</span><span style=\"font-size:11px;letter-spacing:.12em\">Drakofit</span></span>\n    </div>\n    <div class=\"dkh-card env\" style=\"right:4%;top:8%;z-index:3\"><i><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.9\" aria-hidden=\"true\"><path d=\"M3 7h11v9H3zM14 10h4l3 3v3h-7\"/><circle cx=\"7\" cy=\"17.5\" r=\"1.8\"/><circle cx=\"17\" cy=\"17.5\" r=\"1.8\"/></svg></i><span><b>Envío gratis</b>CABA desde <b>$80.000</b> · todo el país desde <b>$140.000</b></span></div>\n  </div>\n  <!-- 2 · 15% OFF -->\n  <div class=\"dkh-s\" style=\"background:radial-gradient(ellipse 80% 100% at 75% 50%,#a3122f 0%,#800020 45%,#4a0013 100%);color:#fff\" aria-label=\"2 de 3\">\n    <div class=\"dkh-tx\">\n      <h2 style=\"display:flex;align-items:center;gap:18px;line-height:.85\"><span style=\"font-size:clamp(110px,15vw,210px);color:#e3c562;letter-spacing:-.03em\">15%</span><span style=\"display:flex;flex-direction:column;align-items:flex-start;gap:12px\"><span class=\"dkh-tag\" style=\"background:#fff;color:#800020;font-size:.9em;transform:rotate(-3deg)\">OFF</span><span style=\"font-size:.38em;line-height:1.05\">con transferencia<br><span style=\"color:#e3c562\">&amp; efectivo</span></span></span></h2>\n      <div class=\"dkh-pasos\">\n        <div class=\"dkh-paso on\"><i>1</i>Elegí tus productos</div><span class=\"dkh-linea\"></span>\n        <div class=\"dkh-paso\"><i>2</i>Pagá con transferencia o efectivo</div><span class=\"dkh-linea\"></span>\n        <div class=\"dkh-paso\"><i>3</i>Ahorrás 15% al instante</div>\n      </div>\n      <a class=\"dkh-btn\" href=\"/productos/\" style=\"background:#c9a227;color:#141414;box-shadow:0 10px 24px rgba(0,0,0,.3)\">Ver productos <span aria-hidden=\"true\">→</span></a>\n    </div>\n    <div class=\"dkh-art\" aria-hidden=\"true\">\n      <span style=\"position:absolute;inset:4%;border-radius:50%;background:radial-gradient(circle at 50% 45%,#fff 0%,#f6f1ea 70%);box-shadow:0 30px 80px rgba(0,0,0,.35)\"></span>\n      <img class=\"dkh-flota\" src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/star-creatina-1kg.webp\" alt=\"\" style=\"left:16%;bottom:24%;height:44%\">\n      <img class=\"dkh-flota b\" src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/star-whey-2lb.webp\" alt=\"\" style=\"right:14%;bottom:22%;height:60%\">\n      <span class=\"dkh-sello\" style=\"right:0;top:2%;width:130px;height:130px;background:#141414;color:#e3c562;box-shadow:0 10px 30px rgba(0,0,0,.35);rotate:8deg\"><span style=\"font-size:16px;letter-spacing:.1em\">Ahorrás</span><span style=\"font-size:46px\">15%</span></span>\n    </div>\n  </div>\n  <!-- 3 · Asesoramiento -->\n  <div class=\"dkh-s\" data-chat=\"1\" style=\"background:radial-gradient(ellipse 55% 80% at 74% 50%,#4a0013 0%,#1d1010 55%,#141414 100%);color:#fff\" aria-label=\"3 de 3\">\n    <div class=\"dkh-tx\">\n      <span class=\"dkh-pill\" style=\"background:rgba(255,255,255,.1)\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#e3c562\" stroke-width=\"2.2\" aria-hidden=\"true\"><path d=\"M5 8h14l-1.2 12H6.2z\"/><path d=\"M9 8V6a3 3 0 016 0v2\"/></svg>Tienda online · envíos a todo el país</span>\n      <h2>Te asesoramos<br><span class=\"dkh-tag\" style=\"background:#c9a227;color:#141414\">por chat</span></h2>\n      <p style=\"color:#d6cfc4\">¿No sabés qué tomar? Escribinos y te recomendamos lo ideal para tu objetivo. De persona a persona, sin vueltas.</p>\n      <a class=\"dkh-btn\" href=\"https://wa.me/5491176387287?text=Hola!%20Quiero%20que%20me%20asesoren\" target=\"_blank\" rel=\"noopener\" style=\"background:#c9a227;color:#141414\">Escribinos por WhatsApp <span aria-hidden=\"true\">→</span></a>\n    </div>\n    <div class=\"dkh-chat\" aria-hidden=\"true\">\n      <header><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/logo-wsp.webp\" alt=\"\"><span style=\"display:flex;flex-direction:column;line-height:1.2\"><b style=\"font-size:17px\">Drakofit</b><span class=\"dkh-est\" style=\"font-size:13px;color:#f1d9de\">● en línea</span></span></header>\n      <div class=\"dkh-msgs\">\n        <div class=\"dkh-msj yo\">¡Hola! Quiero ganar masa muscular, ¿qué me recomiendan?</div>\n        <div class=\"dkh-msj el\">¡Hola! Para arrancar te recomendamos proteína + creatina. Mirá esta opción:</div>\n        <div class=\"dkh-msj el\" style=\"display:flex;align-items:center;gap:12px\"><span style=\"width:76px;height:76px;border-radius:12px;background:#f6f4f1;display:flex;align-items:center;justify-content:center;flex:none\"><img src=\"https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/star-whey-2lb.webp\" alt=\"\" style=\"height:62px\"></span><span><b>Whey Protein + Creatina</b><br><span style=\"display:inline-block;margin-top:6px;background:#800020;color:#fff;font-weight:700;font-size:13px;padding:5px 12px;border-radius:999px\">Ver productos</span></span></div>\n        <div class=\"dkh-msj yo\">¡Genial, me lo llevo!</div>\n        <div class=\"dkh-typ\" aria-hidden=\"true\"><i></i><i></i><i></i></div>\n      </div>\n    </div>\n  </div>\n  <button type=\"button\" class=\"dkh-flecha izq\" aria-label=\"Imagen anterior\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141414\" stroke-width=\"2.4\" aria-hidden=\"true\"><path d=\"M15 18l-6-6 6-6\"/></svg></button>\n  <button type=\"button\" class=\"dkh-flecha der\" aria-label=\"Imagen siguiente\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141414\" stroke-width=\"2.4\" aria-hidden=\"true\"><path d=\"M9 18l6-6-6-6\"/></svg></button>\n  <div class=\"dkh-puntos\"><button type=\"button\" class=\"on\"></button><button type=\"button\"></button><button type=\"button\"></button><button type=\"button\"></button></div>\n</section>\n<script>\n(function(){\n  var r=document.getElementById('dkh'); if(!r||r.dataset.ok) return; r.dataset.ok=1;\n  // slides con fecha de vencimiento (data-hasta, hora Argentina): se sacan solos\n  var hoyAR=new Date().toLocaleDateString('en-CA',{timeZone:'America/Argentina/Buenos_Aires'});\n  [].forEach.call(r.querySelectorAll('.dkh-s[data-hasta]'),function(s){ if(hoyAR>=s.dataset.hasta) s.remove(); });\n  var S=r.querySelectorAll('.dkh-s'), PB=r.querySelector('.dkh-puntos'), idx=0, t=0, pausa=false, tc=[];\n  while(PB.children.length>S.length) PB.lastElementChild.remove();\n  var P=PB.querySelectorAll('button');\n  P.forEach(function(p,k){p.setAttribute('aria-label','Ir a la imagen '+(k+1));});\n  S.forEach(function(s,k){ if(!s.dataset.hasta) s.setAttribute('aria-label',(k+1)+' de '+S.length); });\n  function esChat(){ return !!S[idx].dataset.chat; }\n  function ir(i){ idx=(i+S.length)%S.length; t=0;\n    S.forEach(function(s,k){s.classList.toggle('on',k===idx);});\n    P.forEach(function(p,k){p.classList.toggle('on',k===idx);});\n    r.classList.toggle('claro',!!S[idx].dataset.claro);\n    if(esChat()) chat(); else { tc.forEach(clearTimeout); tc=[]; } }\n  ir(0);\n  P.forEach(function(p,k){p.addEventListener('click',function(){ir(k);});});\n  r.querySelector('.izq').addEventListener('click',function(){ir(idx-1);});\n  r.querySelector('.der').addEventListener('click',function(){ir(idx+1);});\n  var x0=null; r.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});\n  r.addEventListener('touchend',function(e){ if(x0===null) return; var d=e.changedTouches[0].clientX-x0; if(Math.abs(d)>45) ir(idx+(d<0?1:-1)); x0=null; });\n  var M=r.querySelectorAll('.dkh-msj');\n  var TY=r.querySelector('.dkh-typ'), EST=r.querySelector('.dkh-est');\n  function escribe(k,on){ if(on){ TY.style.top=M[k].offsetTop+'px'; TY.classList.add('ver'); EST.textContent='escribiendo…'; } else { TY.classList.remove('ver'); EST.textContent='● en línea'; } }\n  /* chat animado: mensaje del cliente, \"escribiendo…\", respuesta, producto, cierre; se repite mientras se ve */\n  function chat(){ tc.forEach(clearTimeout); tc=[]; M.forEach(function(m){m.classList.remove('ver');}); escribe(0,false);\n    var paso=[[150,function(){M[0].classList.add('ver');}],[550,function(){escribe(1,true);}],[1400,function(){escribe(1,false);M[1].classList.add('ver');}],\n      [1700,function(){escribe(2,true);}],[2500,function(){escribe(2,false);M[2].classList.add('ver');}],[3200,function(){M[3].classList.add('ver');}]];\n    paso.forEach(function(x){ tc.push(setTimeout(x[1],x[0])); }); }\n  // pasos del 15%\n  var PS=r.querySelectorAll('.dkh-paso'), ps=0;\n  // reloj de despacho: hora Argentina, corte 11:00 de lunes a viernes\n  function ar(){ return new Date(new Date().toLocaleString('en-US',{timeZone:'America/Argentina/Buenos_Aires'})); }\n  function dd(n){return (n<10?'0':'')+n;}\n  var tit=r.querySelector('.dkh-desp-tit'), txt=r.querySelector('.dkh-desp-txt'), reloj=r.querySelector('.dkh-reloj'), sale=r.querySelector('.dkh-sale');\n  function despacho(){\n    if(window.drkVac&&drkVac()){\n      reloj.style.display='none';\n      if(tit.dataset.m!=='vac'){ tit.dataset.m='vac'; tit.innerHTML='Reservá hoy,<br><span class=\"dkh-tag\" style=\"background:#800020;color:#fff\">sale el '+drkVacDatos.CORTO+'</span>';\n        txt.innerHTML='Estamos de vacaciones. Reservá ahora y despachamos los pedidos desde <b>'+drkVacDatos.DIA+'</b>.';\n        sale.textContent=drkVacDatos.CORTO; sale.style.fontSize='';\n        r.querySelector('.dkh-fila .dkh-btn').firstChild.nodeValue='Reservar ahora '; }\n      return;\n    }\n    var a=ar(), d=a.getDay(), h=a.getHours();\n    var habil=d>=1&&d<=5;\n    if(habil&&h<11){\n      var rest=(11-h)*3600-a.getMinutes()*60-a.getSeconds();\n      r.querySelector('[data-dkh=hh]').textContent=dd(Math.floor(rest/3600));\n      r.querySelector('[data-dkh=mm]').textContent=dd(Math.floor(rest%3600/60));\n      r.querySelector('[data-dkh=ss]').textContent=dd(rest%60);\n      if(reloj.style.display) { reloj.style.display=''; }\n      if(tit.dataset.m!=='hoy'){ tit.dataset.m='hoy'; tit.innerHTML='Despachamos<br><span class=\"dkh-tag\" style=\"background:#800020;color:#fff\">hoy mismo</span>'; sale.textContent='HOY'; }\n    } else {\n      var prox=(d===5||d===6||(d===0))?'el lunes':'mañana';\n      reloj.style.display='none';\n      if(tit.dataset.m!==prox){ tit.dataset.m=prox; tit.innerHTML='Pedí hoy,<br><span class=\"dkh-tag\" style=\"background:#800020;color:#fff\">sale '+prox+'</span>';\n        txt.innerHTML='Despachamos de lunes a viernes: pedí antes de las <b>11:00</b> y sale el mismo día. En CABA llega en 24 hs con moto propia.';\n        sale.textContent=prox==='mañana'?'MAÑANA':'LUNES'; sale.style.fontSize=prox==='mañana'?'20px':'26px'; }\n    }\n  }\n  despacho();\n  setInterval(function(){\n    despacho();\n    ps=(ps+1)%3; PS.forEach(function(p,k){p.classList.toggle('on',k===ps);});\n    if(!pausa){ t++; if(t>=5) ir(idx+1); }\n  },1000);\n})();\n</script>\n", "resenas": "<style>\n#dkr{text-align:left;font-family:Inter,system-ui,sans-serif;color:#141414;background:#f6f4f1}\n#dkr *{box-sizing:border-box}\n#dkr .dkr-cab{max-width:1280px;margin:0 auto;padding:48px 24px 22px;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\n#dkr .dkr-tit{display:flex;align-items:center;gap:14px}\n#dkr .dkr-ico{width:52px;height:52px;border-radius:14px;background:#fff;box-shadow:0 2px 8px rgba(20,20,20,.08);display:flex;align-items:center;justify-content:center}\n#dkr h2{margin:0;font-family:Oswald,sans-serif;font-weight:600;font-size:30px;line-height:1.1;text-transform:uppercase}\n#dkr .dkr-nota{display:flex;align-items:center;gap:8px;color:#4f4a44}\n#dkr .dkr-nota b{color:#141414;font-size:17px}\n#dkr .dkr-st{color:#f4b400;letter-spacing:2px}\n#dkr .dkr-bt{display:flex;gap:10px;flex-wrap:wrap}\n#dkr .dkr-bt a{height:42px;padding:0 18px;border-radius:999px;font-weight:600;font-size:14px;text-decoration:none;display:flex;align-items:center}\n#dkr .dkr-vent{overflow:hidden;padding:0 0 52px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}\n#dkr .dkr-cinta{display:flex;align-items:flex-start;gap:16px;width:max-content;padding:4px 0 8px;animation:dkrCinta 70s linear infinite}\n#dkr .dkr-cinta:hover{animation-play-state:paused}\n@keyframes dkrCinta{from{transform:translateX(-50%)}to{transform:translateX(0)}}\n#dkr figure{flex:none;width:320px;margin:0;background:#fff;border-radius:16px;padding:20px 22px;display:flex;flex-direction:column;gap:10px;box-shadow:0 2px 10px rgba(20,20,20,.05)}\n#dkr .dkr-quien{display:flex;align-items:center;gap:10px}\n#dkr .dkr-av{width:38px;height:38px;border-radius:50%;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}\n#dkr .dkr-quien span{display:flex;flex-direction:column;line-height:1.25;min-width:0}\n#dkr .dkr-quien b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#dkr .dkr-quien small{font-size:12px;color:#8a847c}\n#dkr blockquote{margin:0;font-size:15px;line-height:1.45}\n@media (max-width:767px){#dkr{background:#fff}#dkr .dkr-cab{padding:30px 16px 12px;flex-wrap:nowrap;align-items:center}#dkr .dkr-ico{display:none}#dkr h2{font-size:21px}#dkr .dkr-nota{font-size:12.5px;gap:5px}#dkr .dkr-nota b{font-size:12.5px}#dkr .dkr-st{letter-spacing:1px}#dkr .dkr-bt a{height:36px;padding:0 14px;font-size:12.5px;white-space:nowrap}#dkr .dkr-bt a+a{display:none}#dkr .dkr-vent{padding:0 0 20px;-webkit-mask-image:none;mask-image:none}#dkr .dkr-cinta{gap:10px;padding:4px 16px 8px}#dkr figure{width:240px;padding:14px;gap:6px;border:1px solid #ece6df;box-shadow:none}#dkr .dkr-av{width:30px;height:30px;font-size:13px}#dkr .dkr-quien b{font-size:13px}#dkr .dkr-quien small{display:none}#dkr blockquote{font-size:13px;line-height:1.4}}\n@media (prefers-reduced-motion:reduce){#dkr .dkr-cinta{animation:none}#dkr .dkr-vent{overflow-x:auto}}\n</style>\n<section id=\"dkr\" aria-labelledby=\"dkr-t\">\n  <div class=\"dkr-cab\">\n    <div class=\"dkr-tit\">\n      <span class=\"dkr-ico\"><svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 2C7.9 2 4.5 5.4 4.5 9.5c0 5 7.5 12.5 7.5 12.5s7.5-7.5 7.5-12.5C19.5 5.4 16.1 2 12 2z\" fill=\"#EA4335\"/><circle cx=\"12\" cy=\"9.5\" r=\"3\" fill=\"#fff\"/></svg></span>\n      <div><h2 id=\"dkr-t\">Google Maps</h2><span class=\"dkr-nota\"><b data-dkr=\"prom\">5,0</b><span class=\"dkr-st\" aria-hidden=\"true\">★★★★★</span><span data-dkr=\"tot\">42 reseñas</span></span></div>\n    </div>\n    <div class=\"dkr-bt\">\n      <a href=\"https://g.page/r/CfDn_0LoaXYvEBM/review\" target=\"_blank\" rel=\"noopener\" style=\"border:1.5px solid #141414;color:#141414\">Dejá tu reseña</a>\n      <a href=\"https://maps.google.com/?cid=3420037413311866864\" target=\"_blank\" rel=\"noopener\" style=\"background:#800020;color:#fff\">Ver en Google Maps</a>\n    </div>\n  </div>\n  <div class=\"dkr-vent\"><div class=\"dkr-cinta\" role=\"list\"></div></div>\n</section>\n<script>\n(function(){\n  var r=document.getElementById('dkr'); if(!r||r.dataset.ok) return; r.dataset.ok=1;\n  var BASE=[{\"n\": \"Carlos Luis\", \"t\": \"Excelente precio y calidad\", \"s\": 5}, {\"n\": \"Milagros Zaira\", \"t\": \"Buenisima la atencion y los precios!! Superrr recomendable 😊\", \"s\": 5}, {\"n\": \"Sebastian Guzzo\", \"t\": \"Buena calidad de productos\", \"s\": 5}, {\"n\": \"Freyder González Orellana\", \"t\": \"Excelente vendedor y producto\", \"s\": 5}, {\"n\": \"Matias Loprieno\", \"t\": \"Le compré un producto para fitness,o sea creatina es muy buen producto y aún precio,súper accesible, recomendable y muy buen trato!!!!\", \"s\": 5}, {\"n\": \"Sofia Macri\", \"t\": \"Productos de calidad y los mejores precios. La atención de los chicos impecable, pude comprar y retirar en el día\", \"s\": 4}, {\"n\": \"lucas silva\", \"t\": \"Genial 👌 Puntualidad Precio producto 🙌\", \"s\": 5}, {\"n\": \"Leonardo Podworny\", \"t\": \"Buenos precios, excelente atencion y disponibilidad!\", \"s\": 5}, {\"n\": \"Vailife Wellness TV\", \"t\": \"Buen precio, responsable y amable!!! Lo recomiendo!!!\", \"s\": 5}, {\"n\": \"Emiliano Lescano\", \"t\": \"Excelente producto y atención. Muy recomendable 💯\", \"s\": 5}, {\"n\": \"Federico Guzmán\", \"t\": \"Exelente puntual .\", \"s\": 5}, {\"n\": \"Tu Óptica\", \"t\": \"Unos capos , buenos precios , excelente atención y rapidez\", \"s\": 5}];\n  var C=['#800020','#c9a227','#141414','#4285F4','#34A853','#5c0017'];\n  function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML;}\n  function pintar(lista){\n    var h=lista.map(function(x,k){var s=Math.max(1,Math.min(5,x.s||5));\n      return '<figure role=\"listitem\"><div class=\"dkr-quien\"><span class=\"dkr-av\" style=\"background:'+C[k%C.length]+'\">'+esc((x.n||'?').trim().charAt(0).toUpperCase())+'</span><span><b>'+esc(x.n)+'</b><small>Reseña en Google Maps</small></span></div><span class=\"dkr-st\" aria-label=\"'+s+' estrellas\">'+'★★★★★'.slice(0,s)+'</span><blockquote>“'+esc(x.t)+'”</blockquote></figure>';}).join('');\n    r.querySelector('.dkr-cinta').innerHTML=h+h.replace(/role=\"listitem\"/g,'aria-hidden=\"true\"');\n  }\n  pintar(BASE);\n  fetch('https://raw.githubusercontent.com/drakofitsuplementos-cyber/drakofit/main/resenas-google.json',{cache:'no-store'})\n    .then(function(x){return x.json();}).then(function(d){\n      var l=(d.reviews||[]).filter(function(x){return x.t;}).slice(0,12);\n      if(l.length>=4) pintar(l);\n      if(d.promedio) r.querySelector('[data-dkr=prom]').textContent=String(d.promedio.toFixed(1)).replace('.',',');\n      if(d.total) r.querySelector('[data-dkr=tot]').textContent=d.total+' reseñas';\n    }).catch(function(){});\n})();\n</script>\n"};
  function llenar() {
    document.querySelectorAll('[data-drk]').forEach(function (slot) {
      if (slot.dataset.drkOk) return; var h = B[slot.getAttribute('data-drk')]; if (!h) return;
      slot.dataset.drkOk = 1; slot.style.minHeight = '';
      var t = document.createElement('div'); t.innerHTML = h;
      var sc = [].slice.call(t.querySelectorAll('script')); sc.forEach(function (s) { s.remove(); });
      while (t.firstChild) slot.appendChild(t.firstChild);
      sc.forEach(function (s) { var n = document.createElement('script'); n.textContent = s.textContent; slot.appendChild(n); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', llenar); else llenar();
})();

/* Drakofit · adornos de Navidad del INICIO. Capa por encima: no modifica nada del diseño y se saca sola.
   Desde ahora hasta el 6/1/2027 inclusive (hora Argentina). Para sacarlos antes: cambiar HASTA.
   Guirnalda bajo el menú, gorrito en el logo, nieve todo el tiempo en la pantalla, guirnalditas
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

  /* versión larga para compu: dos ondas, tres medias en cada una */
  var CL = 'M4 7Q87 35 170 7Q253 35 336 7';
  function lazo(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')" stroke="#4a0013" stroke-width=".9"><path d="M0 0C7-8 14-6 13 0S6 6 0 0ZM0 0C-7-8-14-6-13 0S-6 6 0 0Z" fill="#a3122f"/><path d="M-1 1l-6 11 5-2ZM1 1l6 11-5-2Z" fill="#a3122f"/><circle r="3.200" fill="#e3c562"/></g>';
  }
  var LARGA = '<svg class="nv-med nv-larga" viewBox="0 0 340 62" aria-hidden="true"><g fill="none"><path d="' + CL + '" stroke="#173f27" stroke-width="3"/>' +
    '<path d="' + CL + '" stroke="#1f5b36" stroke-width="9" stroke-dasharray="1.600 2"/><path d="' + CL + '" stroke="#3b9159" stroke-width="5.500" stroke-dasharray="1.200 3"/></g>' +
    [[38, 7, '#c8102e'], [87, -3, '#1f6f3f'], [136, -8, '#800020'], [204, 8, '#1f6f3f'], [253, 3, '#c8102e'], [302, -7, '#1f6f3f']].map(function (m) {
      var t = ((m[0] - 4) % 166) / 166; return media(m[0], (7 + 56 * t * (1 - t)).toFixed(1), m[1], m[2], '#e3c562');
    }).join('') +
    '<g stroke="#141414" stroke-width=".7">' + [[20, 0], [62, 1], [112, 0], [153, 1], [187, 1], [229, 0], [278, 1], [320, 0]].map(function (l) {
      var t = ((l[0] - 4) % 166) / 166; return '<circle cx="' + l[0] + '" cy="' + (9 + 56 * t * (1 - t)).toFixed(1) + '" r="3.200" fill="' + (l[1] ? '#ff5a5f' : '#ffd766') + '"/>';
    }).join('') + '</g>' + lazo(170, 7) + lazo(12, 8) + lazo(328, 8) + '</svg>';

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
    /* nieve en toda la pantalla: por encima del contenido, por debajo de WhatsApp (100), menú (1000) y carrito */
    '.nv-nieve{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;z-index:90;pointer-events:none}',
    /* el margen negativo hace que las medias no agranden el título ni muevan lo de abajo */
    '.nv-med{display:inline-block;width:96px;height:62px;vertical-align:middle;margin:-16px 0 -20px 16px;pointer-events:none;overflow:visible}',
    '.nv-med.izq{margin:-16px 16px -20px 0;transform:scaleX(-1)}',
    '#dkm-h .nv-med,#dko-t .nv-med{position:relative;top:-13px}',
    '@media (max-width:767px){.nv-med{width:52px;height:34px;margin:-8px 0 -8px 6px}.nv-med.izq{margin:-8px 6px -8px 0}#dkm-h .nv-med{top:-3px}#dko-t .nv-med{top:-3px;width:10vw;height:auto;margin:-6px 0 -6px 2px}#dko-t .nv-med.izq{margin:-6px 2px -6px 0}}',
    '.nv-tit{white-space:nowrap}.nv-med.nv-larga{display:none}',
    '@media (min-width:992px){.nv-med{display:none}.nv-med.nv-larga{display:inline-block;width:250px;height:46px;margin:-8px 0 -12px 18px}.nv-med.nv-larga.izq{margin:-8px 18px -12px 0}#dkm-h .nv-larga,#dko-t .nv-larga{top:-6px}}',
    '@media (min-width:1200px){.nv-med.nv-larga{width:340px;height:62px;margin:-16px 0 -20px 22px}.nv-med.nv-larga.izq{margin:-16px 22px -20px 0}#dkm-h .nv-larga,#dko-t .nv-larga{top:-13px}}',
    '@media (max-width:355px){#dko-t .nv-med{display:none}}',
    '@media (prefers-reduced-motion:reduce){.nv-l{animation:none;opacity:.35}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function nodo(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; }
  /* nieva siempre, en toda la pantalla del inicio. Copos ya dibujados y 30 cuadros por segundo para no gastar batería;
     con la pestaña en segundo plano el navegador la frena solo. */
  function nieve() {
    if (quieto || document.querySelector('.nv-nieve')) return;
    var c = document.createElement('canvas'); c.className = 'nv-nieve'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    var x = c.getContext('2d'), E = Math.min(2, window.devicePixelRatio || 1), W, H, F = [], ant = 0;
    /* copo de seis puntas: halo blanco (se ve en fondos oscuros) y trazo celeste (se ve en fondo blanco) */
    var copo = document.createElement('canvas'); copo.width = copo.height = 64;
    var k = copo.getContext('2d'); k.translate(32, 32); k.lineCap = 'round';
    [['rgba(255,255,255,.95)', 9], ['#a3c4dc', 4]].forEach(function (z) {
      k.strokeStyle = z[0]; k.lineWidth = z[1];
      for (var a = 0; a < 6; a++) { k.beginPath(); k.moveTo(0, 0); k.lineTo(0, -26); k.moveTo(-8, -23); k.lineTo(0, -15); k.lineTo(8, -23); k.stroke(); k.rotate(Math.PI / 3); }
    });
    function medir() {
      if (W === c.clientWidth && Math.abs(H - c.clientHeight) < 130) return;
      W = c.clientWidth; H = c.clientHeight; c.width = W * E; c.height = H * E;
      var n = W < 768 ? 26 : W < 1200 ? 45 : 65; F.length = Math.min(F.length, n);
      while (F.length < n) F.push({ x: Math.random() * W, y: Math.random() * H - H, r: 4 + Math.random() * 4.5, v: 35 + Math.random() * 45, f: Math.random() * 6 });
    }
    medir(); addEventListener('resize', medir);
    requestAnimationFrame(function paso(t) {
      requestAnimationFrame(paso); if (t - ant < 30) return;
      var dt = Math.min(.05, (t - ant) / 1000); ant = t; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
      F.forEach(function (p) {
        p.y += p.v * dt; if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
        var a = t / 2600 + p.f, co = Math.cos(a) * E, se = Math.sin(a) * E;
        x.setTransform(co, se, -se, co, (p.x + Math.sin(t / 1400 + p.f) * 14) * E, p.y * E); x.drawImage(copo, -p.r, -p.r, p.r * 2, p.r * 2);
      });
    });
  }

  function poner() {
    var d = document.getElementById('dkh');
    if (d && !d.dataset.nv) {
      d.dataset.nv = 1;
      var g = document.createElement('div'); g.className = 'nv-guir'; g.setAttribute('aria-hidden', 'true');
      g.innerHTML = guirnalda(Math.max(innerWidth, screen.width || 0)); d.appendChild(g); nieve();
    }
    [].forEach.call(document.querySelectorAll('#dkH .dkh-logo'), function (l) { if (!l.querySelector('.nv-gorro')) l.appendChild(nodo(GORRO)); });
    [].forEach.call(document.querySelectorAll('.heading-block#ns-block-heading, #dkm-h, #dko-t'), function (h) {
      if (h.dataset.nv || !h.textContent.trim()) return; h.dataset.nv = 1;
      h.classList.add('nv-tit'); if (h.childNodes.length === 1 && h.firstChild.nodeType === 3) h.firstChild.nodeValue = h.textContent.trim();
      [MEDIAS, LARGA].forEach(function (m) { var i = nodo(m); i.classList.add('izq'); h.insertBefore(i, h.firstChild); h.appendChild(nodo(m)); });
    });
  }
  function ini() { poner(); [400, 1200, 2500, 5000].forEach(function (t) { setTimeout(poner, t); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();

/* Drakofit · diseño del tablero aplicado sobre las partes fijas de Ipanema.
   Ipanema no deja cambiar el HTML del encabezado, las tarjetas ni las categorías,
   así que este archivo las reemplaza o las re-estiliza desde el navegador:
   1) Encabezado del diseño (franja con reloj, logo, Calculá tu envío, Instagram, Dónde estamos,
      menú con Categorías · Marcas · Objetivos). Los botones usan el carrito y la búsqueda reales.
   2) Beneficios en grilla (2 x 2 en celular, 4 en compu).
   3) Categorías con foto (tarjetas bordó).
   4) Tarjetas de producto como el diseño (foto entera, % OFF, precio con transferencia en verde,
      3 cuotas, botón "Agregar al carrito"). */
(function () {
  if (window.__drkDis) return; window.__drkDis = 1;
  var REPO = 'https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@';
  var LOGO = REPO + 'f6ac71ef6ac870a1a38950b50d9a2ef2e8f01b1d/ipanema/prediseno/logo-blanco-dragon-suave.png';
  var CAT = REPO + '9bc59c0de3b7d33a3cdcecc6d8c11acac94dbae4/ipanema/prediseno/recortes/categorias/';
  var WSP = '5491176387287';
  var MAPS = 'https://maps.google.com/?cid=3420037413311866864';
  var IG = 'https://www.instagram.com/drakofitsuplementos/';
  var VAC = !!(window.drkVac && drkVac()), VD = window.drkVacDatos || {};
  var HORARIO = VAC ? 'De vacaciones · volvemos ' + VD.DIA : 'Lun a vie 9 a 17:30 · sáb y dom 9 a 20';
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

  /* ---------- fuentes ---------- */
  if (!document.querySelector('link[href*="family=Oswald"]')) {
    var lf = document.createElement('link'); lf.rel = 'stylesheet';
    lf.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap';
    document.head.appendChild(lf);
  }

  /* ---------- íconos ---------- */
  function ic(d, w, col, sw) {
    return '<svg width="' + (w || 20) + '" height="' + (w || 20) + '" viewBox="0 0 24 24" fill="none" stroke="' + (col || 'currentColor') +
      '" stroke-width="' + (sw || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  }
  var P = {
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    lupa: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    bolsa: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
    camion: '<path d="M2 7h11v9H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.4"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/>',
    flecha: '<path d="M9 5l7 7-7 7"/>',
    abajo: '<path d="M6 9l6 6 6-6"/>',
    cruz: '<path d="M6 6l12 12M18 6L6 18"/>',
    reloj: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
    regalo: '<rect x="3" y="8" width="18" height="13" rx="1.5"/><path d="M3 12h18M12 8v13M12 8S10.5 3 8 3.5 7 8 12 8zM12 8s1.5-5 4-4.5S17 8 12 8z"/>',
    local: '<path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/>',
    escudo: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    tarjeta: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    banco: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    wsp: '<path d="M20 11.5a8.5 8.5 0 01-12.6 7.4L3 20l1.2-4.3A8.5 8.5 0 1120 11.5z"/><path d="M8.5 9c.3 2.6 3 5.3 6 6l1.3-1.4-2-1-1 .8c-1-.4-2.1-1.5-2.6-2.6l.8-1-1-2z"/>'
  };

  /* ---------- hora Argentina y despacho ---------- */
  function ahoraAR() {
    var a = new Date(Date.now() - 3 * 3600e3);
    return { d: a.getUTCDay(), h: a.getUTCHours(), m: a.getUTCMinutes(), s: a.getUTCSeconds() };
  }
  function proxHabil(d) { var x = (d + 1) % 7; while (x === 0 || x === 6) x = (x + 1) % 7; return x; }
  function despacho() {
    var t = ahoraAR(), antes = t.d >= 1 && t.d <= 5 && t.h < 11;
    var falta = antes ? 11 * 3600 - (t.h * 3600 + t.m * 60 + t.s) : 0;
    var p = proxHabil(t.d), txt = p === (t.d + 1) % 7 ? 'mañana' : 'el ' + DIAS[p];
    return { antes: antes, falta: falta, prox: txt };
  }
  function dos(x) { return (x < 10 ? '0' : '') + x; }

  /* ---------- zona por código postal ---------- */
  function leerCP() { try { return localStorage.getItem('dkCP') || ''; } catch (e) { return ''; } }
  function guardarCP(v) { try { if (v) localStorage.setItem('dkCP', v); else localStorage.removeItem('dkCP'); } catch (e) { } }
  function zonaDe(cp) { if (!cp) return null; var n = +cp; return n >= 1000 && n <= 1499 ? 'caba' : 'pais'; }

  var CATS = [['Proteínas', 'proteinas'], ['Creatinas', 'creatinas'], ['Pre-entrenos', 'pre-entrenos'], ['Aminoácidos', 'aminoacidos'],
    ['Ganadores de peso', 'ganadores-de-peso'], ['Colágenos', 'colagenos'], ['Magnesios', 'magnesios'], ['Vitaminas y minerales', 'vitaminas-y-minerales'],
    ['Omega 3', 'omega-3'], ['Energía y carbohidratos', 'energia-y-carbohidratos'], ['Salud y definición', 'salud-y-definicion'],
    ['Barritas proteicas', 'barritas-proteicas'], ['Accesorios', 'accesorios'], ['Combos y promos', 'combos-y-promos'], ['Optimum Nutrition', 'optimum-nutrition']];
  var MEGA = [['Rendimiento', [['Proteínas', 'proteinas'], ['Creatinas', 'creatinas'], ['Pre-entrenos', 'pre-entrenos'], ['Aminoácidos', 'aminoacidos'], ['Ganadores de peso', 'ganadores-de-peso']]],
    ['Salud y bienestar', [['Colágenos', 'colagenos'], ['Magnesios', 'magnesios'], ['Vitaminas y minerales', 'vitaminas-y-minerales'], ['Omega 3', 'omega-3'], ['Salud y definición', 'salud-y-definicion']]],
    ['Más', [['Energía y carbohidratos', 'energia-y-carbohidratos'], ['Barritas proteicas', 'barritas-proteicas'], ['Accesorios', 'accesorios'], ['Optimum Nutrition', 'optimum-nutrition']]]];
  var MARCAS = [['ENA', 'ENA'], ['Star Nutrition', 'Star Nutrition'], ['Gold Nutrition', 'Gold Nutrition'], ['One Fit', 'One Fit'],
    ['Body Advance', 'Body Advance'], ['Gentech', 'Gentech'], ['Optimum Nutrition', 'Optimum'], ['BSN', 'BSN']];
  var OBJ = [['01', 'Ganar músculo', 'proteinas'], ['02', 'Fuerza y rendimiento', 'creatinas'], ['03', 'Energía para entrenar', 'pre-entrenos'],
    ['04', 'Recuperarte mejor', 'aminoacidos'], ['05', 'Subir de peso', 'ganadores-de-peso'], ['06', 'Bienestar diario', 'vitaminas-y-minerales']];
  var LINKS = [['Combos y promos', '/combos-y-promos/', 1], ['Solicitar stock', '/solicitar-stock1/'], ['Quiénes somos', '/quienes-somos/'], ['Guías', '/blog/'],
    ['Política de devolución', '/politica-de-devolucion/'], ['Contacto', '/contacto/']];

  /* ======================= CSS ======================= */
  var F = 'Oswald,"Arial Narrow",sans-serif', I = 'Inter,system-ui,sans-serif';
  var css = [
    /* esconder el encabezado original (sigue funcionando por detrás: carrito, menú, búsqueda) */
    'html.dkh .js-navigation-bar,html.dkh .js-head-main>.head-row,html.dkh .js-head-main>.nav-desktop-container{display:none!important}',
    'html.dkh .js-head-main{padding:0!important;background:#800020!important}',
    '#dkH{position:relative;z-index:40;font-family:' + I + ';font-size:14px;color:#fff;line-height:1.3;text-align:left}',
    '#dkH a{color:inherit;text-decoration:none}#dkH button{font:inherit;color:inherit;cursor:pointer}',
    '#dkH svg{display:block}',
    /* franja */
    '.dkh-fr{height:30px;background:#141414;position:relative;overflow:hidden;font-family:' + F + ';font-size:12.5px;letter-spacing:.04em;text-transform:uppercase;color:#f1ede6}',
    '.dkh-an{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;animation:dkhIn .45s ease-out}',
    '.dkh-an b{font-weight:600}',
    '@keyframes dkhIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '.dkh-dig{display:inline-flex;gap:2px;align-items:center;font-variant-numeric:tabular-nums}',
    '.dkh-dig i{font-style:normal;background:#c9a227;color:#141414;font-weight:700;border-radius:4px;padding:0 5px}',
    '.dkh-bar{position:absolute;left:0;bottom:0;height:2px;background:linear-gradient(90deg,#c9a227,#e3c562);transition:width .25s linear}',
    '.dkh-pts{position:absolute;right:40px;top:50%;transform:translateY(-50%);display:none;gap:5px}',
    '.dkh-pts i{display:block;height:4px;border-radius:2px;background:rgba(255,255,255,.3);width:6px;transition:width .3s}.dkh-pts i.on{width:18px;background:#e3c562}',
    /* barra principal celular */
    '.dkh-bp{height:58px;background:#800020;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 8px}',
    '.dkh-ib{width:42px;height:44px;border:0;background:none;display:flex;align-items:center;justify-content:center;padding:0;position:relative}',
    '.dkh-logo img{height:42px;width:auto;display:block}',
    '.dkh-l,.dkh-r{display:flex;align-items:center}.dkh-r{justify-content:flex-end}',
    '.dkh-badge{position:absolute;top:5px;right:3px;background:#c9a227;color:#141414;font-size:10.5px;font-weight:700;min-width:17px;height:17px;border-radius:9px;display:flex;align-items:center;justify-content:center;border:2px solid #800020;box-sizing:content-box;padding:0 2px}',
    '.dkh-badge[data-n="0"]{display:none}',
    /* fila calculá tu envío */
    '.dkh-zr{display:flex;background:#5c0017}',
    '.dkh-zb{flex:1;min-width:0;height:38px;border:0;background:#5c0017;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-size:12.5px}',
    '.dkh-zb>span{display:flex;align-items:center;gap:7px;white-space:nowrap;overflow:hidden}',
    '.dkh-zb .dkh-z2{color:rgba(255,255,255,.7)}.dkh-zb.ok .dkh-z2{color:#e3c562}',
    '.dkh-zi{display:flex;align-items:center;justify-content:center;width:44px;height:38px;flex:none;border-left:1px solid rgba(255,255,255,.14)}',
    /* compu */
    '.dkh-c{display:none}',
    '@media (min-width:992px){',
    ' .dkh-m{display:none!important}.dkh-c{display:block}',
    ' .dkh-fr{height:40px;font-size:15px}.dkh-pts{display:flex}',
    ' .dkh-row{height:98px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 40px;background:#800020}',
    ' .dkh-bus{width:360px;max-width:100%;height:46px;box-sizing:border-box;border-radius:12px;background:rgba(255,255,255,.1);border:1.5px solid rgba(255,255,255,.35);display:flex;align-items:center;gap:12px;padding:0 16px;margin:0}',
    ' .dkh-bus input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:14.5px;color:#fff;background:transparent;padding:0;height:auto;box-shadow:none}',
    ' .dkh-bus input::placeholder{color:rgba(255,255,255,.75)}',
    ' .dkh-bus kbd{font:inherit;font-size:11px;border:1px solid rgba(255,255,255,.3);border-radius:5px;padding:2px 6px;color:rgba(255,255,255,.6);background:none;box-shadow:none}',
    ' .dkh-row .dkh-logo img{height:80px;filter:drop-shadow(0 2px 10px rgba(0,0,0,.25))}',
    ' .dkh-der{display:flex;align-items:center;justify-content:flex-end;gap:20px}',
    ' .dkh-zc{display:flex;align-items:center;gap:10px;height:46px;padding:0 14px 0 12px;border-radius:12px;border:1.5px solid rgba(255,255,255,.35);background:rgba(255,255,255,.06);text-align:left}',
    ' .dkh-zc:hover,.dkh-zc.ok{border-color:#e3c562}.dkh-zc:hover{background:rgba(255,255,255,.12)}',
    ' .dkh-zc>span{display:flex;flex-direction:column;line-height:1.2}.dkh-zc b{font-size:13px;white-space:nowrap}.dkh-zc .dkh-z2{font-size:11.5px;white-space:nowrap;color:rgba(255,255,255,.7)}.dkh-zc.ok .dkh-z2{color:#e3c562}',
    ' .dkh-sep{width:1px;height:28px;background:rgba(255,255,255,.28)}',
    ' .dkh-cta{display:flex;align-items:center;gap:10px;font-size:13px;line-height:1.2}.dkh-cta span{display:flex;flex-direction:column}.dkh-cta small{font-size:12px;color:rgba(255,255,255,.7)}',
    ' .dkh-cart{position:relative;display:flex;border:0;background:none;padding:0}.dkh-cart .dkh-badge{top:-6px;right:-9px}',
    ' .dkh-nav{height:46px;box-sizing:border-box;background:#5c0017;border-top:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;gap:30px;padding:0 40px;font-family:' + F + ';font-size:14px;letter-spacing:.05em;text-transform:uppercase;position:relative}',
    ' .dkh-nav>a,.dkh-nav>button{color:#fff;padding:3px 0;border:0;background:none;border-bottom:2px solid transparent;font-family:' + F + ';font-size:14px;letter-spacing:.05em;text-transform:uppercase}',
    ' .dkh-nav>a:hover,.dkh-nav>a.on{border-bottom-color:#e3c562}',
    ' .dkh-nav>button{display:flex;align-items:center;gap:6px;color:#e3c562;font-weight:600}',
    ' .dkh-nav>button svg{transition:transform .2s}.dkh-nav>button.ab svg{transform:rotate(180deg)}',
    ' .dkh-dd{position:absolute;top:100%;left:50%;transform:translateX(-50%);background:#fff;color:#141414;border-radius:0 0 14px 14px;box-shadow:0 18px 40px rgba(20,20,20,.14);border:1px solid #ebe7e1;border-top:3px solid #c9a227;display:none;z-index:45;text-transform:none;letter-spacing:0;font-family:' + I + '}',
    ' .dkh-dd.ab{display:grid}',
    ' .dkh-dd a{display:flex;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid #f0ece6;font-size:15px;font-weight:500;color:#141414!important}',
    ' .dkh-dd a:hover{color:#800020!important}',
    ' .dkh-dd-cat{width:920px;max-width:92vw;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 24px;padding:22px 28px}',
    ' .dkh-dd-cat .dkh-todo{grid-column:1/-1;border:0;margin-top:8px;color:#800020!important;font-weight:600}',
    ' .dkh-mega{width:1080px;max-width:96vw;grid-template-columns:repeat(3,minmax(0,1fr)) 250px;gap:4px 28px;padding:24px 28px 18px}',
    ' .dkh-mt{display:block;font-family:' + F + ';font-weight:600;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:#a8862a;margin:0 0 6px}',
    ' .dkh-mp{grid-row:1/3;grid-column:4;display:flex;flex-direction:column;gap:10px}',
    ' .dkh-dd .dkh-mcard{flex:1;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:2px;border:0;border-radius:14px;padding:16px;background:#141414;color:#fff!important}',
    ' .dkh-dd .dkh-mcard2{background:#800020}',
    ' .dkh-mcard span{font-size:12.5px;color:#e3c562}.dkh-mcard b{font-family:' + F + ';font-weight:600;font-size:22px;text-transform:uppercase;line-height:1.05}.dkh-mcard i{font-style:normal;font-size:13px;opacity:.85;margin-top:6px}',
    ' .dkh-dd .dkh-mcard:hover{color:#fff!important;filter:brightness(1.12)}',
    ' .dkh-mm{grid-column:1/4;margin-top:12px;padding-top:14px;border-top:1px solid #f0ece6}',
    ' .dkh-mm div{display:flex;flex-wrap:wrap;gap:8px}',
    ' .dkh-dd .dkh-mm a{border:1px solid #e6dfd5;border-radius:999px;padding:7px 14px;font-size:13.5px;font-weight:600}',
    ' .dkh-dd .dkh-mm a:hover{border-color:#800020}',
    ' .dkh-mega .dkh-todo{grid-column:1/-1}',
    ' .dkh-dd-mar{width:600px;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 28px;padding:20px 28px}',
    ' .dkh-dd-obj{width:760px;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:18px}',
    ' .dkh-dd-obj a{border:0;border-radius:14px;background:#141414;color:#fff!important;padding:14px 16px;flex-direction:column;align-items:flex-start;gap:2px}',
    ' .dkh-dd-obj a span{font-family:' + F + ';font-size:12px;color:#c9a227}.dkh-dd-obj a b{font-family:' + F + ';font-weight:600;font-size:16px;text-transform:uppercase;letter-spacing:.03em}',
    ' .dkh-dd-obj a:hover{background:#800020}',
    '}',
    /* menú lateral (celular) */
    '.dkh-velo{position:fixed;inset:0;background:rgba(15,10,10,.55);opacity:0;pointer-events:none;transition:opacity .3s;z-index:2147483000}',
    '.dkh-velo.ab{opacity:1;pointer-events:auto}',
    '.dkh-panel{position:fixed;left:0;top:0;bottom:0;width:338px;max-width:88vw;background:#fff;color:#141414;z-index:2147483001;transform:translateX(-105%);transition:transform .35s cubic-bezier(.2,.7,.2,1);display:flex;flex-direction:column;box-shadow:12px 0 40px rgba(0,0,0,.2);font-family:' + I + ';font-size:14px;text-align:left}',
    '.dkh-panel{visibility:hidden}.dkh-panel.ab{transform:none;visibility:visible}',
    '.dkh-panel a{color:#141414;text-decoration:none}',
    '.dkh-ph{flex:none;background:#800020;color:#fff;padding:14px 14px 12px 18px;display:flex;flex-direction:column;gap:12px}',
    '.dkh-ph>div{display:flex;justify-content:space-between;align-items:center}.dkh-ph img{height:36px;width:auto}',
    '.dkh-x{width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}',
    '.dkh-pb{height:42px;border-radius:10px;background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.3);display:flex;align-items:center;gap:10px;padding:0 12px;margin:0}',
    '.dkh-pb input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:#fff;font:inherit;font-size:16px;padding:0;height:auto;box-shadow:none}.dkh-pb input::placeholder{color:rgba(255,255,255,.75)}',
    '.dkh-tabs{flex:none;display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #ece6df}',
    '.dkh-tabs button{height:46px;border:0;border-bottom:3px solid transparent;background:none;font-family:' + F + ';font-weight:600;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:#8a847c;cursor:pointer}',
    '.dkh-tabs button.on{color:#141414;border-bottom-color:#c9a227}',
    '.dkh-ps{flex:1;overflow-y:auto}',
    '.dkh-lista{display:none;flex-direction:column;padding:4px 0 10px}.dkh-lista.on{display:flex}',
    '.dkh-lista a{display:flex;align-items:center;justify-content:space-between;margin:0 18px;padding:14px 2px;border-bottom:1px solid #efe9e2;font-family:' + F + ';font-weight:600;font-size:16px;letter-spacing:.04em;text-transform:uppercase}',
    '.dkh-lista.obj{gap:8px;padding:14px 16px}',
    '.dkh-lista.obj a{margin:0;border:0;padding:12px 14px;border-radius:14px;background:#141414;color:#fff;justify-content:flex-start;gap:12px}',
    '.dkh-lista.obj a span{font-size:12px;color:#c9a227}.dkh-lista.obj a b{flex:1;font-weight:600}',
    '.dkh-extra{display:flex;flex-direction:column;padding:8px 18px 14px;border-top:1px solid #ece6df}',
    '.dkh-extra a{padding:9px 0}.dkh-extra a.bo{color:#800020;font-weight:700}',
    '.dkh-pf{flex:none;padding:12px 16px 16px;border-top:1px solid #ece6df;display:flex;flex-direction:column;gap:6px;background:#faf8f5}',
    '.dkh-pf a{height:44px;border-radius:12px;background:#1f6f3f;color:#fff!important;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700}',
    '.dkh-pf span{font-size:11.5px;color:#6b665f;text-align:center}',
    /* hoja / ventana de envío */
    '.dkh-hoja{position:fixed;left:0;right:0;bottom:0;background:#fff;color:#141414;z-index:2147483001;border-radius:22px 22px 0 0;padding:10px 16px 22px;transform:translateY(105%);transition:transform .35s cubic-bezier(.2,.7,.2,1);box-shadow:0 -12px 40px rgba(0,0,0,.2);font-family:' + I + ';font-size:14px;text-align:left;max-height:88vh;overflow-y:auto;visibility:hidden}',
    '.dkh-hoja.ab{transform:none;visibility:visible}',
    '.dkh-asa{display:block;width:40px;height:4px;border-radius:2px;background:#d9d2c8;margin:0 auto 12px}',
    '@media (min-width:992px){.dkh-hoja{left:auto;right:40px;bottom:auto;top:150px;width:420px;border-radius:16px;border:1px solid #ebe7e1;border-top:3px solid #c9a227;padding:16px;transform:none;display:none;box-shadow:0 22px 50px rgba(20,20,20,.22)}.dkh-hoja.ab{display:block}.dkh-asa{display:none}}',
    '.dkh-ht{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}',
    '.dkh-ht b{font-family:' + F + ';font-weight:600;font-size:19px;text-transform:uppercase;letter-spacing:.03em}',
    '.dkh-ht button{width:32px;height:32px;border-radius:50%;border:0;background:#f4efe9;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;color:#141414}',
    '.dkh-form{display:flex;flex-direction:column;gap:8px}.dkh-form>span{font-size:13px;color:#6b665f}',
    '.dkh-form div{display:flex;gap:8px}',
    '.dkh-form input{flex:1;min-width:0;height:48px;box-sizing:border-box;border:1.5px solid #d9d2c8;border-radius:12px;padding:0 14px;font:inherit;font-size:16px;outline:0;color:#141414;background:#fff}',
    '.dkh-form input:focus{border-color:#800020}',
    '.dkh-form button{height:48px;padding:0 18px;border:0;border-radius:12px;background:#800020;color:#fff;font:inherit;font-weight:700;cursor:pointer}',
    '.dkh-err{display:none;font-size:12.5px;color:#800020}.dkh-err.ve{display:block}',
    '.dkh-form a,.dkh-res a{font-size:12px;color:#6b665f;text-decoration:underline}',
    '.dkh-res{display:flex;flex-direction:column;gap:10px}',
    '.dkh-res .dkh-cab{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#4a4540}',
    '.dkh-res .dkh-cab button{border:0;background:none;padding:0;font:inherit;font-size:12.5px;font-weight:600;color:#800020;text-decoration:underline;cursor:pointer}',
    '.dkh-vou{position:relative;display:flex;border-radius:12px;background:#fbf7ec;border:1px solid #ead9a4;overflow:hidden}',
    '.dkh-vou>i{flex:none;width:58px;display:flex;align-items:center;justify-content:center;background:#141414;border-right:1.5px dashed #c9a227;color:#e3c562}',
    '.dkh-vou>div{flex:1;padding:9px 12px;display:flex;flex-direction:column;gap:1px}',
    '.dkh-vou small{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#a8861c}',
    '.dkh-vou b{font-family:' + F + ';font-weight:600;font-size:16px;line-height:1.2}',
    '.dkh-vou span{font-size:12px;color:#6b665f}',
    /* búsqueda celular */
    '.dkh-bm{position:fixed;left:0;right:0;top:0;z-index:2147483001;background:#800020;padding:12px 12px 14px;display:none;gap:8px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.3)}',
    '.dkh-bm.ab{display:flex}.dkh-bm form{flex:1;margin:0}',
    '.dkh-bm .dkh-x{flex:none}',

    /* ---------- beneficios ---------- */
    '#dkb{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:16px 16px 4px;max-width:1280px;margin:0 auto;box-sizing:border-box;font-family:' + I + ';text-align:left}',
    '#dkb>div{display:flex;align-items:center;gap:8px;padding:9px 8px;border-radius:12px;background:#f6f4f1;min-width:0;color:#141414}',
    '#dkb i{flex:none;width:30px;height:30px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;color:#800020}',
    '#dkb span{display:flex;flex-direction:column;flex:1;line-height:1.2;min-width:0}#dkb b,#dkb small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}#dkb b{font-size:12px}#dkb small{font-size:10.5px;color:#6b665f}',
    '@media (min-width:992px){#dkb{grid-template-columns:repeat(4,1fr);gap:16px;padding:28px 40px 8px}#dkb>div{padding:16px 18px;gap:12px}#dkb i{width:44px;height:44px}#dkb b{font-size:15px}#dkb small{font-size:13px}}',

    /* ---------- categorías con foto ---------- */
    '#dkcat{position:relative;max-width:1280px;margin:0 auto;padding:14px 0 8px;box-sizing:border-box}',
    '#dkcat .dkcat-x{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:26px 16px 10px;scrollbar-width:none;scroll-behavior:smooth}',
    '#dkcat .dkcat-x::-webkit-scrollbar{display:none}',
    '#dkcat a{flex:none;position:relative;width:112px;height:132px;display:block;color:#fff;text-decoration:none;scroll-snap-align:start}',
    '#dkcat img{position:absolute;z-index:2;left:50%;bottom:34px;height:104px;width:auto;transform:translateX(-50%);filter:drop-shadow(0 5px 6px rgba(0,0,0,.35));transition:transform .2s;pointer-events:none}',
    '#dkcat a span{position:absolute;left:0;right:0;bottom:0;height:62px;border-radius:14px;background:radial-gradient(130% 150% at 50% -10%,#a1052b 0%,#800020 48%,#3a000f 100%);display:flex;align-items:flex-end;justify-content:center;padding-bottom:9px;box-sizing:border-box;font-family:' + F + ';font-weight:600;font-size:15px;letter-spacing:.5px;text-transform:uppercase;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 6px 14px rgba(58,0,15,.22);transition:box-shadow .2s}',
    '#dkcat a:hover img{transform:translateX(-50%) translateY(-6px)}',
    '#dkcat .dkcat-fl{display:none}',
    '@media (min-width:992px){#dkcat{padding:20px 40px 10px}#dkcat .dkcat-x{gap:18px;padding:30px 0 24px}#dkcat a{width:188px;height:226px}#dkcat img{height:170px;bottom:46px}#dkcat a span{height:92px;border-radius:18px;padding-bottom:14px;font-size:23px;letter-spacing:.8px}',
    ' #dkcat .dkcat-fl{display:flex;position:absolute;top:50%;z-index:3;width:40px;height:40px;border-radius:50%;border:1px solid #141414;background:#fff;align-items:center;justify-content:center;padding:0;cursor:pointer;color:#141414}',
    ' #dkcat .dkcat-fl:hover{background:#141414;color:#fff}#dkcat .dkcat-a{left:18px}#dkcat .dkcat-s{right:18px}}',

    /* ---------- tarjetas de producto ---------- */
    '.dkp.product-item{border:1px solid #e6e6e6;background:#fff;display:flex!important;flex-direction:column;box-sizing:border-box;text-align:left;font-family:' + I + '}',
    '.dkp .product-item-image-container{border-bottom:1px solid #e6e6e6;background:#fff;margin:0!important;border-radius:0!important}',
    '.dkp .product-item-image-container>div[style*="padding-bottom"]{padding-bottom:150%!important}',
    '.dkp .product-item-image{object-fit:contain!important;width:100%!important;height:100%!important;top:0!important;left:0!important;transform:none!important;max-width:none!important;max-height:none!important}',
    '.dkp .product-item-image{clip-path:inset(3.4% 4.4% 5% 4.4%);scale:1.08}',
    '.dkp .dkp-off{position:absolute;z-index:5;top:8px;left:8px;background:#800020;color:#fff;font-family:' + F + ';font-weight:600;font-size:11.5px;letter-spacing:.5px;padding:3px 7px;line-height:1.3;pointer-events:none}',
    '.dkp .product-item-information{display:flex;flex-direction:column;flex:1;padding:10px 9px 10px!important;text-align:left!important}',
    '.dkp .product-item-link{display:flex;flex-direction:column;flex:1;color:#141414}',
    '.dkp .product-item-name{margin:0 0 8px!important;font-size:11.5px!important;font-weight:600!important;line-height:1.3!important;text-transform:uppercase;letter-spacing:.2px;min-height:2.6em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:#141414;font-family:' + I + '!important}',
    '.dkp .product-item-price-container{display:none!important}',
    '.dkp .product-item-payment-discount{order:1;display:grid!important;grid-template-columns:auto 1fr;column-gap:6px;align-items:center;background:#eaf5ee;border-left:3px solid #1f6f3f;padding:6px 8px 5px;color:#1f6f3f!important;margin:0 0 7px!important;text-align:left}',
    '.dkp .product-item-payment-discount::before{content:"";grid-row:1/3;width:16px;height:16px;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%231f6f3f\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18\'/%3E%3C/svg%3E") no-repeat center/contain}',
    '.dkp .payment-discount-price-product{font-family:' + F + '!important;font-weight:700!important;font-size:20px!important;line-height:1.1;color:#1f6f3f!important;white-space:nowrap}',
    '.dkp .product-item-payment-discount>span:not(.payment-discount-price-product){font-family:' + I + ';font-size:10.5px;font-weight:600;color:#1f6f3f!important;grid-column:2;white-space:nowrap;display:inline}',
    '.dkp .product-item-payment-discount>span:nth-of-type(2){display:none}',
    '.dkp .product-item-payment-discount .js-payment-discount-installments{display:none!important}',
    '.dkp .dkp-con{grid-column:2;font-size:10.5px;font-weight:600;white-space:nowrap}',
    '.dkp .product-item-installments{order:2;margin:0 0 8px!important;font-size:11.5px!important;color:#444!important}',
    '.dkp .product-item-installments .product-installments{display:flex;align-items:center;gap:3px;flex-wrap:wrap;font-size:11.5px!important;color:#444!important}',
    '.dkp .product-installment-amount,.dkp .product-installment-value,.dkp .installment-short-separator{color:#111;font-weight:600}',
    '.dkp .product-item-stock-notice{order:3;font-size:11px!important;color:#800020!important;margin:0 0 6px!important}',
    '.dkp .js-item-submit-container,.dkp .product-item-quick-shop-container{margin-top:auto!important;width:100%;padding:0!important}',
    '.dkp .js-item-submit-container form,.dkp .js-item-submit-container .item-submit-container{width:100%;margin:0}',
    '.dkp .js-quickshop-modal-open,.dkp input.js-addtocart,.dkp .js-addtocart-placeholder .btn{display:flex!important;align-items:center;justify-content:center;width:100%!important;box-sizing:border-box;border:2px solid #0d0d0d!important;background:#0d0d0d!important;color:#fff!important;font-family:' + F + '!important;font-size:13px!important;font-weight:500!important;letter-spacing:1px;text-transform:uppercase;padding:10px 6px!important;border-radius:0!important;min-height:0;line-height:1.2;transition:background .15s;text-align:center}',
    '.dkp .js-addtocart-placeholder{width:100%;padding:0!important;border:0!important;background:none!important}.dkp .js-addtocart-placeholder .d-inline-block{display:block!important;width:100%}',
    '.dkp .js-quickshop-modal-open:hover,.dkp input.js-addtocart:hover{background:#800020!important;border-color:#800020!important}',
    '.dkp .product-item-colors-container,.dkp .product-item-slider-pagination{display:none!important}',
    '@media (min-width:992px){.dkp .product-item-information{padding:14px 14px 16px!important}.dkp .product-item-name{font-size:14px!important}',
    ' .dkp .payment-discount-price-product{font-size:25px!important}.dkp .product-item-payment-discount{padding:9px 12px 8px;margin-bottom:8px!important}',
    ' .dkp .product-item-installments,.dkp .product-item-installments .product-installments{font-size:13.5px!important}',
    ' .dkp .js-quickshop-modal-open,.dkp input.js-addtocart{font-size:15px!important;letter-spacing:1.2px;padding:12px 10px!important}.dkp .dkp-off{font-size:13px;top:10px;left:10px;padding:4px 9px}}',
    /* ---------- ficha de producto ---------- */
    '#single-product .product-name{font-family:' + F + '!important;font-weight:700!important;font-size:27px!important;line-height:1.1!important;text-transform:uppercase;letter-spacing:.3px;margin:2px 0 8px!important;color:#141414}',
    '.dkf-marca{display:block;font-family:' + F + ';font-weight:600;font-size:13px;letter-spacing:.14em;color:#800020;text-transform:uppercase;margin-top:6px}',
    '#single-product .breadcrumbs{font-size:12px;color:#8a847c}',
    'html.dkf #single-product .product-price-main,html.dkf #single-product .product-payment-discount-price,html.dkf #single-product .js-product-payments-container{display:none!important}',
    '#single-product .product-price-without-taxes{font-size:11.5px;color:#8a847c;margin:4px 0 0}',
    '#dkfp{font-family:' + I + ';color:#141414;margin:6px 0 4px;text-align:left}',
    '#dkfp .dkfp-top{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px}',
    '#dkfp .dkfp-big{font-family:' + F + ';font-weight:700;font-size:36px;line-height:1;color:#1f6f3f}',
    '#dkfp .dkfp-con{font-size:14px;font-weight:600;color:#1f6f3f}',
    '#dkfp s{font-size:14px;color:#8a847c}',
    '#dkfp .dkfp-off{background:#800020;color:#fff;font-family:' + F + ';font-weight:600;font-size:13px;letter-spacing:.5px;padding:2px 8px}',
    '#dkfp .dkfp-tab{margin-top:12px;border:1px solid #ebe5dd;border-radius:14px;overflow:hidden}',
    '#dkfp .dkfp-tab>div{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 14px;font-size:13.5px}',
    '#dkfp .dkfp-tab>div+div{border-top:1px solid #ebe5dd}',
    '#dkfp .dkfp-tab>div:first-child{background:#eaf5ee}',
    '#dkfp .dkfp-tab span:first-child{display:flex;align-items:center;gap:8px;color:#4a4540;font-weight:600}',
    '#dkfp .dkfp-tab span:last-child{text-align:right}#dkfp .dkfp-tab span:first-child{white-space:nowrap}',
    '#dkfp .dkfp-tab b{color:#141414}',
    '#dkfp .dkfp-tab .dkfp-ah{color:#1f6f3f;font-weight:600}',
    '#dkfp .dkfp-mp{display:inline-block;margin-top:8px;font-size:12.5px;color:#800020;text-decoration:underline;cursor:pointer;background:none;border:0;padding:0;font-family:inherit}',
    '.dkf-sellos{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px;padding:10px 12px;margin:10px 0 0;background:#f6f4f1;border-radius:12px;font-size:12.5px;font-weight:600;color:#1f6f3f;font-family:' + I + '}',
    '#single-product .product-free-shipping{background:#f6f4f1;border-radius:12px;padding:10px 12px;margin:14px 0 8px;font-size:13px}',
    '#single-product .product-detail-variants-group .form-label{font-size:14px;margin-bottom:8px}',
    '#single-product .js-variant-button.btn-variant{display:inline-flex!important;align-items:center;border-radius:999px!important;border:1.5px solid #d9d2c8!important;padding:8px 16px!important;margin:0 6px 8px 0!important;font-size:13.5px!important;font-weight:600;color:#141414!important;background:#fff!important;min-height:0;position:relative}',
    '#single-product .js-variant-button.btn-variant.selected{border-color:#800020!important;background:#fbf1f3!important;color:#800020!important;box-shadow:0 0 0 1px #800020}',
    '#single-product .js-variant-button.btn-variant-no-stock{color:#a39d95!important;background:#faf8f5!important;border-style:dashed!important}',
    '#single-product .js-variant-button.btn-variant-no-stock .btn-variant-content{text-decoration:line-through}',
    '#single-product .js-variant-button.btn-variant-no-stock::after{content:"Solicitar";margin-left:6px;position:static;font-size:10.5px;font-weight:700;color:#1f6f3f;text-decoration:none}',
    '#single-product .product-actions{gap:10px!important;margin-top:8px}',
    '#single-product .product-actions .form-quantity{border:1.5px solid #d9d2c8;border-radius:12px;height:52px;overflow:hidden}',
    '#single-product .product-actions input.js-addtocart{height:52px;border-radius:12px!important;background:#800020!important;border:0!important;color:#fff!important;font-family:' + F + '!important;font-size:17px!important;letter-spacing:1px;text-transform:uppercase;font-weight:600!important}',
    '#single-product .product-actions input.js-addtocart:hover{background:#5c0017!important}',
    '#single-product .product-actions input.js-addtocart[disabled],#single-product .product-actions input.js-addtocart.nostock{background:#d9d2c8!important;color:#6b665f!important}',
    '.dkf-ya{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:10px 0 0;padding:11px 14px;border-radius:12px;border:1.5px solid #141414;background:#141414;color:#fff;font-family:' + I + ';text-align:left;cursor:pointer}',
    '.dkf-ya:hover{background:#2a2a2a}',
    '.dkf-ya span{display:flex;flex-direction:column;flex:1;line-height:1.25}.dkf-ya b{font-family:' + F + ';font-weight:600;font-size:16px;letter-spacing:.06em;text-transform:uppercase}.dkf-ya small{font-size:12px;color:#d6d0c8}',
    '.dkf-dud{display:flex;align-items:center;gap:12px;margin:14px 0 20px;padding:12px 14px;border-radius:14px;background:#eaf5ee;color:#141414!important;text-decoration:none!important;font-family:' + I + '}',
    '.dkf-dud>i{flex:none;width:38px;height:38px;border-radius:50%;background:#1f6f3f;display:flex;align-items:center;justify-content:center}',
    '.dkf-dud span{display:flex;flex-direction:column;flex:1;line-height:1.3}.dkf-dud b{font-size:14px}.dkf-dud small{font-size:12.5px;color:#4a4540}',
    '.dkf-dud em{font-style:normal;font-size:22px;color:#1f6f3f}',
    '#dkfb{position:fixed;left:0;right:0;bottom:0;z-index:900;background:#fff;border-top:1px solid #ebe5dd;box-shadow:0 -6px 20px rgba(0,0,0,.08);display:none;align-items:center;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));font-family:' + I + ';transform:translateY(110%);transition:transform .3s}',
    '#dkfb.ve{transform:none}',
    '#dkfb .dkfb-p{display:flex;flex-direction:column;line-height:1.1;flex:1;min-width:0}#dkfb .dkfb-p b{font-family:' + F + ';font-weight:700;font-size:21px;color:#1f6f3f}#dkfb .dkfb-p small{font-size:11px;color:#6b665f}',
    '#dkfb button{height:46px;padding:0 22px;border:0;border-radius:12px;background:#800020;color:#fff;font-family:' + F + ';font-weight:600;font-size:16px;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}',
    '#dkfb a{flex:none;width:46px;height:46px;border-radius:12px;background:#1f6f3f;display:flex;align-items:center;justify-content:center}',
    '@media (max-width:991px){#dkfb{display:flex}html.dkf .js-btn-fixed-bottom,html.dkf a[href*="wa.me"].btn-whatsapp{bottom:76px!important}}',
    '@media (min-width:992px){#single-product .product-name{font-size:34px!important}#dkfp .dkfp-big{font-size:42px}}',
    /* encabezados de las listas de productos */
    '.section-featured-home h2,.section-featured-home .h4,.section-product-list h2{font-family:' + F + '!important;font-weight:700!important;text-transform:uppercase;letter-spacing:.5px}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'dk-dis-css'; st.textContent = css; document.head.appendChild(st);

  /* ======================= ENCABEZADO ======================= */
  var H = {};
  function armarEncabezado() {
    var hm = document.querySelector('.js-head-main');
    if (!hm || document.getElementById('dkH')) return;
    document.documentElement.classList.add('dkh');
    var cp = leerCP(), zona = zonaDe(cp);
    var path = location.pathname;
    var navLinks = [['Inicio', '/'], ['Productos', '/productos/'], ['Combos', '/combos-y-promos/'], ['Quiénes somos', '/quienes-somos/'], ['Guías', '/blog/'],
      ['Solicitar stock', '/solicitar-stock1/'], ['Política de devolución', '/politica-de-devolucion/']];
    var h = '' +
      '<div class="dkh-fr"><div class="dkh-an"></div><span class="dkh-pts"><i></i><i></i><i></i><i></i>' + (window.drkNavidad && drkNavidad() ? '<i></i>' : '') + '</span><span class="dkh-bar"></span></div>' +
      /* celular */
      '<div class="dkh-m">' +
      ' <div class="dkh-bp">' +
      '  <div class="dkh-l"><button type="button" class="dkh-ib" data-a="menu" aria-label="Abrir menú">' + ic(P.menu, 24, '#fff', 2) + '</button>' +
      '   <button type="button" class="dkh-ib" data-a="buscar" aria-label="Buscar">' + ic(P.lupa, 21, '#fff', 2.1) + '</button></div>' +
      '  <a class="dkh-logo" href="/" aria-label="Drakofit, inicio"><img src="' + LOGO + '" alt="Drakofit"></a>' +
      '  <div class="dkh-r"><a class="dkh-ib" href="/account/login/" aria-label="Mi cuenta">' + ic(P.user, 22, '#fff') + '</a>' +
      '   <button type="button" class="dkh-ib" data-a="carrito" aria-label="Carrito">' + ic(P.bolsa, 24, '#fff') + '<span class="dkh-badge" data-n="0">0</span></button></div>' +
      ' </div>' +
      ' <div class="dkh-zr"><button type="button" class="dkh-zb" data-a="zona"><span>' + ic(P.camion, 19, '#e3c562') + '<b class="dkh-z1"></b><span class="dkh-z2"></span></span>' + ic(P.flecha, 14, '#e3c562', 2.4) + '</button>' +
      '  <a class="dkh-zi" href="' + IG + '" target="_blank" rel="noopener" aria-label="Instagram de Drakofit">' + ic(P.ig, 19, '#e3c562') + '</a>' +
      '  <a class="dkh-zi" href="' + MAPS + '" target="_blank" rel="noopener" aria-label="Dónde estamos: José Bonifacio 256, Caballito">' + ic(P.pin, 19, '#e3c562') + '</a></div>' +
      '</div>' +
      /* compu */
      '<div class="dkh-c">' +
      ' <div class="dkh-row">' +
      '  <form class="dkh-bus" action="/search/" method="get" role="search">' + ic(P.lupa, 20, '#fff', 2) + '<input type="search" name="q" placeholder="¿Qué estás buscando?" aria-label="Buscar" autocomplete="off"><kbd>Enter</kbd></form>' +
      '  <a class="dkh-logo" href="/" aria-label="Drakofit, inicio"><img src="' + LOGO + '" alt="Drakofit"></a>' +
      '  <div class="dkh-der">' +
      '   <button type="button" class="dkh-zc" data-a="zona" aria-haspopup="dialog">' + ic(P.camion, 24, '#e3c562') + '<span><b class="dkh-z1"></b><span class="dkh-z2"></span></span></button>' +
      '   <a href="' + MAPS + '" target="_blank" rel="noopener" aria-label="Dónde estamos" title="Dónde estamos">' + ic(P.pin, 24, '#fff') + '</a>' +
      '   <a href="' + IG + '" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">' + ic(P.ig, 24, '#fff') + '</a>' +
      '   <span class="dkh-sep"></span>' +
      '   <a class="dkh-cta" href="/account/login/">' + ic(P.user, 26, '#fff') + '<span><b>Mi cuenta</b><small>Ingresar</small></span></a>' +
      '   <button type="button" class="dkh-cart" data-a="carrito" aria-label="Carrito">' + ic(P.bolsa, 28, '#fff') + '<span class="dkh-badge" data-n="0">0</span></button>' +
      '  </div>' +
      ' </div>' +
      ' <nav class="dkh-nav" aria-label="Principal">' +
      '  <button type="button" data-dd="cat" aria-expanded="false">Categorías' + ic(P.abajo, 14, '#e3c562', 2.4) + '</button>' +
      '  <button type="button" data-dd="mar" aria-expanded="false">Marcas' + ic(P.abajo, 14, '#e3c562', 2.4) + '</button>' +
      '  <button type="button" data-dd="obj" aria-expanded="false">Objetivos' + ic(P.abajo, 14, '#e3c562', 2.4) + '</button>' +
      navLinks.map(function (l) { return '<a href="' + l[1] + '"' + (path === l[1] ? ' class="on"' : '') + '>' + l[0] + '</a>'; }).join('') +
      '  <div class="dkh-dd dkh-dd-cat dkh-mega" data-ddp="cat">' +
      MEGA.map(function (g) { return '<div class="dkh-mc"><b class="dkh-mt">' + g[0] + '</b>' + g[1].map(function (c) { return '<a href="/' + c[1] + '/">' + c[0] + ic(P.flecha, 14, '#c9a227', 2.2) + '</a>'; }).join('') + '</div>'; }).join('') +
      '<div class="dkh-mp"><a class="dkh-mcard" href="/combos-y-promos/"><span>Ahorrá llevando más</span><b>Combos y promos</b><i>Ver combos →</i></a>' +
      '<a class="dkh-mcard dkh-mcard2" href="#test"><span>¿No sabés qué tomar?</span><b>Hacé el test</b><i>3 preguntas →</i></a></div>' +
      '<div class="dkh-mm"><b class="dkh-mt">Marcas</b><div>' + MARCAS.map(function (m) { return '<a href="/search/?q=' + encodeURIComponent(m[1]) + '">' + m[0] + '</a>'; }).join('') + '</div></div>' +
      '<a class="dkh-todo" href="/productos/">Ver todos los productos →</a></div>' +
      '  <div class="dkh-dd dkh-dd-mar" data-ddp="mar">' + MARCAS.map(function (m) { return '<a href="/search/?q=' + encodeURIComponent(m[1]) + '">' + m[0] + ic(P.flecha, 14, '#c9a227', 2.2) + '</a>'; }).join('') + '</div>' +
      '  <div class="dkh-dd dkh-dd-obj" data-ddp="obj">' + OBJ.map(function (o) { return '<a href="/' + o[2] + '/"><span>' + o[0] + '</span><b>' + o[1] + '</b></a>'; }).join('') + '</div>' +
      ' </nav>' +
      '</div>';
    var w = document.createElement('div'); w.id = 'dkH'; w.innerHTML = h;
    hm.insertBefore(w, hm.firstChild);

    /* menú lateral, hoja de envío y búsqueda: van al body */
    var tab = 'cat';
    var cap = document.createElement('div'); cap.id = 'dkH2';
    cap.innerHTML = '<div class="dkh-velo" data-a="cerrar"></div>' +
      '<nav class="dkh-panel" aria-label="Menú" aria-hidden="true">' +
      ' <div class="dkh-ph"><div><img src="' + LOGO + '" alt="Drakofit"><button type="button" class="dkh-x" data-a="cerrar" aria-label="Cerrar menú">' + ic(P.cruz, 16, '#fff', 2.4) + '</button></div>' +
      '  <form class="dkh-pb" action="/search/" method="get" role="search">' + ic(P.lupa, 17, '#fff', 2.2) + '<input type="search" name="q" placeholder="¿Qué estás buscando?" aria-label="Buscar"></form></div>' +
      ' <div class="dkh-tabs" role="tablist"><button type="button" class="on" data-tab="cat">Categorías</button><button type="button" data-tab="mar">Marcas</button><button type="button" data-tab="obj">Objetivos</button></div>' +
      ' <div class="dkh-ps">' +
      '  <div class="dkh-lista on" data-l="cat">' + CATS.slice(0, 8).concat([['Ver todo', 'productos']]).map(function (c) { return '<a href="/' + c[1] + '/">' + c[0] + ic(P.flecha, 16, '#c9a227', 2.2) + '</a>'; }).join('') + '</div>' +
      '  <div class="dkh-lista" data-l="mar">' + MARCAS.map(function (m) { return '<a href="/search/?q=' + encodeURIComponent(m[1]) + '">' + m[0] + ic(P.flecha, 16, '#c9a227', 2.2) + '</a>'; }).join('') + '</div>' +
      '  <div class="dkh-lista obj" data-l="obj">' + OBJ.map(function (o) { return '<a href="/' + o[2] + '/"><span>' + o[0] + '</span><b>' + o[1] + '</b>' + ic(P.flecha, 16, '#e3c562', 2.2) + '</a>'; }).join('') + '</div>' +
      '  <div class="dkh-extra">' + LINKS.map(function (l) { return '<a href="' + l[1] + '"' + (l[2] ? ' class="bo"' : '') + '>' + l[0] + '</a>'; }).join('') + '</div>' +
      ' </div>' +
      ' <div class="dkh-pf"><a href="https://wa.me/' + WSP + '" target="_blank" rel="noopener">' + ic(P.wsp, 20, '#fff') + 'Te asesoramos por WhatsApp</a><span>' + HORARIO + '</span></div>' +
      '</nav>' +
      '<div class="dkh-hoja" role="dialog" aria-label="Calculá tu envío" aria-hidden="true"><span class="dkh-asa"></span><div class="dkh-hc"></div></div>' +
      '<div class="dkh-bm" role="search"><form action="/search/" method="get" class="dkh-pb">' + ic(P.lupa, 17, '#fff', 2.2) + '<input type="search" name="q" placeholder="¿Qué estás buscando?" aria-label="Buscar"></form><button type="button" class="dkh-x" data-a="cerrar" aria-label="Cerrar búsqueda">' + ic(P.cruz, 16, '#fff', 2.4) + '</button></div>';
    document.body.appendChild(cap);

    H.velo = cap.querySelector('.dkh-velo'); H.panel = cap.querySelector('.dkh-panel'); H.hoja = cap.querySelector('.dkh-hoja');
    H.hc = cap.querySelector('.dkh-hc'); H.bm = cap.querySelector('.dkh-bm'); H.an = w.querySelector('.dkh-an'); H.bar = w.querySelector('.dkh-bar');
    H.pts = [].slice.call(w.querySelectorAll('.dkh-pts i')); H.w = w;

    function cerrar() {
      [H.velo, H.panel, H.hoja, H.bm].forEach(function (e) { e.classList.remove('ab'); });
      H.panel.setAttribute('aria-hidden', 'true'); H.hoja.setAttribute('aria-hidden', 'true');
      document.documentElement.style.overflow = '';
    }
    function abrir(el) {
      cerrar(); el.classList.add('ab'); el.setAttribute('aria-hidden', 'false');
      if (el !== H.bm && (el !== H.hoja || innerWidth < 992)) { H.velo.classList.add('ab'); document.documentElement.style.overflow = 'hidden'; }
    }
    function zonaTxt() {
      var c = leerCP(), z = zonaDe(c);
      [].forEach.call(w.querySelectorAll('[data-a="zona"]'), function (b) {
        b.classList.toggle('ok', !!z);
        b.querySelector('.dkh-z1').textContent = z ? 'Envío a CP ' + c : 'Calculá tu envío';
        var ch = b.classList.contains('dkh-zb');
        b.querySelector('.dkh-z2').textContent = VAC && z ? 'Sale desde ' + (ch ? 'el ' + VD.CORTO : VD.DIA) : z === 'caba' ? (ch ? 'CABA · hoy / mañana' : 'CABA · te llega hoy / mañana') : z === 'pais' ? (ch ? 'País · 3 a 6 días' : 'Todo el país · 3 a 6 días') : (ch ? 'Ingresá tu CP' : 'Ingresá tu código postal');
      });
    }
    function hojaHTML() {
      var c = leerCP(), z = zonaDe(c), d = despacho();
      var t = '<div class="dkh-ht"><b>' + (z ? 'Tu envío' : 'Calculá tu envío') + '</b><button type="button" data-a="cerrar" aria-label="Cerrar">' + ic(P.cruz, 14, '#141414', 2.4) + '</button></div>';
      if (!z) {
        t += '<div class="dkh-form"><span>Ingresá tu código postal y te mostramos cuándo y cómo te llega.</span>' +
          '<div><input inputmode="numeric" maxlength="8" placeholder="Ej: 1405" aria-label="Código postal" class="dkh-cp"><button type="button" data-a="calc">Calcular</button></div>' +
          '<span class="dkh-err">Ingresá un código postal de 4 números.</span>' +
          '<a href="https://www.correoargentino.com.ar/formularios/cpa" target="_blank" rel="noopener">No sé mi código postal</a></div>';
      } else {
        var sal = VAC ? 'Sale desde ' + VD.DIA : d.antes ? 'Sale hoy si comprás antes de las 11' : 'Sale ' + d.prox;
        var v = z === 'caba' ? [
          [P.reloj, 'Despacho', sal, VAC ? 'Estamos de vacaciones. Reservá ahora y te lo enviamos a la vuelta.' : 'En CABA te llega en el día o al día siguiente.'],
          [P.regalo, 'Tu beneficio en CABA', 'Envío gratis desde $80.000', 'Por debajo de ese monto, el envío se calcula al finalizar la compra.'],
          [P.local, 'Retiro sin cargo', 'Retirá gratis en Caballito', HORARIO]
        ] : [
          [P.camion, 'Tiempo de entrega', '3 a 6 días hábiles', 'A domicilio o a sucursal, contados desde el despacho.'],
          [P.reloj, 'Despacho', sal, VAC ? 'Estamos de vacaciones. Reservá ahora y te lo enviamos a la vuelta.' : 'Despachamos de lunes a viernes.'],
          [P.regalo, 'Tu beneficio', 'Envío gratis desde $140.000', 'Para todo el país. Y 15% OFF pagando por transferencia.']
        ];
        t += '<div class="dkh-res"><div class="dkh-cab"><span>Envíos a <b style="color:#141414">CP ' + c + '</b> · ' + (z === 'caba' ? 'CABA' : 'resto del país') + '</span><button type="button" data-a="cambiar">Cambiar</button></div>' +
          v.map(function (x) { return '<div class="dkh-vou"><i>' + ic(x[0], 22, '#e3c562') + '</i><div><small>' + x[1] + '</small><b>' + x[2] + '</b><span>' + x[3] + '</span></div></div>'; }).join('') +
          '<span style="font-size:11.5px;color:#8a847c">El costo exacto lo ves al finalizar la compra.</span></div>';
      }
      H.hc.innerHTML = t;
      var inp = H.hc.querySelector('.dkh-cp');
      if (inp) { inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') calc(); }); setTimeout(function () { try { inp.focus(); } catch (e) { } }, 350); }
    }
    function calc() {
      var inp = H.hc.querySelector('.dkh-cp'); var v = ((inp && inp.value) || '').replace(/\D/g, '');
      if (v.length !== 4) { H.hc.querySelector('.dkh-err').classList.add('ve'); return; }
      guardarCP(v); zonaTxt(); hojaHTML();
    }
    function carrito() {
      var b = document.querySelector('#ajax-cart [data-target="#modal-cart"], .js-cart-container .js-modal-open-private, [data-target="#modal-cart"]');
      if (b) b.click(); else location.href = '/comprar/';
    }
    function ddCerrar() {
      [].forEach.call(w.querySelectorAll('.dkh-dd'), function (d) { d.classList.remove('ab'); });
      [].forEach.call(w.querySelectorAll('[data-dd]'), function (b) { b.classList.remove('ab'); b.setAttribute('aria-expanded', 'false'); });
    }
    function ddAbrir(k) {
      ddCerrar(); var p = w.querySelector('[data-ddp="' + k + '"]'), b = w.querySelector('[data-dd="' + k + '"]');
      if (p) { p.classList.add('ab'); b.classList.add('ab'); b.setAttribute('aria-expanded', 'true'); }
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-a]'), t = e.target.closest('[data-tab]'), dd = e.target.closest('[data-dd]');
      if (t && H.panel.contains(t)) {
        [].forEach.call(H.panel.querySelectorAll('[data-tab]'), function (x) { x.classList.toggle('on', x === t); });
        [].forEach.call(H.panel.querySelectorAll('[data-l]'), function (x) { x.classList.toggle('on', x.getAttribute('data-l') === t.getAttribute('data-tab')); });
        return;
      }
      if (dd) { e.preventDefault(); if (dd.classList.contains('ab')) ddCerrar(); else ddAbrir(dd.getAttribute('data-dd')); return; }
      if (!e.target.closest('.dkh-dd')) ddCerrar();
      if (!a) { if (H.hoja.classList.contains('ab') && innerWidth >= 992 && !e.target.closest('.dkh-hoja')) cerrar(); return; }
      var k = a.getAttribute('data-a');
      if (k === 'menu') abrir(H.panel);
      else if (k === 'buscar') { abrir(H.bm); var i = H.bm.querySelector('input'); setTimeout(function () { i.focus(); }, 50); }
      else if (k === 'zona') { if (H.hoja.classList.contains('ab')) cerrar(); else { hojaHTML(); abrir(H.hoja); } }
      else if (k === 'carrito') { cerrar(); carrito(); }
      else if (k === 'cerrar') cerrar();
      else if (k === 'calc') calc();
      else if (k === 'cambiar') { guardarCP(''); zonaTxt(); hojaHTML(); }
    });
    [].forEach.call(w.querySelectorAll('[data-dd]'), function (b) { b.addEventListener('mouseenter', function () { ddAbrir(b.getAttribute('data-dd')); }); });
    w.querySelector('.dkh-nav').addEventListener('mouseleave', ddCerrar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cerrar(); ddCerrar(); } });
    zonaTxt();
  }

  /* franja rotativa + reloj + contador del carrito */
  var tick = 0, ultK = -1;
  function franja() {
    if (!H.an) return;
    var d = despacho(), z = zonaDe(leerCP());
    var A = [
      VAC ? [P.reloj, 'Reservá ahora:', 'despachamos ' + (innerWidth < 992 ? 'el ' + VD.CORTO : 'desde ' + VD.DIA), '#36d36a'] : d.antes ? [P.reloj, 'Pedí antes de las 11:00 y', 'despachamos hoy', '#36d36a', 1] : [P.reloj, 'Comprá ahora y', 'despachamos ' + d.prox, '#36d36a'],
      [P.banco, 'Pagando por transferencia', '15% OFF', '#e3c562'],
      z === 'pais' ? [P.regalo, 'Todo el país:', 'envío gratis desde $140.000', '#e3c562']
        : z === 'caba' ? [P.regalo, 'Tu zona: CABA ·', 'envío gratis desde $80.000', '#e3c562']
          : [P.camion, 'Envío gratis CABA desde $80.000 ·', 'país desde $140.000', '#e3c562'],
      [P.tarjeta, 'Pagá en', '3 cuotas sin interés', '#e3c562']
    ];
    if (window.drkNavidad && drkNavidad()) A.push([P.regalo, 'Drakofit te desea', '¡felices fiestas!', '#e3c562']);
    var chico = innerWidth < 992;
    if (chico) { A[0] = !VAC && d.antes ? [P.reloj, 'Despachamos hoy ·', 'cierra en', '#36d36a', 1] : A[0]; if (!z) A[2] = [P.camion, 'Envío gratis CABA', 'desde $80.000', '#e3c562']; }
    var k = Math.floor(tick / 25) % A.length, a = A[k];
    var reloj = a[4] ? '<span class="dkh-dig"><i>' + dos(Math.floor(d.falta / 3600)) + '</i>:<i>' + dos(Math.floor(d.falta % 3600 / 60)) + '</i>:<i>' + dos(d.falta % 60) + '</i></span>' : '';
    var html = (chico ? '' : ic(a[0], 18, a[3])) + '<span>' + a[1] + ' <b style="color:' + a[3] + '">' + a[2] + '</b></span>' + reloj;
    if (k !== ultK) { var n = H.an.cloneNode(false); n.innerHTML = html; H.an.parentNode.replaceChild(n, H.an); H.an = n; ultK = k; }
    else if (a[4]) { var r = H.an.querySelector('.dkh-dig'); if (r) r.outerHTML = reloj; }
    H.bar.style.width = Math.round(((tick % 25) + 1) / 25 * 100) + '%';
    H.pts.forEach(function (p, j) { p.classList.toggle('on', j === k); });
    var cnt = document.querySelector('.js-cart-widget-amount'); var nn = cnt ? (parseInt(cnt.textContent, 10) || 0) : 0;
    [].forEach.call(H.w.querySelectorAll('.dkh-badge'), function (b) { if (b.getAttribute('data-n') !== String(nn)) { b.setAttribute('data-n', nn); b.textContent = nn; } });
    tick++;
  }

  /* ======================= BENEFICIOS ======================= */
  function beneficios() {
    var s = document.querySelector('#ns-section-drk_confianza');
    if (!s || s.querySelector('#dkb')) return;
    var B = [[P.escudo, '100% originales', 'Sellados de fábrica'], VAC ? [P.camion, 'Reservá ahora', 'Sale desde ' + VD.DIA] : [P.camion, 'Hoy / mañana en CABA', 'Pidiendo antes de las 11'],
      [P.tarjeta, '3 cuotas sin interés', '15% OFF por transferencia'], [P.local, 'Retiro gratis', VAC ? 'En Caballito, desde ' + VD.DIA : 'José Bonifacio 256, Caballito']];
    s.innerHTML = '<div id="dkb">' + B.map(function (b) { return '<div><i>' + ic(b[0], 17, '#800020', 2) + '</i><span><b>' + b[1] + '</b><small>' + b[2] + '</small></span></div>'; }).join('') + '</div>';
  }

  /* ======================= CATEGORÍAS CON FOTO ======================= */
  function categorias() {
    var s = document.querySelector('#ns-section-drk_categorias');
    if (!s || s.querySelector('#dkcat')) return;
    var C = [['Proteínas', 'proteinas', 'proteinas'], ['Creatinas', 'creatinas', 'creatinas'], ['Pre-entrenos', 'pre-entrenos', 'pre-entrenos'],
      ['Aminoácidos', 'aminoacidos', 'aminoacidos'], ['Ganadores', 'ganadores-de-peso', 'ganadores'], ['Colágenos', 'colagenos', 'colagenos'],
      ['Vitaminas', 'vitaminas-y-minerales', 'vitaminas'], ['Combos', 'combos-y-promos', 'combos']];
    s.innerHTML = '<div id="dkcat"><button type="button" class="dkcat-fl dkcat-a" aria-label="Categorías anteriores">' + ic('<path d="M15 5l-7 7 7 7"/>', 18, 'currentColor', 2) + '</button>' +
      '<div class="dkcat-x">' + C.map(function (c) { return '<a href="/' + c[1] + '/"><img src="' + CAT + c[2] + '.webp" alt="" loading="lazy"><span>' + c[0] + '</span></a>'; }).join('') + '</div>' +
      '<button type="button" class="dkcat-fl dkcat-s" aria-label="Más categorías">' + ic(P.flecha, 18, 'currentColor', 2) + '</button></div>';
    var x = s.querySelector('.dkcat-x');
    s.querySelector('.dkcat-a').onclick = function () { x.scrollLeft -= 412; };
    s.querySelector('.dkcat-s').onclick = function () { x.scrollLeft += 412; };
  }

  /* ======================= TARJETAS ======================= */
  var AG = VAC ? 'Reservar' : 'Agregar al carrito';
  function tarjetas() {
    [].forEach.call(document.querySelectorAll('.js-product-container.product-item:not(.dkp)'), function (c) {
      if (c.closest('.js-product-form') && !c.classList.contains('js-item-product')) return;
      c.classList.add('dkp');
      var off = c.querySelector('.js-offer-percentage'), img = c.querySelector('.product-item-image-container');
      if (off && img && +off.textContent > 0 && !img.querySelector('.dkp-off')) {
        var b = document.createElement('span'); b.className = 'dkp-off'; b.textContent = off.textContent.trim() + '% OFF'; img.appendChild(b);
      }
      var w = c.querySelector('.js-open-quickshop-wording'); if (w) w.textContent = AG;
      var pd = c.querySelector('.product-item-payment-discount');
      if (pd && !pd.querySelector('.dkp-con')) {
        var n = pd.querySelector('.js-payment-discount-name-product');
        var con = document.createElement('span'); con.className = 'dkp-con'; con.textContent = 'con ' + (n ? n.textContent.trim() : 'Transferencia');
        if (n) n.style.display = 'none';
        pd.appendChild(con);
      }
    });
    [].forEach.call(document.querySelectorAll('.dkp .payment-discount-price-product, .dkp .product-installment-value'), function (e) { if (/,\d\d\s*$/.test(e.textContent)) e.textContent = e.textContent.replace(/,\d\d\s*$/, ''); });
    [].forEach.call(document.querySelectorAll('.dkp .js-open-quickshop-wording'), function (w) { if (w.textContent !== AG) w.textContent = AG; });
    [].forEach.call(document.querySelectorAll('.dkp input.js-addtocart'), function (b) { if (b.value === 'Comprar') b.value = AG; });
    [].forEach.call(document.querySelectorAll('.dkp .js-addtocart-text .btn'), function (b) { if (b.textContent.trim() === 'Comprar') b.textContent = AG; });
  }

  /* ======================= FICHA ======================= */
  function plata(t) { return +(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
  function fmt(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function ficha() {
    var sp = document.getElementById('single-product'); if (!sp) return;
    var pc = sp.querySelector('.js-price-container'); if (!pc) return;
    var html = document.documentElement;
    if (!sp.querySelector('#dkfp')) {
      html.classList.add('dkf');
      var h1 = sp.querySelector('.js-product-name');
      if (h1 && !sp.querySelector('.dkf-marca')) {
        var t = h1.textContent.trim(), k = t.indexOf(' - ');
        if (k > 0 && k < 30) { var m = document.createElement('span'); m.className = 'dkf-marca'; m.textContent = t.slice(0, k); h1.parentNode.insertBefore(m, h1); h1.textContent = t.slice(k + 3); }
      }
      var box = document.createElement('div'); box.id = 'dkfp';
      box.innerHTML = '<div class="dkfp-top"><span class="dkfp-big"></span><span class="dkfp-con">con transferencia</span><s></s><span class="dkfp-off"></span></div>' +
        '<div class="dkfp-tab"><div><span class="dkfp-lt">' + ic(P.banco, 15, '#1f6f3f', 2) + 'Transferencia · 15% OFF</span><span><b class="dkfp-t"></b> · <span class="dkfp-ah"></span></span></div>' +
        '<div><span class="dkfp-lc">' + ic(P.tarjeta, 15, '#800020', 2) + 'Tarjeta</span><span><b class="dkfp-l"></b> · <span class="dkfp-c"></span></span></div></div>' +
        '<button type="button" class="dkfp-mp">Ver todos los medios de pago</button>';
      pc.parentNode.insertBefore(box, pc);
      box.querySelector('.dkfp-mp').onclick = function () { var c = sp.querySelector('.js-product-payments-container'); if (c) c.click(); };
      var gal = sp.querySelector('.js-product-images');
      if (gal && !sp.querySelector('.dkf-sellos')) { var se = document.createElement('div'); se.className = 'dkf-sellos'; se.innerHTML = '<span>✓ 100% original</span><span>✓ Sellado de fábrica</span><span>✓ Vencimiento vigente</span>'; gal.appendChild(se); }
      var act = sp.querySelector('.product-actions');
      if (act) {
        var ya = document.createElement('button'); ya.type = 'button'; ya.className = 'dkf-ya';
        ya.innerHTML = '<i>' + ic('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', 16, '#e3c562', 2) + '</i>' + '<span><b>Comprar ahora</b><small>Directo al pago, sin pasar por el carrito</small></span>' + ic(P.flecha, 18, '#141414', 2.4);
        act.parentNode.insertBefore(ya, act.nextSibling);
        ya.onclick = function () {
          var b = sp.querySelector('.product-actions input.js-addtocart'); if (!b || b.disabled) return;
          ya.querySelector('b').textContent = 'Agregando…';
          var cnt = document.querySelector('.js-cart-widget-amount'), antes = cnt ? (parseInt(cnt.textContent, 10) || 0) : 0, n = 0;
          b.click();
          var iv = setInterval(function () {
            n++; var ahora = cnt ? (parseInt(cnt.textContent, 10) || 0) : 0;
            if (ahora > antes || n > 30) { clearInterval(iv); location.href = '/comprar/'; }
          }, 150);
        };
        var form = sp.querySelector('#product_form') || act.parentNode;
        var du = document.createElement('a'); du.className = 'dkf-dud'; du.target = '_blank'; du.rel = 'noopener';
        du.href = 'https://wa.me/' + WSP + '?text=' + encodeURIComponent('Hola Drakofit! Tengo una consulta sobre ' + (h1 ? h1.textContent.trim() : 'un producto') + ': ' + location.href.split('?')[0]);
        du.innerHTML = '<i>' + ic(P.wsp, 20, '#fff') + '</i><span><b>¿Dudas? Te asesoramos</b><small>Sabor, cómo tomarlo o qué combinar.</small></span><em>›</em>';
        form.parentNode.insertBefore(du, form.nextSibling);
      }
      var bar = document.createElement('div'); bar.id = 'dkfb';
      bar.innerHTML = '<span class="dkfb-p"><b></b><small>con transferencia</small></span><button type="button">Agregar</button><a href="' + du.href + '" target="_blank" rel="noopener" aria-label="Consultar por WhatsApp">' + ic(P.wsp, 22, '#fff') + '</a>';
      document.body.appendChild(bar);
      bar.querySelector('button').onclick = function () { var b = sp.querySelector('.product-actions input.js-addtocart'); if (b && !b.disabled) b.click(); };
      if ('IntersectionObserver' in window && act) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { bar.classList.toggle('ve', !e.isIntersecting && e.boundingClientRect.top < 0); }); }).observe(act);
      }
    }
    /* precios (se actualizan cuando cambia el sabor) */
    var pd = sp.querySelector('#price_display'), tr = sp.querySelector('.product-payment-discount-price .js-payment-discount-price-product'),
      cp = sp.querySelector('#compare_price_display'), cu = sp.querySelector('.js-installment-price'), cn = sp.querySelector('.product-installment-amount, .js-installment-amount'),
      of = sp.querySelector('.product-price-main .js-offer-percentage');
    var lista = plata(pd && pd.textContent), transf = tr ? plata(tr.textContent) : lista * 0.85;
    var comp = cp && cp.style.display !== 'none' ? plata(cp.textContent) : 0;
    var b2 = document.getElementById('dkfp'); if (!b2 || !lista) return;
    function pon(sel, txt) { var e = b2.querySelector(sel); if (e && e.textContent !== txt) e.textContent = txt; }
    pon('.dkfp-big', fmt(transf)); pon('.dkfp-t', fmt(transf)); pon('.dkfp-ah', 'ahorrás ' + fmt(lista - transf));
    pon('s', comp > lista ? fmt(comp) : fmt(lista)); pon('.dkfp-l', fmt(lista));
    var nc = cn ? parseInt(cn.textContent, 10) || 3 : 3; pon('.dkfp-c', nc + ' x ' + (cu ? cu.textContent.trim().replace(/,\d\d$/, '') : fmt(lista / 3)) + ' sin interés');
    var o = of && of.offsetParent !== null || (of && +of.textContent > 0) ? of.textContent.trim() : '';
    var oe = b2.querySelector('.dkfp-off'); oe.style.display = o && +o > 0 ? '' : 'none'; pon('.dkfp-off', o + '% OFF');
    var fb = document.querySelector('#dkfb b'); if (fb && fb.textContent !== fmt(transf)) fb.textContent = fmt(transf);
    var add = sp.querySelector('.product-actions input.js-addtocart'), sin = !add || add.disabled || /sin stock/i.test(add.value);
    var ya2 = sp.querySelector('.dkf-ya'); if (ya2) ya2.style.display = sin ? 'none' : '';
    var fbb = document.getElementById('dkfb'); if (fbb) fbb.style.visibility = sin ? 'hidden' : '';
  }

  function todo() { armarEncabezado(); beneficios(); categorias(); tarjetas(); ficha(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todo); else todo();
  setInterval(function () { franja(); }, 200);
  setInterval(todo, 1000);
})();

/* Drakofit · sumar un producto al carrito con un toque, sin entrar a la ficha.
   Lo usan "Llevá también" (ficha) y "Sumale" (carrito).
   - drkSumar.datos(url, cb): lee la ficha del producto (nombre, foto, sabores con stock y precio con transferencia).
   - drkSumar.agregar(datos, idVariante, boton): lo agrega con la misma función que usa el botón "Agregar al carrito"
     del tema y abre el carrito. Si algo falla, lleva a la ficha del producto. */
(function () {
  if (window.drkSumar) return;
  function num(t) { return parseFloat(String(t || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
  var cache = {};

  function datos(url, cb) {
    var c = cache[url];
    if (c && c !== 'cargando') return cb(c);
    if (c === 'cargando') { setTimeout(function () { datos(url, cb); }, 400); return; }
    try { var g = JSON.parse(sessionStorage.getItem('dkSum' + url) || 'null'); if (g && Date.now() - g.t < 1800000) { cache[url] = g; return cb(g); } } catch (e) { }
    cache[url] = 'cargando';
    fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html');
      var cont = d.querySelector('#single-product [data-variants], #single-product .js-product-container[data-variants], [data-variants]');
      var vs = []; try { vs = JSON.parse(cont.getAttribute('data-variants')); } catch (e) { vs = []; }
      var n = d.querySelector('.js-product-name');
      var nom = n ? n.textContent.trim().replace(/\s+-\s+/, ' · ') : '';
      var im = d.querySelector('.js-product-slide-img'), src = '';
      if (im) src = (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '').split(',')[0].trim().split(' ')[0] || im.getAttribute('data-src') || im.getAttribute('src') || '';
      var lab = d.querySelector('.js-product-variants-group .form-label, .js-product-variants-group label');
      var o = {
        t: Date.now(), url: url, nombre: nom, img: src,
        etiqueta: lab ? lab.textContent.replace(/:.*$/, '').trim() : 'Sabor',
        pid: vs.length ? vs[0].product_id : 0,
        variantes: vs.filter(function (v) { return v.available && v.is_visible !== false; }).map(function (v) {
          return { id: v.id, nombre: [v.option0, v.option1, v.option2].filter(Boolean).join(' / '), precio: num(v.price_with_payment_discount_short) || v.price_number * 0.85 };
        })
      };
      /* chocolate primero (el más pedido) */
      o.variantes.sort(function (x, y) { return (/choco/i.test(y.nombre) ? 1 : 0) - (/choco/i.test(x.nombre) ? 1 : 0); });
      if (!o.pid || !o.variantes.length || !o.nombre) { cache[url] = null; return cb(null); }
      cache[url] = o; try { sessionStorage.setItem('dkSum' + url, JSON.stringify(o)); } catch (e) { }
      cb(o);
    }).catch(function () { cache[url] = null; cb(null); });
  }

  function abrirCarrito() {
    if (document.querySelector('#modal-cart.modal-show, #modal-cart.show, #modal-cart[style*="block"]')) return;
    var b = document.querySelector('#ajax-cart [data-target="#modal-cart"], .js-cart-container .js-modal-open-private, [data-target="#modal-cart"]');
    if (b) b.click();
  }

  function agregar(o, vid, boton) {
    var ir = function () { location.href = o.url; };
    if (!window.LS || typeof LS.addToCartEnhanced !== 'function') return ir();
    var txt = boton ? boton.innerHTML : '';
    if (boton) { boton.disabled = true; boton.textContent = 'Agregando…'; }
    var caja = document.createElement('div'); caja.style.display = 'none'; caja.className = 'js-product-container';
    caja.innerHTML = '<form class="js-product-form" method="post" action="/comprar/">' +
      '<input type="hidden" name="add_to_cart" value="' + o.pid + '"><input type="hidden" name="variant_id" value="' + vid + '">' +
      '<input type="hidden" name="quantity" value="1"><input type="submit" class="js-addtocart js-prod-submit-form" value="Agregar"></form>';
    document.body.appendChild(caja);
    var listo = false;
    function fin(ok) {
      if (listo) return; listo = true; caja.remove();
      if (ok === false) return ir();
      var bd = document.querySelector('.js-cart-widget-amount'); if (bd && ok === true) bd.textContent = (parseInt(bd.textContent, 10) || 0) + 1;
      if (boton) { boton.textContent = '✓ Agregado'; setTimeout(function () { boton.disabled = false; boton.innerHTML = txt; }, 1800); }
      setTimeout(abrirCarrito, 300);
    }
    setTimeout(function () { fin('tarde'); }, 9000); /* si no avisa, no lo mandamos a la ficha (podría duplicarse) */
    try { LS.addToCartEnhanced(caja.querySelector('form'), '', '', '', true, function () { fin(true); }, function () { fin(false); }); }
    catch (e) { fin(false); }
  }

  /* selector de sabor chiquito (solo si hay más de uno con stock) */
  function selector(o, cls) {
    if (o.variantes.length < 2) return '';
    return '<select class="' + cls + '" aria-label="Elegí ' + o.etiqueta.toLowerCase() + '">' + o.variantes.map(function (v) {
      return '<option value="' + v.id + '">' + v.nombre.replace(/</g, '&lt;') + '</option>';
    }).join('') + '</select>';
  }

  window.drkSumar = { datos: datos, agregar: agregar, selector: selector };
})();

/* Drakofit · carrito lateral como el diseño (tablero: Cel-carrito / Web-carrito / Carrito-vacio / Carrito-gratis).
   El carrito de Ipanema no se puede cambiar por dentro, así que acá se re-estiliza y se le suman piezas:
   - Cabecera "TU CARRITO" con la cantidad en dorado.
   - Franja compacta: envío gratis (barra con el dragón, CABA / Resto del país) + "Sale hoy si comprás en hh:mm:ss".
   - Voucher "Si comprás ahora" (Comprás · Despachamos · Te llega) con reloj hasta las 11:00.
   - Productos con precio con transferencia, cantidad y "Quitar" (los botones son los reales del tema).
   - Calculá tu envío y cupón (los reales del tema, con otra ropa).
   - Pie: precio con transferencia (grande) y con tarjeta, y un solo botón "Finalizar compra" al checkout real.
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
    M + ' .modal-body,#quickshop-modal .modal-body{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}',
    M + ',#quickshop-modal{overscroll-behavior:contain}',
    /* franja compacta: envío gratis + despacho (pedido del dueño 16/12: que se vean los productos) */
    '#dkg{position:relative;border:1px solid #ece6df;border-radius:14px;background:#fbf8f4;padding:13px 14px 12px;transition:background .4s,border-color .4s}',
    '#dkg.ok{background:#fff8ec;border-color:#e9c98a}',
    '#dkg .g-a{display:flex;align-items:center;gap:8px}',
    '#dkg .g-ck{display:none;flex:none;width:24px;height:24px;border-radius:50%;background:#1f6f3f;place-items:center}',
    '#dkg.ok .g-ck{display:grid}',
    '#dkg .g-t{margin:0;flex:1;min-width:0;font-size:15.5px;font-weight:600;line-height:1.3}',
    '#dkg .g-t b{color:#800020;font-weight:800}#dkg.ok .g-t b{color:#1f6f3f}',
    '#dkg .g-zs{flex:none;display:flex;gap:4px}',
    '#dkg .g-z{height:28px;padding:0 10px;border-radius:999px;border:1px solid #ddd5cc;background:#fff;color:#4a4540;font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:background .15s,color .15s,border-color .15s}',
    '#dkg .g-z.on{border-color:#800020;background:#800020;color:#fff}',
    '#dkg .g-b{position:relative;height:32px;margin:10px 0 0;border-radius:16px;background:#ede4da;box-shadow:inset 0 1px 3px rgba(0,0,0,.12);overflow:hidden}',
    '#dkg .g-f{position:absolute;left:0;top:0;bottom:0;width:66px;border-radius:16px;background:linear-gradient(90deg,#5c0017,#800020 55%,#a3122f);transition:width .7s cubic-bezier(.2,.7,.2,1);overflow:hidden}',
    '#dkg .g-br{display:none;position:absolute;top:0;bottom:0;left:0;width:16%;background:linear-gradient(90deg,transparent,rgba(232,197,90,.45),transparent);animation:dkBrillo 2.4s ease-in-out infinite}',
    '#dkg .g-gr{display:none;position:absolute;left:14px;top:0;line-height:32px;font-family:' + F + ';font-size:14px;font-weight:600;letter-spacing:1px;color:#fff;text-transform:uppercase;white-space:nowrap}',
    '#dkg.ok .g-br,#dkg.ok .g-gr{display:block}',
    '#dkg .g-fig{position:absolute;right:10px;top:1px;width:47.25px;height:30px;background:url(' + A + 'drag-blanco.webp) no-repeat 0 0/425.25px 30px;animation:dkDragS 1.26s steps(9) infinite,dkFlota 1.26s ease-in-out infinite}',
    '#dkg.ok .g-fig{background-image:url(' + A + 'drag-oro.webp)}',
    '@keyframes dkDragS{from{background-position:0 0}to{background-position:-425.25px 0}}',
    '@keyframes dkFlota{0%,100%{transform:translateY(0)}50%{transform:translateY(-1px)}}',
    '@keyframes dkBrillo{from{transform:translateX(-150%)}to{transform:translateX(650%)}}',
    '#dkdp{display:flex;align-items:center;gap:9px;margin-top:11px;padding-top:10px;border-top:1px dashed #e6dccf;font-size:14.5px;line-height:1.35;color:#4a4540}',
    '#dkdp svg{flex:none}',
    '#dkdp b{color:#141414;font-weight:700}',
    '#dkdp .d-r{display:inline-flex;gap:3px;font-family:' + F + ';font-size:15px;font-weight:600;vertical-align:1px}',
    '#dkdp .d-r b{background:#141414;color:#d4af37;border-radius:4px;padding:1px 5px;font-weight:600}',
    '#dkdp .d-r b:last-child{animation:cdParpa 1s steps(2,start) infinite}',
    '@keyframes cdParpa{50%{opacity:.35}}',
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
    M + ' .js-cart-item-subtotal{display:none!important}',
    '.dkcar-tj{order:2;margin-top:2px;font-family:Inter,Arial,sans-serif;font-size:12px;font-weight:500;color:#8a847c;white-space:nowrap}',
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
    /* pie: precios claros + un solo botón al checkout (pedido del dueño 16/12) */
    '#dkcar-pie{flex:none;padding:12px 16px 10px;border-top:1px solid #ece6df;background:#fff;box-shadow:0 -8px 20px rgba(0,0,0,.05)}',
    '#dkcar-pie .p-r{display:flex;justify-content:space-between;align-items:center;gap:10px}',
    '#dkcar-pie .p-n{display:block;font-size:14px;font-weight:700;color:#1f6f3f}',
    '#dkcar-pie .p-ah{display:block;font-size:12px;font-weight:600;color:#1f6f3f}',
    '#dkcar-pie .tr .p-m{font-family:' + F + ';font-size:26px;font-weight:600;line-height:1;color:#1f6f3f}',
    '#dkcar-pie .tj{margin-top:6px;padding-top:6px;border-top:1px dashed #ece6df;font-size:12.5px;color:#6b665f}',
    '#dkcar-pie .tj .p-m{font-size:14px;font-weight:600;color:#4a4540}',
    '#dkcar-pie .p-go{display:flex;width:100%;align-items:center;justify-content:center;gap:10px;height:54px;margin-top:10px;border:0;border-radius:10px;background:#800020;color:#fff;font-family:' + F + ';font-size:20px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;box-shadow:0 6px 16px rgba(128,0,32,.28);transition:filter .15s}',
    '#dkcar-pie .p-go:hover{filter:brightness(1.12)}#dkcar-pie .p-go[disabled]{opacity:.5;cursor:not-allowed}',
    '#dkcar-pie .p-c{display:flex;justify-content:center;align-items:center;gap:5px;margin-top:7px;font-size:11px;color:#8a847c;text-align:center}',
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
      '<section id="dkg" aria-live="polite"><div class="g-a"><span class="g-ck">' + ic('<path d="M5 12l5 5 9-10"/>', 14, '#fff', 3) + '</span><p class="g-t"></p>' +
      '<span class="g-zs"><button type="button" class="g-z" data-z="caba">CABA</button><button type="button" class="g-z" data-z="pais">Resto del país</button></span></div>' +
      '<div class="g-b" aria-hidden="true"><div class="g-f"><span class="g-br"></span><span class="g-gr">¡Envío gratis!</span><span class="g-fig"></span></div></div>' +
      '<div id="dkdp">' + ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M10 2h4"/>', 20, '#800020') + '<span class="d-tx"></span></div></section>';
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
      pie.innerHTML = '<div class="p-r tr"><span><span class="p-n">Con transferencia</span><span class="p-ah"></span></span><span class="p-m p-tv"></span></div>' +
        '<div class="p-r tj"><span>Con tarjeta · <span class="p-cu"></span></span><span class="p-m p-tt"></span></div>' +
        '<button type="button" class="p-go" data-pagar="1">' + (window.drkVac && drkVac() ? 'Finalizar reserva ' : 'Finalizar compra ') + ic('<path d="M5 12h14M13 6l6 6-6 6"/>', 20, '#fff', 2.4) + '</button>' +
        '<div class="p-c">' + ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', 12, '#8a847c') + (window.drkVac && drkVac() ? '<span class="p-vac">Pagás ahora · despachamos desde ' + drkVacDatos.DIA + '</span>' : 'Compra segura · elegís cómo pagar en el próximo paso') + '</div>';
      form.appendChild(pie);
      pie.addEventListener('click', function (e) {
        var b = e.target.closest('[data-pagar]'); if (!b || b.disabled) return;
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
        var tr = it.querySelector('.dkcar-tr'), tj = it.querySelector('.dkcar-tj');
        if (!tr) { tr = document.createElement('span'); tr.className = 'dkcar-tr'; sEl.parentNode.appendChild(tr); }
        if (!tj) { tj = document.createElement('span'); tj.className = 'dkcar-tj'; sEl.parentNode.appendChild(tj); }
        var esRegalo = it.getAttribute('data-gift') === 'true', vt = num(sEl.textContent);
        pon(tr, esRegalo ? '' : plata(vt * (1 - DESC)) + '<small>con transferencia</small>');
        pon(tj, esRegalo ? sEl.textContent : 'Tarjeta ' + plata(vt));
      }
    });
    var n = m.querySelector('.dkcar-n');
    if (n) { n.style.display = cant ? '' : 'none'; pon(n, String(cant)); }
    var top = document.getElementById('dkcar-top'), pie = document.getElementById('dkcar-pie');
    if (top) top.style.display = lleno ? '' : 'none';
    if (pie) pie.style.display = lleno ? '' : 'none';
    var x = pasos();
    var va = m.querySelector('#dkcar-v .v-at');
    var vac = !!(window.drkVac && drkVac());
    pon(va, vac ? '<b>Estamos de vacaciones</b> · reservá ahora y despachamos desde ' + drkVacDatos.DIA : x.hoy ? '<b>Despachamos hoy</b> si comprás antes de las 11:00 · enviamos a todo el país'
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
      pon(g.querySelector('.g-t'), ok ? '¡Tu envío es <b>gratis</b>!' : 'Te faltan <b>' + plata(tope - sub) + '</b> para envío gratis');
      g.querySelector('.g-f').style.width = 'max(66px, ' + (p * 100).toFixed(1) + '%)';
      g.querySelectorAll('.g-z').forEach(function (b) { b.classList.toggle('on', b.dataset.z === z); });
    }
    /* vacaciones: si eligió retirar por el depósito, hablar de retiro y no de despacho */
    var ret = vac && [].some.call(m.querySelectorAll('[data-shipping-type="pickup"]'), function (l) {
      var i = l.querySelector('input[type=radio]') || (l.previousElementSibling && l.previousElementSibling.matches('input[type=radio]') ? l.previousElementSibling : null);
      return /dep[oó]sito/i.test(l.textContent) && (l.classList.contains('selected') || !!(i && i.checked));
    });
    if (vac && pie) pon(pie.querySelector('.p-vac'), 'Pagás ahora · ' + (ret ? 'retirás' : 'despachamos') + ' desde ' + drkVacDatos.DIA);
    var dp = document.getElementById('dkdp');
    if (dp) {
      var dia = x.salida === 'Hoy' ? 'hoy' : x.salida === 'Mañana' ? 'mañana' : 'el ' + x.salida.toLowerCase();
      pon(dp.querySelector('.d-tx'), vac ? (ret ? 'Estamos de vacaciones: <b>retirás tu reserva desde ' + drkVacDatos.DIA + '</b>' : 'Estamos de vacaciones: tu reserva <b>sale desde ' + drkVacDatos.DIA + '</b>') : (x.hoy ? 'Sale <b>hoy</b> si comprás en <span class="d-r"><b>' + x.hh + '</b>:<b>' + x.mm + '</b>:<b>' + x.ss + '</b></span>'
        : 'Sale <b>' + dia + '</b>') + (z === 'caba' ? ' · en CABA <b>te llega ' + dia + '</b>' : ' · llega en 3 a 6 días hábiles'));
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

  /* celular: con el carrito (o la ventanita de agregar) abierto, la página de atrás no se mueve.
     El tema no la traba y en iPhone el dedo arrastraba la home en vez del carrito. */
  function trabar(on) {
    var b = document.body, h = document.documentElement;
    if (on && b.dataset.dkLock === undefined) {
      var y = window.scrollY || h.scrollTop || 0;
      b.dataset.dkLock = y;
      b.style.position = 'fixed'; b.style.top = -y + 'px'; b.style.left = '0'; b.style.right = '0'; b.style.width = '100%'; b.style.overflow = 'hidden';
      h.style.overflow = 'hidden';
    } else if (!on && b.dataset.dkLock !== undefined) {
      var y0 = +b.dataset.dkLock; delete b.dataset.dkLock;
      b.style.position = b.style.top = b.style.left = b.style.right = b.style.width = b.style.overflow = '';
      h.style.overflow = '';
      window.scrollTo(0, y0);
      setTimeout(function () { if (Math.abs(window.scrollY - y0) > 2) window.scrollTo(0, y0); }, 60);
    }
  }
  function revisarTraba() {
    var ab = [].some.call(document.querySelectorAll('#modal-cart, #quickshop-modal'), function (x) { return x.classList.contains('modal-show'); });
    trabar(ab);
  }
  new MutationObserver(revisarTraba).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });

  function ciclo() {
    var m = document.querySelector(M); if (!m) return;
    try { if (!m.dataset.dkcar) armar(m); pintar(m); } catch (e) { }
  }
  ciclo();
  setInterval(ciclo, 500);
})();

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

/* Drakofit · descripción del producto más dinámica (solo en la web nueva).
   No cambia el texto que está cargado en Tienda Nube: lo lee de la descripción armada
   (marca, título, datos, "Lo que vas a notar", "Cómo tomarlo", "Lo que aporta", sellos, aviso legal)
   y lo vuelve a mostrar con este diseño:
   - Datos clave en tarjetas que aparecen al bajar.
   - Beneficios en tarjetas con ícono que se deslizan con el dedo (en compu, en fila).
   - Pestañas: Cómo tomarlo · Qué aporta · Info importante.
   - Sellos de confianza (el de "Envío 24-48 h" pasa a "Sale hoy pidiendo antes de las 11").
   Si una descripción no tiene ese formato (texto simple), solo se le da mejor letra y aire. */
(function () {
  if (window.__drkDesc) return; window.__drkDesc = 1;
  var F = 'Oswald,"Arial Narrow",sans-serif', I = 'Inter,Arial,sans-serif';
  var R = '#800020', N = '#141414', G = '#c9a227', GR = '#f6f4f1', BD = '#ece6df';

  function svg(p) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var IC = {
    rayo: svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    sube: svg('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
    escudo: svg('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'),
    gota: svg('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'),
    corazon: svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    reloj: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    hoja: svg('<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>'),
    estrella: svg('<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'),
    paquete: svg('<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>'),
    camion: svg('<path d="M1 6h13v10H1z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>')
  };
  var CLAVES = [
    [/whey|prote[ií]na|proteico/i, 'sube'],
    [/creatina/i, 'rayo'],
    [/omega|card[ií]o|coraz/i, 'corazon'],
    [/hueso|[oó]se[ao]|calcio/i, 'escudo'],
    [/defensa|inmun/i, 'corazon'],
    [/mejor precio|todo junto|un solo pedido|mismo env[ií]o/i, 'paquete'],
    [/\bsol\b|solar/i, 'hoja'],
    [/fuerza|potencia|energ|rendim|intens|explosi/i, 'rayo'],
    [/m[uú]scul|volumen|recuper|desarroll|crecim|masa|tono/i, 'sube'],
    [/cient|estudi|respaldo|calidad|original|confian|certific|garant/i, 'escudo'],
    [/pur[ao]|sabor|disuel|disoluci|textura|mezcl|bebida|hidrat|agua/i, 'gota'],
    [/inmun|salud|articul|piel|col[aá]geno|cardio|coraz|bienestar|descanso|sue[ñn]o/i, 'corazon'],
    [/r[aá]pid|absorc|instant|pr[aá]ctic|f[aá]cil|c[oó]mod/i, 'reloj'],
    [/natural|vegan|veget|planta|org[aá]nic/i, 'hoja'],
    [/combo|pack|incluye|ahorr/i, 'paquete']
  ];
  function icono(t) { for (var i = 0; i < CLAVES.length; i++) if (CLAVES[i][0].test(t)) return IC[CLAVES[i][1]]; return IC.estrella; }

  /* texto limpio: solo deja <b> (sin colores ni estilos) */
  function limpio(el) {
    var c = el.cloneNode(true);
    c.querySelectorAll('*').forEach(function (x) {
      if (/^(B|STRONG)$/.test(x.tagName)) { [].slice.call(x.attributes).forEach(function (a) { x.removeAttribute(a.name); }); return; }
      if (x.tagName === 'BR') return;
      x.replaceWith(document.createTextNode(x.textContent));
    });
    return c.innerHTML.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function txt(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* lee la descripción armada; si no tiene el formato, devuelve null */
  function leer(d) {
    var h3s = d.querySelectorAll('h3'); if (h3s.length < 2) return null;
    var o = { marca: '', titulo: '', intro: '', datos: [], benef: null, pasos: null, aporta: null, sellos: [], legal: '' };
    var h2 = d.querySelector('h2');
    if (h2) {
      o.titulo = txt(h2);
      var cab = h2.parentNode, pill = h2.previousElementSibling;
      if (pill) o.marca = txt(pill);
      var p = cab.querySelector('p'); if (p) o.intro = limpio(p);
      /* datos: la fila de tarjetitas que viene después del encabezado */
      var fila = cab.nextElementSibling;
      if (fila && !fila.querySelector('h3')) {
        [].forEach.call(fila.children, function (t) {
          var k = t.children; if (k.length >= 2) o.datos.push({ v: txt(k[0]), l: txt(k[1]) });
        });
      }
    }
    [].forEach.call(h3s, function (h) {
      var sec = h.parentNode, tit = txt(h), cuerpo = h.nextElementSibling; if (!cuerpo) return;
      if (sec.querySelector('span[style*="50%"]')) {
        o.pasos = { t: tit, items: [] };
        [].forEach.call(cuerpo.children, function (r) { var s = r.querySelectorAll(':scope > span'); var u = s[s.length - 1]; if (u) o.pasos.items.push(limpio(u)); });
      } else if (/◆|•/.test(cuerpo.textContent)) {
        o.aporta = { t: tit, items: [] };
        [].forEach.call(cuerpo.children, function (r) { var x = limpio(r).replace(/^[◆•]\s*/, ''); if (x) o.aporta.items.push(x); });
      } else if (cuerpo.querySelector('b')) {
        o.benef = { t: tit, items: [] };
        [].forEach.call(cuerpo.children, function (c) {
          var b = c.querySelector('b'); if (!b) return;
          var resto = c.cloneNode(true); var bb = resto.querySelector('b'); bb.remove();
          o.benef.items.push({ t: txt(b), d: txt(resto) });
        });
      }
    });
    d.querySelectorAll('span').forEach(function (s) {
      if (/^✓/.test(txt(s)) && !s.querySelector('span')) o.sellos.push(txt(s).replace(/^✓\s*/, ''));
    });
    var ps = d.querySelectorAll('p'); var ult = ps[ps.length - 1];
    if (ult && /suplemento dietario|consult[aá] a tu m[eé]dico/i.test(ult.textContent)) o.legal = txt(ult);
    if (!o.benef && !o.pasos && !o.aporta) return null;
    return o;
  }

  function sello(t) {
    if (/env[ií]o\s*24|sale hoy/i.test(t)) return { t: window.drkVac && drkVac() ? 'Reservá ahora: sale desde ' + drkVacDatos.DIA : 'Sale hoy pidiendo antes de las 11', i: IC.camion };
    if (/original/i.test(t)) return { t: t, i: IC.escudo };
    if (/sellado/i.test(t)) return { t: t, i: IC.paquete };
    if (/vencim/i.test(t)) return { t: t, i: IC.reloj };
    return { t: t, i: IC.estrella };
  }

  function armar(o) {
    var h = '';
    h += '<div class="dkd-cab dkd-in">' + (o.marca ? '<span class="dkd-pill">' + esc(o.marca) + '</span>' : '') +
      (o.intro ? '<p class="dkd-intro">' + o.intro + '</p>' : '') + '</div>';
    if (o.datos.length) h += '<div class="dkd-datos">' + o.datos.map(function (x, i) {
      return '<div class="dkd-dato dkd-in" style="--d:' + (i * 70) + 'ms"><b>' + esc(x.v) + '</b><span>' + esc(x.l) + '</span></div>';
    }).join('') + '</div>';
    if (o.benef && o.benef.items.length) {
      h += '<section class="dkd-sec dkd-in"><h3>' + esc(o.benef.t) + '</h3><div class="dkd-ben" tabindex="0" aria-label="' + esc(o.benef.t) + '">' +
        o.benef.items.map(function (x) {
          return '<article class="dkd-card"><i>' + icono(x.t + ' ' + x.d) + '</i><b>' + esc(x.t) + '</b><p>' + esc(x.d) + '</p></article>';
        }).join('') + '</div>' +
        (o.benef.items.length > 1 ? '<div class="dkd-dots" aria-hidden="true">' + o.benef.items.map(function (_, i) { return '<span' + (i ? '' : ' class="on"') + '></span>'; }).join('') + '</div>' : '') +
        '</section>';
    }
    var tabs = [];
    if (o.pasos && o.pasos.items.length) tabs.push({ t: o.pasos.t, h: '<ol class="dkd-pasos">' + o.pasos.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' });
    if (o.aporta && o.aporta.items.length) tabs.push({ t: o.aporta.t, h: '<ul class="dkd-aporta">' + o.aporta.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' });
    if (o.legal) tabs.push({ t: 'Importante', h: '<p class="dkd-legal">' + esc(o.legal) + '</p>' });
    if (tabs.length) {
      h += '<section class="dkd-sec dkd-in"><div class="dkd-tabs" role="tablist">' + tabs.map(function (x, i) {
        return '<button type="button" role="tab" aria-selected="' + (i ? 'false' : 'true') + '" data-i="' + i + '">' + esc(x.t) + '</button>';
      }).join('') + '</div>' + tabs.map(function (x, i) {
        return '<div class="dkd-panel" role="tabpanel"' + (i ? ' hidden' : '') + '>' + x.h + '</div>';
      }).join('') + '</section>';
    }
    if (o.sellos.length) h += '<div class="dkd-sellos dkd-in">' + o.sellos.map(function (s) {
      var x = sello(s); return '<span>' + x.i + esc(x.t) + '</span>';
    }).join('') + '</div>';
    return h;
  }

  var css = [
    '.dkd{font-family:' + I + ';color:' + N + ';line-height:1.55;max-width:1040px;margin:0 auto}',
    '.dkd b{font-weight:700}',
    '.dkd-pill{display:inline-block;background:' + R + ';color:#fff;border-radius:999px;padding:4px 12px;font-family:' + F + ';font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}',
    '.dkd-intro{margin:12px 0 0;font-size:16px;color:#3d3833;max-width:680px}.dkd-intro b{color:' + R + '}',
    '.dkd-datos{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:20px 0 6px}',
    '.dkd-dato{background:' + GR + ';border-radius:14px;padding:14px 10px;text-align:center}',
    '.dkd-dato b{display:block;font-family:' + F + ';font-size:24px;font-weight:600;line-height:1.1;color:' + N + '}',
    '.dkd-dato span{display:block;margin-top:4px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#6b665f}',
    '.dkd-sec{margin-top:28px}',
    '.dkd h3{display:flex;align-items:center;gap:12px;margin:0 0 14px;font-family:' + F + ';font-size:19px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:' + N + '}',
    '.dkd h3:after{content:"";flex:none;width:38px;height:2px;background:' + G + '}',
    '.dkd-ben{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0;padding:2px 2px 8px;outline:0}',
    '.dkd-ben::-webkit-scrollbar{display:none}',
    '.dkd-card{flex:0 0 80%;scroll-snap-align:start;background:#fff;border:1px solid ' + BD + ';border-radius:16px;padding:18px 16px 16px;box-shadow:0 6px 18px rgba(20,20,20,.05);transition:transform .25s,box-shadow .25s}',
    '.dkd-card i{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:' + R + ';color:#fff;margin-bottom:10px}',
    '.dkd-card b{display:block;font-size:15.5px;margin-bottom:4px}',
    '.dkd-card p{margin:0;font-size:14px;color:#4a4540}',
    '.dkd-dots{display:flex;justify-content:center;gap:6px;margin-top:10px}',
    '.dkd-dots span{width:7px;height:7px;border-radius:99px;background:#d9d2c8;transition:width .25s,background .25s}',
    '.dkd-dots span.on{width:20px;background:' + R + '}',
    '.dkd-tabs{display:flex;gap:6px;background:' + GR + ';border-radius:12px;padding:4px;overflow-x:auto;scrollbar-width:none}',
    '.dkd-tabs::-webkit-scrollbar{display:none}',
    '.dkd-tabs button{flex:1 1 auto;border:0;background:transparent;border-radius:9px;padding:10px 8px;font-family:' + F + ';font-size:13px;white-space:nowrap;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#6b665f;cursor:pointer;transition:background .2s,color .2s}',
    '.dkd-tabs button[aria-selected="true"]{background:' + N + ';color:#fff}',
    '.dkd-panel{padding:16px 4px 4px;animation:dkdF .3s ease}',
    '.dkd-pasos{list-style:none;margin:0;padding:0;counter-reset:p}',
    '.dkd-pasos li{counter-increment:p;position:relative;padding:2px 0 14px 42px;font-size:15px;color:#3d3833}',
    '.dkd-pasos li:before{content:counter(p);position:absolute;left:0;top:0;width:28px;height:28px;border-radius:50%;background:' + N + ';color:#fff;font-family:' + F + ';font-size:14px;display:flex;align-items:center;justify-content:center}',
    '.dkd-pasos li:not(:last-child):after{content:"";position:absolute;left:13.5px;top:32px;bottom:2px;width:1px;background:' + BD + '}',
    '.dkd-pasos b,.dkd-aporta b{color:' + N + '}',
    '.dkd-aporta{list-style:none;margin:0;padding:0}',
    '.dkd-aporta li{position:relative;padding:10px 0 10px 28px;border-bottom:1px solid ' + BD + ';font-size:15px;color:#3d3833}',
    '.dkd-aporta li:last-child{border-bottom:0}',
    '.dkd-aporta li:before{content:"";position:absolute;left:4px;top:17px;width:9px;height:9px;transform:rotate(45deg);background:' + G + '}',
    '.dkd-legal{margin:0;font-size:13px;line-height:1.6;color:#6b665f}',
    '.dkd-sellos{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:26px}',
    '.dkd-sellos span{display:flex;align-items:center;gap:8px;background:' + GR + ';border-radius:12px;padding:10px 12px;font-size:12.5px;font-weight:600;color:' + N + ';line-height:1.25}',
    '.dkd-sellos svg{flex:none;width:18px;height:18px;color:' + R + '}',
    /* aparecer al bajar */
    '.dkd .dkd-in{opacity:0;transform:translateY(14px);transition:opacity .5s ease var(--d,0ms),transform .5s ease var(--d,0ms)}',
    '.dkd .dkd-in.vis{opacity:1;transform:none}',
    '@keyframes dkdF{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '@media (prefers-reduced-motion:reduce){.dkd .dkd-in{opacity:1;transform:none;transition:none}.dkd-panel{animation:none}}',
    /* compu */
    '@media (min-width:768px){.dkd-ben{overflow:visible;flex-wrap:wrap}' +
      '.dkd-card{flex:1 1 200px}.dkd-card:hover{transform:translateY(-4px);box-shadow:0 12px 26px rgba(20,20,20,.09)}.dkd-dots{display:none}' +
      '.dkd-tabs{display:inline-flex}.dkd-tabs button{flex:0 0 auto;padding:10px 18px;font-size:14px}}',
    /* descripciones de texto simple: mejor letra y aire */
    '.dkd-simple{font-family:' + I + ';font-size:15px;line-height:1.65;color:#3d3833;max-width:760px}',
    '.dkd-simple p{margin:0 0 12px}.dkd-simple b,.dkd-simple strong{color:' + N + '}'
  ].join('');

  function activar(box) {
    /* aparecer al bajar */
    var els = box.querySelectorAll('.dkd-in');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      els.forEach(function (e) { io.observe(e); });
    } else els.forEach(function (e) { e.classList.add('vis'); });
    /* puntitos del carrusel de beneficios */
    var ben = box.querySelector('.dkd-ben'), dots = box.querySelectorAll('.dkd-dots span');
    if (ben && dots.length) ben.addEventListener('scroll', function () {
      var cards = ben.children, best = 0, min = 1e9;
      for (var i = 0; i < cards.length; i++) { var dx = Math.abs(cards[i].offsetLeft - cards[0].offsetLeft - ben.scrollLeft); if (dx < min) { min = dx; best = i; } }
      if (ben.scrollLeft + ben.clientWidth >= ben.scrollWidth - 4) best = cards.length - 1;
      dots.forEach(function (d, i) { d.classList.toggle('on', i === best); });
    }, { passive: true });
    /* pestañas */
    var bts = box.querySelectorAll('.dkd-tabs button'), pans = box.querySelectorAll('.dkd-panel');
    bts.forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.i;
        bts.forEach(function (x, j) { x.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
        pans.forEach(function (p, j) { p.hidden = j !== i; });
      };
    });
  }

  function ciclo() {
    var sp = document.querySelector('#single-product'); if (!sp) return;
    var d = sp.querySelector('.js-product-description'); if (!d || d.dataset.dkd) return;
    if (!d.textContent.trim()) return;
    d.dataset.dkd = 1;
    if (!document.getElementById('dkd-css')) { var s = document.createElement('style'); s.id = 'dkd-css'; s.textContent = css; document.head.appendChild(s); }
    var o = null; try { o = leer(d); } catch (e) { o = null; }
    if (!o) { if (!d.querySelector('[style*="background"]')) d.classList.add('dkd-simple'); return; }
    d.dataset.dkl = 1; /* ficha.js ya no tiene que aclararla */
    var box = document.createElement('div'); box.className = 'dkd'; box.innerHTML = armar(o);
    d.innerHTML = ''; d.appendChild(box);
    activar(box);
  }
  ciclo(); setInterval(ciclo, 700);
})();

/* Drakofit · páginas de categoría / todos los productos / búsqueda como el diseño (tablero: Listado-cel).
   - Título grande en mayúsculas.
   - Fila de categorías para saltar de una a otra (la actual marcada en negro).
   - Botones Filtrar / Ordenar con borde, como en el diseño (siguen siendo los del tema). */
(function () {
  if (window.__drkLi) return; window.__drkLi = 1;
  var F = 'Oswald,"Arial Narrow",sans-serif', I = 'Inter,Arial,sans-serif';
  var CATS = [['Todas', '/productos/'], ['Proteínas', '/proteinas/'], ['Creatinas', '/creatinas/'], ['Pre-entrenos', '/pre-entrenos/'],
    ['Combos y promos', '/combos-y-promos/'], ['Aminoácidos', '/aminoacidos/'], ['Ganadores de peso', '/ganadores-de-peso/'], ['Colágenos', '/colagenos/'],
    ['Magnesios', '/magnesios/'], ['Vitaminas y minerales', '/vitaminas-y-minerales/'], ['Omega 3', '/omega-3/'], ['Energía y carbohidratos', '/energia-y-carbohidratos/'],
    ['Salud y definición', '/salud-y-definicion/'], ['Barritas proteicas', '/barritas-proteicas/'], ['Accesorios', '/accesorios/']];
  var css = [
    '.page-header-title-row .breadcrumbs{font-size:12.5px;color:#8a847c;margin-bottom:6px}',
    '.page-header-title-row .breadcrumbs a{color:#8a847c}',
    'h1.page-header-title{font-family:' + F + '!important;font-weight:700!important;text-transform:uppercase;letter-spacing:.3px;font-size:32px!important;line-height:1.05!important;color:#141414;margin:0!important}',
    '.page-header-count{font-family:' + I + ';font-size:12.5px;color:#8a847c}',
    '.page-header-title-row{padding-bottom:0!important;margin-bottom:0!important}',
    '#dkl-ch{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:14px 0 4px;margin:0 -16px;padding-left:16px;padding-right:16px;-webkit-overflow-scrolling:touch}',
    '#dkl-ch::-webkit-scrollbar{display:none}',
    '#dkl-ch a{flex:none;padding:9px 16px;border-radius:999px;background:#f3eee8;color:#141414;font-family:' + I + ';font-size:14px;font-weight:600;text-decoration:none;white-space:nowrap;transition:background .15s,color .15s}',
    '#dkl-ch a:hover{background:#e9e1d7}',
    '#dkl-ch a.on{background:#141414;color:#fff}',
    '.js-category-controls.category-controls{gap:10px!important;padding:12px 0!important;margin:0!important;width:auto!important;left:auto!important;right:auto!important;background:#fff;border:0!important;box-shadow:none}',
    '.section-main-products-grid{padding-top:0!important;margin-top:0!important}',
    '.section-page-header .page-header{padding-bottom:4px!important}',
    '.category-controls .category-filter-button,.category-controls .category-sort-button{display:flex;align-items:center;justify-content:center;gap:8px;height:46px;border:1px solid #ddd5cc!important;border-radius:10px!important;background:#fff!important;font-family:' + I + ';font-size:14px;font-weight:600;color:#141414}',
    '.category-controls .category-sort-button-text{display:flex;align-items:baseline;gap:4px;white-space:nowrap}',
    '.category-controls .category-sort-button-text .category-controls-label{font-weight:600}',
    '.category-controls .category-sort-selected{font-size:14px;font-weight:600;text-transform:lowercase}',
    '@media (min-width:768px){#dkl-ch{margin:0;padding-left:0;padding-right:0;flex-wrap:wrap;overflow:visible}h1.page-header-title{font-size:44px!important}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'dk-li-css'; st.textContent = css; document.head.appendChild(st);

  function armar() {
    var row = document.querySelector('.page-header-title-row'); if (!row || document.getElementById('dkl-ch')) return;
    if (!document.querySelector('.js-category-controls, .js-product-table, .js-product-container')) return;
    if (document.querySelector('[class*="section-main-"]') && !document.querySelector('.section-main-products-grid')) return; /* solo en listados y búsqueda */
    var aqui = location.pathname.replace(/\/page\/\d+\/?$/, '/');
    var ch = document.createElement('nav'); ch.id = 'dkl-ch'; ch.setAttribute('aria-label', 'Categorías');
    ch.innerHTML = CATS.map(function (c) {
      return '<a href="' + c[1] + '"' + (aqui === c[1] ? ' class="on" aria-current="page"' : '') + '>' + c[0] + '</a>';
    }).join('');
    row.parentNode.insertBefore(ch, row.nextSibling);
    var on = ch.querySelector('.on'); if (on) ch.scrollLeft = Math.max(0, on.offsetLeft - 16);
    var ord = document.querySelector('.category-sort-button .category-controls-label');
    if (ord && /Ordenar por:/.test(ord.textContent)) ord.textContent = 'Ordenar:';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', armar); else armar();
  setTimeout(armar, 1200);
})();

/* Drakofit · Test "¿Qué suplemento me conviene?" (borrador Ipanema).
   3 preguntas (objetivo, experiencia, presupuesto) -> recomendación de nuestra tienda + WhatsApp con un asesor.
   Se abre con la tarjeta del inicio (debajo de "Comprá por objetivo") o con el link #test. */
(function () {
  if (window.__drkTest) return; window.__drkTest = 1;
  var WSP = '5491176387287', DESC = 0.15;

  var PREG = [
    { k: 'obj', t: '¿Qué querés lograr?', o: [
      ['musculo', 'Ganar músculo', 'Subir masa y recuperarte mejor'],
      ['fuerza', 'Más fuerza y rendimiento', 'Rendir más en cada entrenamiento'],
      ['definir', 'Definir', 'Cuidar el músculo mientras bajás grasa'],
      ['bienestar', 'Recuperación y bienestar', 'Articulaciones, descanso y vitaminas']] },
    { k: 'exp', t: '¿Hace cuánto entrenás?', o: [
      ['nuevo', 'Recién empiezo', 'Menos de 6 meses'],
      ['medio', 'Un tiempo', 'Entre 6 meses y 2 años'],
      ['avanzado', 'Hace años', 'Más de 2 años']] },
    { k: 'pre', t: '¿Cuánto querés invertir?', o: [
      ['b', 'Hasta $40.000', ''],
      ['m', 'Entre $40.000 y $80.000', ''],
      ['a', 'Más de $80.000', '']] }
  ];
  /* Recomendaciones: [producto principal, alternativa]. Precios con transferencia del 10/12/2026 (en el test se leen en vivo). */
  var P = '/productos/';
  var REC = {
    musculo: { b: ['body-advance-whey-protein-2lb', 'one-fit-creatina-200g-vsn6v'], m: ['combo-body-advance-creatina-one-fit', 'of-prot-crea'], a: ['combo-proteina-creatina-ena', 'combo-masa-muscular'] },
    fuerza: { b: ['star-nutrition-creatina-monohidratada-300g-doypack', 'ena-pre-war-400grs-pa2vv'], m: ['combo-performance', 'combo-body-advance-creatina-one-fit'], a: ['combo-fuerza-premium', 'combo-proteina-creatina-ena'] },
    definir: { b: ['body-advance-whey-protein-2lb', 'one-fit-creatina-200g-vsn6v'], m: ['of-prot-crea', 'combo-body-advance-creatina-one-fit'], a: ['ena-isoprot-2lb-1hl7t', 'star-whey-protein-isolate-2lb'] },
    bienestar: { b: ['combo-colageno-vitamina-c', 'one-fit-citrato-magnesio-150g'], m: ['combo-recuperacion-articular', 'combo-colageno-plus-vitamina-c'], a: ['combo-wellness-completo', 'combo-recuperacion-articular'] }
  };
  var POR_QUE = {
    musculo: 'La proteína te ayuda a llegar a lo que necesitás por día y la creatina suma fuerza para entrenar mejor.',
    fuerza: 'La creatina es lo más estudiado para fuerza y potencia; el pre-entreno te da energía para la sesión.',
    definir: 'Sumar proteína te ayuda a cuidar el músculo cuando comés menos. La aislada tiene menos grasas y carbohidratos.',
    bienestar: 'Colágeno con vitamina C para las articulaciones y magnesio para la recuperación y el descanso.'
  };
  var TIP = { nuevo: 'Si recién empezás: con proteína y creatina tenés la base. Lo demás se suma después.', medio: '', avanzado: '' };

  var css = [
    '#dkt-card{margin:22px 16px;border-radius:16px;background:#141414;color:#fff;padding:18px;display:flex;align-items:center;gap:14px;cursor:pointer;border:1px solid #2a2a2a;font-family:Inter,system-ui,sans-serif;max-width:1128px}',
    '@media(min-width:1180px){#dkt-card{margin:28px auto}}',
    '#dkt-card .c-ic{flex:0 0 48px;height:48px;border-radius:50%;border:1.5px solid #e3c562;display:flex;align-items:center;justify-content:center;color:#e3c562;font:700 22px Oswald,sans-serif}',
    '#dkt-card b{display:block;font:600 19px/1.15 Oswald,"Arial Narrow",sans-serif;letter-spacing:.5px;text-transform:uppercase}',
    '#dkt-card span{display:block;font-size:13px;color:#bdb6ad;margin-top:3px}',
    '#dkt-card .c-go{margin-left:auto;flex:0 0 auto;background:#e3c562;color:#141414;border:0;border-radius:10px;padding:11px 14px;font:700 13px Inter,sans-serif;white-space:nowrap}',
    '#dkt{position:fixed;inset:0;z-index:2147483003;background:rgba(0,0,0,.55);display:none;align-items:flex-end;justify-content:center;font-family:Inter,system-ui,sans-serif}',
    '#dkt.on{display:flex}@media(min-width:768px){#dkt{align-items:center}}',
    '#dkt .t-box{background:#fff;color:#141414;width:100%;max-width:480px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:20px 18px 22px;box-sizing:border-box}',
    '@media(min-width:768px){#dkt .t-box{border-radius:20px}}',
    '#dkt .t-top{display:flex;align-items:center;gap:10px;margin-bottom:14px}',
    '#dkt .t-dots{display:flex;gap:6px;flex:1}#dkt .t-dots i{height:4px;flex:1;border-radius:4px;background:#ece6df}#dkt .t-dots i.on{background:#800020}',
    '#dkt .t-x{background:none;border:0;font-size:26px;line-height:1;color:#6b665f;cursor:pointer;padding:0 4px}',
    '#dkt h3{font:600 22px/1.15 Oswald,"Arial Narrow",sans-serif;text-transform:uppercase;letter-spacing:.4px;margin:4px 0 14px}',
    '#dkt .t-op{display:flex;flex-direction:column;align-items:flex-start;width:100%;text-align:left;background:#f6f4f1;border:1.5px solid #ece6df;border-radius:12px;padding:13px 14px;margin-bottom:9px;cursor:pointer;font:inherit;color:inherit}',
    '#dkt .t-op:hover,#dkt .t-op:focus-visible{border-color:#800020;outline:0}',
    '#dkt .t-op b{font-size:15px}#dkt .t-op span{font-size:12.5px;color:#6b665f;margin-top:2px}',
    '#dkt .t-back{background:none;border:0;color:#6b665f;font-size:13px;margin-top:4px;cursor:pointer;padding:6px 0}',
    '#dkt .t-k{font-size:11px;font-weight:700;letter-spacing:1.4px;color:#b8962e;text-transform:uppercase}',
    '#dkt .t-why{font-size:13.5px;color:#4a4540;margin:0 0 12px}',
    '#dkt .t-p{display:flex;gap:12px;align-items:center;border:1px solid #ece6df;border-radius:14px;padding:10px;margin-bottom:10px;text-decoration:none;color:inherit}',
    '#dkt .t-p.main{border:1.5px solid #800020}',
    '#dkt .t-p .im{flex:0 0 64px;height:64px;border-radius:10px;background:#f6f4f1;display:flex;align-items:center;justify-content:center;overflow:hidden}',
    '#dkt .t-p img{max-width:100%;max-height:100%;mix-blend-mode:multiply;clip-path:inset(3% 4.4%)}',
    '#dkt .t-p .tx{flex:1;min-width:0}#dkt .t-p .tg{font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#800020}',
    '#dkt .t-p .nm{font-size:14px;font-weight:600;line-height:1.25;margin:2px 0}#dkt .t-p .pr{font-size:13px;color:#1f6f3f;font-weight:600}',
    '#dkt .t-p .ve{flex:0 0 auto;font-size:12.5px;font-weight:700;color:#800020}',
    '#dkt .t-tip{font-size:12.5px;background:#fbf6e6;border-radius:10px;padding:9px 11px;color:#5c4a12;margin:4px 0 12px}',
    '#dkt .t-wa{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;background:#25D366;color:#fff!important;border-radius:12px;padding:14px;font-weight:700;font-size:15px;text-decoration:none;box-sizing:border-box}',
    '#dkt .t-re{display:block;margin:10px auto 0;background:none;border:0;color:#6b665f;font-size:13px;text-decoration:underline;cursor:pointer}',
    '#dkt .t-leg{font-size:11px;color:#8a847c;margin-top:12px;text-align:center}'
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function num(t) { var l = (t || '').replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.'); var n = parseFloat(l); return isNaN(n) ? 0 : n; }
  function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; }

  var cache = {};
  function datos(slug, cb) {
    if (cache[slug]) return cb(cache[slug]);
    fetch(P + slug + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html');
      var n = d.querySelector('.js-product-name'), tr = d.querySelector('.js-payment-discount-price-product'), pr = d.querySelector('#price_display');
      var im = d.querySelector('.js-product-slide-img'), src = '';
      if (im) src = (im.getAttribute('data-srcset') || im.getAttribute('srcset') || '').split(',')[0].trim().split(' ')[0] || im.getAttribute('data-src') || im.getAttribute('src') || '';
      var add = d.querySelector('.js-addtocart'), sin = !add || add.disabled || /sin stock/i.test(add.value || '');
      var nom = n ? n.textContent.trim() : ''; var k = nom.indexOf(' - '); if (k > 0 && k < 30) nom = nom.slice(0, k) === nom.slice(0, k).toUpperCase() ? nom.slice(k + 3) : nom.slice(0, k) + ' ' + nom.slice(k + 3);
      var o = { nombre: nom, precio: tr ? num(tr.textContent) : (pr ? num(pr.textContent) * (1 - DESC) : 0), img: src, sin: sin };
      cache[slug] = o; cb(o);
    }).catch(function () { cb(null); });
  }

  var R = {}, paso = 0, box;
  function armar() {
    box = document.createElement('div'); box.id = 'dkt'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Test: ¿qué suplemento me conviene?');
    box.innerHTML = '<div class="t-box"></div>';
    box.addEventListener('click', function (e) { if (e.target === box) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('on')) cerrar(); });
    document.body.appendChild(box);
  }
  function abrir() { if (!box) armar(); R = {}; paso = 0; pintar(); box.classList.add('on'); document.documentElement.style.overflow = 'hidden'; }
  function cerrar() { box.classList.remove('on'); document.documentElement.style.overflow = ''; if (location.hash === '#test') history.replaceState(null, '', location.pathname + location.search); }
  window.drkTest = abrir;

  function arriba(n) {
    var d = ''; for (var i = 0; i < 4; i++) d += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return '<div class="t-top"><div class="t-dots">' + d + '</div><button class="t-x" aria-label="Cerrar">×</button></div>';
  }
  function pintar() {
    var b = box.querySelector('.t-box');
    if (paso < PREG.length) {
      var q = PREG[paso];
      b.innerHTML = arriba(paso) + '<div class="t-k">Pregunta ' + (paso + 1) + ' de ' + PREG.length + '</div><h3>' + q.t + '</h3>' +
        q.o.map(function (o) { return '<button class="t-op" data-v="' + o[0] + '"><b>' + o[1] + '</b>' + (o[2] ? '<span>' + o[2] + '</span>' : '') + '</button>'; }).join('') +
        (paso ? '<button class="t-back">← Volver</button>' : '');
      b.querySelectorAll('.t-op').forEach(function (x) { x.onclick = function () { R[q.k] = x.dataset.v; paso++; pintar(); }; });
      var bk = b.querySelector('.t-back'); if (bk) bk.onclick = function () { paso--; pintar(); };
    } else resultado(b);
    b.querySelector('.t-x').onclick = cerrar;
    var f = b.querySelector('.t-op'); if (f) f.focus({ preventScroll: true });
  }
  function texto(k, v) { var q = PREG.filter(function (p) { return p.k === k; })[0]; var o = q.o.filter(function (x) { return x[0] === v; })[0]; return o ? o[1] : ''; }
  function resultado(b) {
    var rec = REC[R.obj][R.pre];
    b.innerHTML = arriba(3) + '<div class="t-k">Tu recomendación</div><h3>' + esc(texto('obj', R.obj)) + '</h3>' +
      '<p class="t-why">' + POR_QUE[R.obj] + '</p><div class="t-ps"></div>' +
      (TIP[R.exp] ? '<div class="t-tip">' + TIP[R.exp] + '</div>' : '') +
      '<a class="t-wa" target="_blank" rel="noopener">Consultá con un asesor</a>' +
      '<button class="t-re">Hacer el test de nuevo</button>' +
      '<div class="t-leg">Es una orientación general, no reemplaza la consulta con un profesional de la salud.</div>';
    var msg = 'Hola! Hice el test de la web. Objetivo: ' + texto('obj', R.obj) + ' / Entreno: ' + texto('exp', R.exp) + ' / Presupuesto: ' + texto('pre', R.pre) + '. ¿Qué me recomendás?';
    b.querySelector('.t-wa').href = 'https://wa.me/' + WSP + '?text=' + encodeURIComponent(msg);
    b.querySelector('.t-re').onclick = function () { R = {}; paso = 0; pintar(); };
    var ps = b.querySelector('.t-ps');
    rec.forEach(function (slug, i) {
      var a = document.createElement('a'); a.className = 't-p' + (i ? '' : ' main'); a.href = P + slug + '/';
      a.innerHTML = '<div class="im"></div><div class="tx"><div class="tg">' + (i ? 'Otra opción' : 'Te recomendamos') + '</div><div class="nm">Cargando…</div><div class="pr"></div></div><span class="ve">Ver ›</span>';
      ps.appendChild(a);
      datos(slug, function (o) {
        if (!o || !o.nombre) { a.remove(); return; }
        a.querySelector('.nm').textContent = o.nombre;
        a.querySelector('.pr').textContent = o.sin ? 'Sin stock por ahora' : (o.precio ? plata(o.precio) + ' con transferencia' : '');
        if (o.img) a.querySelector('.im').innerHTML = '<img alt="" src="' + esc(o.img) + '">';
      });
    });
  }

  function tarjeta() {
    if (document.getElementById('dkt-card')) return;
    var obj = document.querySelector('[data-drk="objetivos"]'); if (!obj) return;
    var host = obj.closest('section') || obj;
    var c = document.createElement('div'); c.id = 'dkt-card'; c.setAttribute('role', 'button'); c.tabIndex = 0;
    c.innerHTML = '<div class="c-ic">?</div><div><b>¿No sabés qué tomar?</b><span>3 preguntas y te decimos qué te conviene</span></div><button class="c-go" tabindex="-1">Hacer el test</button>';
    c.onclick = abrir; c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } };
    host.parentNode.insertBefore(c, host.nextSibling);
  }
  function hash() { if (location.hash === '#test') abrir(); }
  function ini() { tarjeta(); hash(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
  window.addEventListener('hashchange', hash);
  var n = 0, iv = setInterval(function () { tarjeta(); if (++n > 20 || document.getElementById('dkt-card')) clearInterval(iv); }, 500);
})();

/* Drakofit · páginas de contenido con diseño propio (Quiénes somos, Preguntas frecuentes, Solicitar stock,
   Política de devolución: /politica-de-devolucion/, mismo contenido que la página del admin con los plazos completos).
   Tienda Nube arma estas páginas desde el admin (Páginas). Acá se reemplaza el contenido de la página
   por el diseño, según la dirección:
   - /quienes-somos/          → historia, valores y contacto (fotos: se suman cuando el dueño las pase).
   - /preguntas-frecuentes/   → preguntas en acordeón + datos para Google (FAQPage).
   - /solicitar-stock1/ (o /solicitar-stock/) → armador del mensaje de WhatsApp (producto, sabor, cantidad).
   Si la página no existe en el admin, no se ve nada (hay que crearla con ese título). */
(function () {
  if (window.__drkPag) return; window.__drkPag = 1;
  var ruta = location.pathname.replace(/\/+$/, '/');
  var WSP = '5491176387287';
  var F = 'Oswald,"Arial Narrow",sans-serif', I = 'Inter,Arial,sans-serif';
  function ic(d, w, col, sw) { return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="' + col + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var WA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>';
  function wa(t) { return 'https://wa.me/' + WSP + '?text=' + encodeURIComponent(t); }

  var css = [
    '.dkp{font-family:' + I + ';color:#141414;max-width:880px;margin:0 auto;padding:0 0 40px}',
    '.dkp *{box-sizing:border-box}',
    /* el título del tema se repite con el de la portada de la página: queda solo para Google */
    '.page-header-title{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.dkp h2{font-family:' + F + ';font-weight:700;text-transform:uppercase;letter-spacing:.3px;font-size:26px;line-height:1.1;margin:34px 0 12px}',
    '.dkp h3{font-family:' + F + ';font-weight:600;text-transform:uppercase;letter-spacing:.3px;font-size:18px;margin:0 0 6px}',
    '.dkp p{font-size:15.5px;line-height:1.65;color:#3d3934;margin:0 0 12px}',
    '.dkp .dkp-kick{display:inline-flex;align-items:center;gap:8px;font-family:' + F + ';font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#a8862a}',
    '.dkp .dkp-kick:before{content:"";width:26px;height:1px;background:#c9a227}',
    '.dkp-hero{background:#141414;color:#fff;border-radius:18px;padding:30px 22px;margin:8px 0 6px;position:relative;overflow:hidden}',
    '.dkp-hero:after{content:"";position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;border:1px solid rgba(227,197,98,.35)}',
    '.dkp-hero h2{color:#fff;margin:10px 0 10px;font-size:32px}',
    '.dkp-hero p{color:#d9d4cc;max-width:560px}',
    '.dkp-hero .dkp-kick{color:#E3C562}',
    '.dkp-g{display:grid;grid-template-columns:1fr;gap:12px}',
    '.dkp-card{background:#f6f4f1;border-radius:14px;padding:18px}',
    '.dkp-card p{margin:0;font-size:14.5px}',
    '.dkp-ico{width:40px;height:40px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;margin-bottom:10px;box-shadow:inset 0 0 0 1px #e6dcc6}',
    '.dkp-duo{display:grid;grid-template-columns:1fr;gap:12px}',
    '.dkp-per{display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid #ece6df;border-radius:14px;padding:16px}',
    '.dkp-av{flex:none;width:58px;height:58px;border-radius:50%;background:#800020;color:#fff;display:flex;align-items:center;justify-content:center;font-family:' + F + ';font-size:24px;overflow:hidden}',
    '.dkp-av img{width:100%;height:100%;object-fit:cover}',
    '.dkp-per p{margin:0;font-size:14.5px}',
    '.dkp-quote{border-left:3px solid #c9a227;padding:6px 0 6px 16px;margin:22px 0;font-family:' + F + ';font-size:22px;line-height:1.25;text-transform:uppercase;color:#141414}',
    '.dkp-nums{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:18px 0}',
    '.dkp-nums div{background:#fff;border:1px solid #ece6df;border-radius:12px;padding:12px 8px;text-align:center}',
    '.dkp-nums b{display:block;font-family:' + F + ';font-size:26px;color:#800020}',
    '.dkp-nums span{font-size:12px;color:#6b665f}',
    '.dkp-cta{display:flex;flex-direction:column;gap:10px;margin:26px 0 0}',
    '.dkp-btn{display:flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 20px;border-radius:10px;font-family:' + F + ';font-size:17px;letter-spacing:.5px;text-transform:uppercase;text-decoration:none!important;border:0;cursor:pointer}',
    '.dkp-btn.bo{background:#800020;color:#fff!important}.dkp-btn.bo:hover{background:#6a001a}',
    '.dkp-btn.wa{background:#25D366;color:#fff!important}',
    '.dkp-btn.li{background:#fff;color:#141414!important;border:1px solid #141414}',
    /* preguntas */
    '.dkp-tabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:16px -16px 4px;padding:0 16px}',
    '.dkp-tabs::-webkit-scrollbar{display:none}',
    '.dkp-tabs a{flex:none;padding:9px 16px;border-radius:999px;background:#f3eee8;color:#141414;font-size:14px;font-weight:600;text-decoration:none}',
    '.dkp-faq{border-top:1px solid #ece6df}',
    '.dkp-faq details{border-bottom:1px solid #ece6df}',
    '.dkp-faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:16px 2px;font-size:15.5px;font-weight:600}',
    '.dkp-faq summary::-webkit-details-marker{display:none}',
    '.dkp-faq summary:after{content:"+";margin-left:auto;flex:none;width:26px;height:26px;border-radius:50%;border:1px solid #ddd5cc;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:400;color:#800020;transition:transform .2s}',
    '.dkp-faq details[open] summary:after{content:"–"}',
    '.dkp-faq .dkp-a{padding:0 2px 16px}',
    '.dkp-faq .dkp-a p{font-size:15px}',
    '.dkp-faq a{color:#800020;font-weight:600}',
    /* solicitar stock */
    '.dkp-pasos{display:grid;grid-template-columns:1fr;gap:10px;margin:16px 0}',
    '.dkp-paso{display:flex;gap:12px;align-items:center;background:#f6f4f1;border-radius:12px;padding:12px 14px;font-size:14.5px}',
    '.dkp-paso b{flex:none;width:30px;height:30px;border-radius:50%;background:#141414;color:#E3C562;display:flex;align-items:center;justify-content:center;font-family:' + F + '}',
    '.dkp-form{background:#fff;border:1px solid #ece6df;border-radius:16px;padding:18px;display:grid;gap:12px;margin-top:8px}',
    '.dkp-form label{display:grid;gap:6px;font-size:13.5px;font-weight:600}',
    '.dkp-form input,.dkp-form select{height:48px;border:1px solid #ddd5cc;border-radius:10px;padding:0 14px;font:500 15px ' + I + ';color:#141414;background:#fff;width:100%}',
    '.dkp-form input:focus,.dkp-form select:focus{outline:2px solid #c9a227;outline-offset:1px}',
    '.dkp-row{display:grid;grid-template-columns:1fr 110px;gap:10px}',
    '.dkp-nota{font-size:12.5px;color:#8a847c;text-align:center;margin:4px 0 0}',
    /* política de devolución */
    '.dkp-ok{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:10px}',
    '.dkp-ok li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.5;color:#3d3934}',
    '.dkp-ok li svg{flex:none;margin-top:3px}',
    '.dkp-card h3{margin-bottom:4px}',
    '.dkp-v{grid-template-columns:1fr!important;margin:10px 0 0}.dkp-v .dkp-paso{background:#fff}',
    '.dkp-dark{background:#141414}.dkp-dark p,.dkp-dark li{color:#e9e4dc!important}.dkp-dark b{color:#fff}.dkp-dark li svg{stroke:#E3C562}',
    '.dkp-ley{display:inline-block;margin-top:14px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#E3C562}',
    '.dkp-hora{display:flex;gap:12px;align-items:center;background:#141414;color:#fff;border-radius:12px;padding:14px 16px;margin:0 0 12px;font-size:15px}',
    '.dkp-hora svg{flex:none}.dkp-hora b{color:#E3C562}',
    '@media (min-width:768px){.dkp-g{grid-template-columns:repeat(3,1fr)}.dkp-duo{grid-template-columns:1fr 1fr}.dkp-hero{padding:44px 40px}.dkp-hero h2{font-size:44px}' +
      '.dkp-cta{flex-direction:row}.dkp-cta .dkp-btn{flex:1}.dkp-pasos{grid-template-columns:repeat(3,1fr)}.dkp-tabs{margin:16px 0 4px;padding:0;flex-wrap:wrap}.dkp-nums b{font-size:32px}}'
  ].join('');

  /* ---------- QUIÉNES SOMOS ---------- */
  function quienes() {
    return '<div class="dkp">' +
      '<div class="dkp-hero"><span class="dkp-kick">Desde Caballito, CABA</span>' +
      '<h2>Dos hermanos, una obsesión: decirte la verdad</h2>' +
      '<p>Somos Julián y Joaquín, mellizos de 24 años. Atendemos nosotros, armamos los pedidos nosotros y te respondemos nosotros. Sin call center y sin vueltas.</p></div>' +
      '<div class="dkp-nums"><div><b>5.0</b><span>en Google</span></div><div><b>+60</b><span>reseñas reales</span></div><div><b>100%</b><span>productos originales</span></div></div>' +
      '<h2>Los que te atendemos</h2>' +
      '<div class="dkp-duo">' +
      '<div class="dkp-per"><div class="dkp-av" data-foto="julian">J</div><div><h3>Julián</h3><p>Fan del gym con amigos, de los videojuegos y del trabajo duro. Se obsesiona con cada detalle hasta no dejar margen de error.</p></div></div>' +
      '<div class="dkp-per"><div class="dkp-av" data-foto="joaquin">J</div><div><h3>Joaquín</h3><p>Diseñador gráfico, extrovertido y con un humor que no falla. Obsesivo de los componentes: lee cada etiqueta antes de recomendarte algo.</p></div></div>' +
      '</div>' +
      '<p style="margin-top:16px">Arrancamos el 17 de mayo de 2025 con una idea simple: juntar lo que sabe cada uno. Un diseñador al que le encanta experimentar y un pibe que no para hasta que todo sale perfecto. En el medio encontramos lo que nos une: <b>hablar siempre con la verdad</b>.</p>' +
      '<div class="dkp-quote">No queremos venderte de más. Queremos que vuelvas.</div>' +
      '<h2>Cómo trabajamos</h2>' +
      '<div class="dkp-g">' +
      '<div class="dkp-card"><div class="dkp-ico">' + ic('<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z"/>', 20, '#800020') + '</div><h3>Asesoramiento real</h3><p>Te decimos lo que necesitás, aunque sea más barato. Si un suplemento no te hace falta, te lo decimos.</p></div>' +
      '<div class="dkp-card"><div class="dkp-ico">' + ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 20, '#800020') + '</div><h3>Rapidez</h3><p>' + (window.drkVac && drkVac() ? 'Estamos de vacaciones: los pedidos salen desde ' + drkVacDatos.DIA + '. El resto del año, si' : 'Si') + ' comprás antes de las 11 (lunes a viernes), tu pedido sale ese mismo día. No tiene sentido esperar 4 días por algo que está a 5 km.</p></div>' +
      '<div class="dkp-card"><div class="dkp-ico">' + ic('<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>', 20, '#800020') + '</div><h3>Originales siempre</h3><p>Trabajamos con marcas reconocidas: ENA, Star Nutrition, Gold Nutrition, One Fit y más. Productos sellados y con su fecha a la vista.</p></div>' +
      '</div>' +
      '<p style="margin-top:22px">Y si algún día sentís que no estamos cumpliendo, escribinos. Preferimos una crítica honesta antes que un cliente que no vuelva nunca.</p>' +
      '<div class="dkp-cta"><a class="dkp-btn wa" target="_blank" rel="noopener" href="' + wa('Hola! Quería hacerles una consulta.') + '">' + WA + ' Hablá con nosotros</a>' +
      '<a class="dkp-btn bo" href="/productos/">Ver productos</a></div>' +
      '</div>';
  }

  /* ---------- PREGUNTAS FRECUENTES ---------- */
  var FAQ = [
    ['Envíos', [
      ['¿Hacen envíos a todo el país?', 'Sí. Enviamos a todo el país. En el carrito o en la ficha del producto ponés tu código postal y ves las opciones y el costo antes de pagar.'],
      ['¿Desde cuánto es el envío gratis?', 'En CABA el envío es gratis desde $80.000 y en el resto del país desde $140.000.'],
      ['¿Cuándo despachan mi pedido?', (window.drkVac && drkVac() ? 'Estamos de vacaciones: los pedidos que hagas ahora salen desde ' + drkVacDatos.DIA + '. Después volvemos a lo de siempre: despachamos' : 'Despachamos') + ' de lunes a viernes. Si comprás antes de las 11:00, tu pedido sale ese mismo día; si comprás después, sale el siguiente día hábil.'],
      ['¿Puedo retirar en persona?', 'Sí. Elegí la opción de retiro al finalizar la compra y lo retirás por José Bonifacio 256, Caballito (CABA).']
    ]],
    ['Pagos', [
      ['¿Qué descuento tiene la transferencia?', 'Pagando por transferencia o en efectivo tenés un 15% de descuento sobre el precio de lista. El precio con descuento lo ves en cada producto.'],
      ['¿Puedo pagar en cuotas?', 'Sí, con tarjeta tenés hasta 3 cuotas sin interés.'],
      ['¿Es seguro comprar en la web?', 'Sí. El pago se hace en una plataforma segura y nunca vemos los datos de tu tarjeta.']
    ]],
    ['Productos', [
      ['¿Los productos son originales?', 'Sí, 100%. Trabajamos solo con marcas reconocidas y los productos llegan sellados de fábrica, con su lote y fecha de vencimiento.'],
      ['¿Cómo sé qué suplemento me conviene?', 'Podés hacer el <a href="/#test">test de 3 preguntas</a> o escribirnos por WhatsApp. Te recomendamos según tu objetivo, sin venderte de más. Ante cualquier duda de salud, consultá con un profesional.'],
      ['¿Cuántas porciones trae cada producto?', 'En cada ficha te mostramos cuántas porciones trae y cuánto te sale cada una, así comparás fácil.'],
      ['¿Qué hago si el sabor que quiero está agotado?', 'Tocá "Solicitar stock" en el producto o entrá a <a href="/solicitar-stock1/">Solicitar stock</a>. Te escribimos apenas vuelve.']
    ]],
    ['Cambios y devoluciones', [
      ['¿Puedo devolver un producto?', 'Sí. Tenés 10 días corridos desde que lo recibís para arrepentirte, con el producto sin usar y sellado. El costo de la devolución lo cubrimos nosotros. Más detalles en <a href="/politica-de-devolucion/">Política de devolución</a>.'],
      ['¿Qué pasa si llega dañado o con faltantes?', 'Escribinos dentro de las 48 hs de recibido con fotos o video. Lo cambiamos o te devolvemos el dinero, y si el problema es de origen el envío corre por nuestra cuenta.']
    ]]
  ];
  function sinTags(t) { var d = document.createElement('div'); d.innerHTML = t; return d.textContent; }
  function preguntas() {
    var h = '<div class="dkp"><div class="dkp-hero"><span class="dkp-kick">Ayuda</span><h2>Preguntas frecuentes</h2>' +
      '<p>Envíos, pagos, productos y cambios. Si no encontrás tu respuesta, escribinos y te contestamos nosotros.</p></div>' +
      '<nav class="dkp-tabs" aria-label="Temas">' + FAQ.map(function (g, i) { return '<a href="#dkp-t' + i + '">' + g[0] + '</a>'; }).join('') + '</nav>';
    FAQ.forEach(function (g, i) {
      h += '<h2 id="dkp-t' + i + '">' + g[0] + '</h2><div class="dkp-faq">' +
        g[1].map(function (q, j) { return '<details' + (i === 0 && j === 0 ? ' open' : '') + '><summary>' + q[0] + '</summary><div class="dkp-a"><p>' + q[1] + '</p></div></details>'; }).join('') + '</div>';
    });
    h += '<div class="dkp-cta"><a class="dkp-btn wa" target="_blank" rel="noopener" href="' + wa('Hola! Tengo una consulta.') + '">' + WA + ' ¿Otra duda? Escribinos</a></div></div>';
    /* datos para Google */
    var ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [] };
    FAQ.forEach(function (g) { g[1].forEach(function (q) { ld.mainEntity.push({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: sinTags(q[1]) } }); }); });
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
    return h;
  }

  /* ---------- SOLICITAR STOCK ---------- */
  function solicitar() {
    var q = new URLSearchParams(location.search);
    function v(k) { return (q.get(k) || '').replace(/[<>"]/g, ''); }
    return '<div class="dkp"><div class="dkp-hero"><span class="dkp-kick">¿No lo tenemos? Lo conseguimos</span><h2>Solicitá tu producto</h2>' +
      '<p>Trabajamos directo con distribuidores. Si el producto o el sabor que buscás no está en la web o se agotó, decinos cuál es y lo pedimos para vos. Antes de que pagues nada, te confirmamos precio y cuándo llega.</p></div>' +
      '<div class="dkp-pasos"><div class="dkp-paso"><b>1</b>Contanos qué producto, marca y sabor querés</div><div class="dkp-paso"><b>2</b>Lo consultamos y te pasamos precio y fecha de llegada</div><div class="dkp-paso"><b>3</b>Si te sirve, lo pedimos y te avisamos por WhatsApp apenas llega</div></div>' +
      '<form class="dkp-form" id="dkp-ss" novalidate>' +
      '<label>Producto<input name="p" required placeholder="Ej: Creatina Star Nutrition 300 g" value="' + v('p') + '" autocomplete="off"></label>' +
      '<div class="dkp-row"><label>Sabor o variante<input name="s" placeholder="Ej: Chocolate" value="' + v('s') + '"></label>' +
      '<label>Cantidad<input name="c" type="number" min="1" value="' + (v('c') || '1') + '"></label></div>' +
      '<label>¿Dónde lo recibís?<select name="z"><option>CABA</option><option>Gran Buenos Aires</option><option>Resto del país</option><option>Retiro en Caballito</option></select></label>' +
      '<button class="dkp-btn wa" type="submit">' + WA + ' Solicitar por WhatsApp</button>' +
      '<p class="dkp-nota">Se abre WhatsApp con el mensaje listo. No te cobramos nada hasta confirmar.</p>' +
      '</form>' +
      '<div class="dkp-cta"><a class="dkp-btn li" href="/productos/">Ver lo que hay en stock</a></div></div>';
  }
  function activarStock(root) {
    var f = root.querySelector('#dkp-ss'); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var p = f.p.value.trim(); if (!p) { f.p.focus(); f.p.style.borderColor = '#800020'; return; }
      var t = 'Hola! Quiero solicitar este producto: ' + p + (f.s.value.trim() ? ' / Sabor: ' + f.s.value.trim() : '') + ' / Cantidad: ' + (f.c.value || 1) + ' / Zona: ' + f.z.value;
      window.open(wa(t), '_blank', 'noopener');
    });
  }

  /* ---------- POLÍTICA DE DEVOLUCIÓN ---------- */
  function politica() {
    var ok = ic('<path d="M20 6L9 17l-5-5"/>', 16, '#800020', 2.5);
    function li(t) { return '<li>' + ok + '<span>' + t + '</span></li>'; }
    return '<div class="dkp"><div class="dkp-hero"><span class="dkp-kick">Compra protegida</span><h2>Cambios y devoluciones</h2>' +
      '<p>Queremos que compres tranquilo. Estas son nuestras reglas, claras y sin letra chica.</p></div>' +
      '<div class="dkp-nums"><div><b>48 hs</b><span>para avisar fallas</span></div><div><b>10 días</b><span>para arrepentirte</span></div><div><b>$0</b><span>de envío si es error nuestro</span></div></div>' +
      '<h2>Garantía en tus productos</h2>' +
      '<p>Si tu producto llega con una <b>falla de fábrica</b>, el <b>envase dañado</b> o con <b>faltantes</b>, podés pedir el cambio o la devolución.</p>' +
      '<div class="dkp-duo"><div class="dkp-card"><h3>Para que podamos aceptarlo</h3><ul class="dkp-ok">' +
      li('El producto debe estar <b>sin usar</b>.') + li('Con su <b>envase original sellado</b>, sin aberturas ni signos de manipulación.') + li('Nos mandás <b>fotos o videos</b> del estado del producto.') + '</ul></div>' +
      '<div class="dkp-card"><h3>Cómo lo resolvemos</h3><div class="dkp-pasos dkp-v">' +
      '<div class="dkp-paso"><b>1</b>Escribinos dentro de las 48 hs (2 días hábiles) de recibido el pedido.</div>' +
      '<div class="dkp-paso"><b>2</b>Coordinamos el retiro o la devolución del producto.</div>' +
      '<div class="dkp-paso"><b>3</b>Verificamos su estado y te reintegramos por el mismo medio de pago.</div></div></div></div>' +
      '<p style="margin-top:14px">El <b>costo de envío</b> del cambio o la devolución lo <b>cubre Drakofit</b> cuando la falla es de origen o un error nuestro.</p>' +
      '<h2>Derecho de arrepentimiento</h2>' +
      '<div class="dkp-card dkp-dark"><p>Por ley, tenés <b>10 días corridos</b> desde que recibís el pedido para arrepentirte de tu compra online, <b>sin tener que dar explicaciones</b>.</p><ul class="dkp-ok">' +
      li('El producto debe estar <b>sin usar y en su envase original sellado</b>.') + li('Te reintegramos el <b>total</b> por el <b>mismo medio de pago</b>.') + li('El <b>costo de la devolución lo cubrimos nosotros</b>.') +
      li('Podés iniciarlo desde el <b>"Botón de arrepentimiento"</b> que está al pie de la tienda; dentro de las 24 hs te damos un código de seguimiento.') +
      '</ul><span class="dkp-ley">Ley 24.240 · Art. 34 · Res. 424/2020</span></div>' +
      '<h2>Garantía en la entrega</h2>' +
      '<div class="dkp-hora">' + ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 22, '#E3C562') + (window.drkVac && drkVac() ? '<span>Estamos de vacaciones: los pedidos salen <b>desde ' + drkVacDatos.DIA + '</b>.</span>' : '<span>Pedí <b>antes de las 11</b> (lunes a viernes) y tu pedido sale <b>ese mismo día</b>.</span>') + '</div>' +
      '<div class="dkp-duo">' +
      '<div class="dkp-card"><div class="dkp-ico">' + ic('<circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M8.5 17h7M3.5 17V8h9l3 4h3l2 3v2"/>', 20, '#800020') + '</div><h3>CABA y AMBA</h3>' + (window.drkVac && drkVac() ? '<p>Te llega a partir del <b>' + drkVacDatos.DIA.replace('el ', '') + '</b>, cuando retomamos los despachos.</p>' : '<p>Lo más probable es que te llegue <b>hoy</b>. Si no llega en el día, te llega al <b>día hábil siguiente</b>.</p>') + '</div>' +
      '<div class="dkp-card"><div class="dkp-ico">' + ic('<path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', 20, '#800020') + '</div><h3>Resto del país</h3><p>' + (window.drkVac && drkVac() ? 'Sale desde ' + drkVacDatos.DIA : 'Sale el mismo día') + '. El plazo de entrega depende de tu localidad y <b>te lo informamos al despachar</b>.</p></div>' +
      '</div>' +
      '<p style="margin-top:14px">Si tu pedido <b>no llega en el plazo informado</b>, podés solicitar el <b>reembolso del 100%</b> por el mismo medio de pago que usaste.</p>' +
      '<h2>Cómo iniciar tu solicitud</h2>' +
      '<p>Escribinos y lo resolvemos a la brevedad. Tené a mano tu <b>número de pedido</b> y las <b>fotos o videos</b> si corresponde.</p>' +
      '<div class="dkp-cta"><a class="dkp-btn wa" target="_blank" rel="noopener" href="' + wa('Hola! Quiero hacer un cambio o devolución. Mi número de pedido es: ') + '">' + WA + ' Escribinos por WhatsApp</a>' +
      '<a class="dkp-btn li" href="mailto:drakofitsuplementos@gmail.com">Escribinos por mail</a></div>' +
      '<div class="dkp-quote" style="margin-top:30px">Tu compra, siempre protegida.</div></div>';
  }

  var PAGS = { '/politica-de-devolucion/': politica, '/quienes-somos/': quienes, '/preguntas-frecuentes/': preguntas, '/solicitar-stock/': solicitar, '/solicitar-stock1/': solicitar };
  var fn = PAGS[ruta]; if (!fn) return;
  function armar() {
    var box = document.querySelector('.section-main-page .page-content, .page-content.user-content'); if (!box || box.dataset.dkp) return !!box;
    var st = document.createElement('style'); st.id = 'dk-pag-css'; st.textContent = css; document.head.appendChild(st);
    box.dataset.dkp = 1; box.innerHTML = fn(); activarStock(box);
    return true;
  }
  if (!armar()) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', armar); setTimeout(armar, 1200); }
})();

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
