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
