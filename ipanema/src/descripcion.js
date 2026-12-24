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
