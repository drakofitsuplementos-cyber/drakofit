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
    if (document.querySelector('.section-main-page, .section-main-blog, .section-main-blog-post, .section-main-contact, .section-main-cart, .section-main-404')) return;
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
