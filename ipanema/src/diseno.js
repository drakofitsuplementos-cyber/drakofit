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
