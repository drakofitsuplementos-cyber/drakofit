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
