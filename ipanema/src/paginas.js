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
