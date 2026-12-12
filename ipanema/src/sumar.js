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
