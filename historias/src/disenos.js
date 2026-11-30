// Diseños de historias Drakofit (1080x1920). Cada función devuelve el <body> en HTML.
// Paleta y tipografía según la guía de marca: negro #0B0B0C, bordó #4A0E1A,
// dorado #D4AF37, rojo #B0141F, marfil #F2EDE4, gris cálido #A39E95.
// Cinzel (títulos), Oswald (etiquetas), Inter (cuerpo).

const HORAS = {
  semana: { dias: 'Lunes a viernes', corto: 'LUN – VIE', desde: '9:00', hasta: '17:30' },
  finde: { dias: 'Sábados y domingos', corto: 'SÁB – DOM', desde: '9:00', hasta: '20:00' },
};
const WEB = 'DRAKOFIT.COM.AR';

// --- íconos SVG (trazo dorado) ---
const ico = {
  pin: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`,
  reloj: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
  bolsa: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  luna: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>`,
  camion: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"><path d="M2 6h11v10H2z"/><path d="M13 9h4.5l3.5 4v3h-8z"/><circle cx="6" cy="17.5" r="1.8" fill="#0B0B0C"/><circle cx="17" cy="17.5" r="1.8" fill="#0B0B0C"/></svg>`,
  check: (s = 40, c = '#0B0B0C') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  flecha: (s = 48, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><path d="M4 12h15M13 6l6 6-6 6"/></svg>`,
  estrella: (s = 20, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M12 2l1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-1.8z"/></svg>`,
  link: (s = 40, c = '#0B0B0C') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>`,
};

// Firma de marca: logo + DRAKOFIT
const marca = (L, top = 150) => `<div class="marca" style="top:${top}px"><img src="${L}"><span>DRAKOFIT</span></div>`;
// Píldora con la web (la URL siempre visible)
const pildoraWeb = (extra = '') => `<div class="web ${extra}">${ico.link(40)}<span>${WEB}</span></div>`;
const linkBio = `<div class="bio">Link en nuestra bio</div>`;

// ============================================================
// HISTORIA 1 · HORARIOS DE RETIRO (7 diseños)
// ============================================================
const horarios = [
  // H1 · Editorial clásico
  (L) => `
  ${marca(L)}
  <div class="abs" style="top:330px;left:96px;right:96px">
    <span class="tag">Retiro en Caballito</span>
    <h1 style="font-size:132px;margin-top:44px">Tu pedido<br><span class="g">te espera</span></h1>
    <div class="line"></div>
    <p style="font-size:42px">Comprá online y pasá a buscarlo cuando te quede cómodo.</p>
  </div>
  <div class="abs" style="top:1040px;left:96px;right:96px">
    ${['semana', 'finde'].map((k) => `
    <div class="fila">
      <div><div class="kick">${HORAS[k].dias}</div><div class="hora">${HORAS[k].desde} <span class="g">—</span> ${HORAS[k].hasta}</div></div>
    </div>`).join('')}
  </div>
  <div class="abs centro" style="bottom:230px;left:0;right:0">${pildoraWeb()}</div>`,

  // H2 · Bordó premium con números gigantes
  (L) => `
  <div class="bg-bordo"></div>
  ${marca(L)}
  <div class="abs centro" style="top:320px;left:60px;right:60px">
    <div class="kick" style="color:#E9C979">Horarios de retiro</div>
    <h2 style="font-size:96px;margin-top:24px">Pasá a <span class="g">buscarlo</span></h2>
  </div>
  <div class="abs centro" style="top:640px;left:60px;right:60px">
    <div class="kick" style="color:#F2EDE4">${HORAS.semana.dias}</div>
    <div class="numgig">${HORAS.semana.desde}<span class="sep">—</span>${HORAS.semana.hasta}</div>
    <div class="orn">${ico.estrella(22)}<i></i>${ico.estrella(22)}<i></i>${ico.estrella(22)}</div>
    <div class="kick" style="color:#F2EDE4">${HORAS.finde.dias}</div>
    <div class="numgig">${HORAS.finde.desde}<span class="sep">—</span>${HORAS.finde.hasta}</div>
  </div>
  <div class="abs centro" style="bottom:260px;left:0;right:0">
    <div class="sub">${ico.pin(44)} Caballito · CABA</div>
  </div>`,

  // H3 · Reloj
  (L) => `
  ${marca(L)}
  <div class="abs centro" style="top:300px;left:60px;right:60px">
    <span class="tag">Retiro en Caballito</span>
  </div>
  <div class="abs" style="top:420px;left:50%;transform:translateX(-50%);width:640px;height:640px">
    <svg width="640" height="640" viewBox="0 0 640 640">
      <defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DD86"/><stop offset="1" stop-color="#B8912A"/></linearGradient></defs>
      <circle cx="320" cy="320" r="290" fill="none" stroke="rgba(212,175,55,.18)" stroke-width="3"/>
      <circle cx="320" cy="320" r="250" fill="rgba(212,175,55,.04)" stroke="url(#gg)" stroke-width="6"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 90) * Math.PI / 180; const r1 = i % 3 ? 222 : 208; return `<line x1="${320 + r1 * Math.cos(a)}" y1="${320 + r1 * Math.sin(a)}" x2="${320 + 236 * Math.cos(a)}" y2="${320 + 236 * Math.sin(a)}" stroke="#D4AF37" stroke-width="${i % 3 ? 3 : 6}"/>`; }).join('')}
      <line x1="320" y1="320" x2="320" y2="150" stroke="#F2EDE4" stroke-width="10" stroke-linecap="round"/>
      <line x1="320" y1="320" x2="${320 + 130 * Math.cos(-150 * Math.PI / 180)}" y2="${320 + 130 * Math.sin(-150 * Math.PI / 180)}" stroke="#D4AF37" stroke-width="14" stroke-linecap="round"/>
      <circle cx="320" cy="320" r="16" fill="#D4AF37"/>
    </svg>
  </div>
  <div class="abs centro" style="top:1110px;left:60px;right:60px">
    <h2 style="font-size:84px">Abrimos <span class="g">a las 9</span></h2>
    <div class="dos" style="margin-top:60px">
      ${['semana', 'finde'].map((k) => `<div class="caja"><div class="kick">${HORAS[k].corto}</div><div class="hora" style="font-size:66px">${HORAS[k].desde}<br><span class="g">a</span> ${HORAS[k].hasta}</div></div>`).join('')}
    </div>
  </div>
  <div class="abs centro" style="bottom:220px;left:0;right:0"><div class="mut" style="font-size:34px">Comprá online y retirá en el día</div></div>`,

  // H4 · Ticket de retiro
  (L) => `
  ${marca(L)}
  <div class="abs centro" style="top:300px;left:60px;right:60px">
    <h2 style="font-size:100px">Tu pase<br>de <span class="g">retiro</span></h2>
  </div>
  <div class="ticket" style="top:640px">
    <div class="t-top">
      <div class="kick" style="color:#7A5A12">Drakofit · Caballito</div>
      <div class="t-tit">Retiro en persona</div>
    </div>
    <div class="t-cut"></div>
    <div class="t-body">
      ${['semana', 'finde'].map((k) => `<div class="t-row"><span>${HORAS[k].dias}</span><b>${HORAS[k].desde} – ${HORAS[k].hasta}</b></div>`).join('')}
      <div class="t-code">${Array.from({ length: 46 }, (_, i) => `<i style="width:${[3, 6, 2, 8, 4][i % 5]}px"></i>`).join('')}</div>
    </div>
  </div>
  <div class="abs centro" style="bottom:240px;left:60px;right:60px"><p style="font-size:38px">Comprás online, <b>retirás sin envío</b></p></div>`,

  // H5 · Semana día por día
  (L) => `
  ${marca(L)}
  <div class="abs" style="top:300px;left:96px;right:96px">
    <span class="tag">Horarios de retiro</span>
    <h2 style="font-size:92px;margin-top:30px">Toda la <span class="g">semana</span></h2>
  </div>
  <div class="abs" style="top:640px;left:96px;right:96px">
    ${['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d, i) => {
      const h = i < 5 ? HORAS.semana : HORAS.finde;
      return `<div class="dia ${i >= 5 ? 'dia-f' : ''}"><span>${d}</span><b>${h.desde} – ${h.hasta}</b></div>`;
    }).join('')}
  </div>
  <div class="abs centro" style="bottom:230px;left:0;right:0"><div class="sub">${ico.pin(44)} Retiro en Caballito</div></div>`,

  // H6 · Tipográfico gigante
  (L) => `
  <div class="abs" style="top:-60px;right:-200px;width:900px;height:900px;opacity:.07"><img src="${L}" style="width:100%"></div>
  ${marca(L)}
  <div class="abs" style="top:330px;left:80px;right:60px">
    <div class="gig">Pasá</div>
    <div class="gig g">a buscar</div>
    <div class="gig" style="-webkit-text-stroke:3px #D4AF37;color:transparent">tu pedido</div>
  </div>
  <div class="abs" style="top:1130px;left:96px;right:96px">
    ${['semana', 'finde'].map((k) => `
    <div class="lin2"><div class="kick">${HORAS[k].dias}</div><div class="hora" style="font-size:80px">${HORAS[k].desde}–${HORAS[k].hasta}</div></div>`).join('')}
  </div>
  <div class="abs" style="bottom:240px;left:96px"><div class="sub">${ico.pin(40)} Caballito</div></div>`,

  // H7 · Franjas diagonales
  (L) => `
  <div class="franja" style="top:300px">${'RETIRO HOY ✦ '.repeat(8)}</div>
  <div class="franja f2" style="top:1560px">${'CABALLITO ✦ '.repeat(9)}</div>
  ${marca(L, 140)}
  <div class="abs centro" style="top:540px;left:70px;right:70px">
    <div style="display:inline-block">${ico.bolsa(120)}</div>
    <h2 style="font-size:96px;margin-top:24px">Llevátelo <span class="g">hoy</span></h2>
    <p style="font-size:40px;margin-top:20px" class="mut">Comprá online y retirá en el local</p>
  </div>
  <div class="abs" style="top:1030px;left:90px;right:90px">
    <div class="dos">
      ${['semana', 'finde'].map((k) => `<div class="caja caja-g"><div class="kick" style="color:#0B0B0C">${HORAS[k].corto}</div><div class="hora" style="color:#0B0B0C;font-size:64px">${HORAS[k].desde}</div><div class="hora" style="color:#0B0B0C;font-size:64px">${HORAS[k].hasta}</div></div>`).join('')}
    </div>
  </div>`,
];

// ============================================================
// HISTORIA 3 · COMPRÁ HOY, TE LLEGA MAÑANA (AMBA) · 7 diseños
// cuando = 'mañana' (dom–jue) o 'el lunes' (vie y sáb)
// ============================================================
const noche = [
  // N1 · Luna
  (L, cuando) => `
  <div class="cielo"></div>
  ${marca(L)}
  <div class="abs centro" style="top:330px;left:0;right:0">${ico.luna(240)}</div>
  <div class="abs centro" style="top:680px;left:60px;right:60px">
    <div class="kick">Envíos en AMBA</div>
    <h1 style="font-size:116px;margin-top:26px">Comprá<br><span class="g">esta noche</span></h1>
    <div class="line" style="margin:46px auto;width:300px"></div>
    <p style="font-size:50px">y lo recibís <b class="g2">${cuando}</b></p>
  </div>
  <div class="abs centro" style="bottom:220px;left:0;right:0">${pildoraWeb()}${linkBio}</div>`,

  // N2 · Ruta
  (L, cuando) => `
  ${marca(L)}
  <div class="abs" style="top:310px;left:96px;right:96px">
    <span class="tag">Entrega rápida AMBA</span>
    <h2 style="font-size:104px;margin-top:34px">De nuestro<br>local a <span class="g">tu casa</span></h2>
  </div>
  <div class="ruta" style="top:830px">
    <div class="pto"><b>HOY</b><span>Comprás</span></div>
    <div class="cam">${ico.camion(130)}</div>
    <div class="pto pto-g"><b>${cuando.replace('el ', '').toUpperCase()}</b><span>Lo recibís</span></div>
  </div>
  <div class="abs" style="top:1170px;left:96px;right:96px">
    <p style="font-size:44px">Pedí antes de dormir y <b>te llega ${cuando}</b> si estás en AMBA.</p>
  </div>
  <div class="abs centro" style="bottom:220px;left:0;right:0">${pildoraWeb()}${linkBio}</div>`,

  // N3 · Hoy → mañana (dos fechas)
  (L, cuando) => `
  ${marca(L)}
  <div class="abs centro" style="top:320px;left:60px;right:60px">
    <div class="kick">Última llamada del día</div>
    <h2 style="font-size:96px;margin-top:20px">¿Lo querés <span class="g">${cuando}</span>?</h2>
  </div>
  <div class="abs" style="top:720px;left:80px;right:80px;display:flex;align-items:center;justify-content:space-between">
    <div class="cal"><div class="cal-h">HOY</div><div class="cal-b">${ico.bolsa(110, '#F2EDE4')}<span>Comprás</span></div></div>
    <div>${ico.flecha(90)}</div>
    <div class="cal cal-g"><div class="cal-h">${cuando.replace('el ', '').toUpperCase()}</div><div class="cal-b">${ico.camion(110, '#0B0B0C')}<span>Lo tenés</span></div></div>
  </div>
  <div class="abs centro" style="top:1240px;left:80px;right:80px"><p style="font-size:40px" class="mut">Válido para envíos dentro de AMBA</p></div>
  <div class="abs centro" style="bottom:220px;left:0;right:0">${pildoraWeb()}${linkBio}</div>`,

  // N4 · Bordó: vos dormís, nosotros preparamos
  (L, cuando) => `
  <div class="bg-bordo"></div>
  ${marca(L)}
  <div class="abs" style="top:360px;left:96px;right:96px">
    <h1 style="font-size:124px;line-height:1.05">Vos<br>dormís.</h1>
    <h1 style="font-size:124px;line-height:1.05;margin-top:30px" class="g">Nosotros<br>lo preparamos.</h1>
    <div class="line" style="margin:56px 0"></div>
    <p style="font-size:46px">Comprá esta noche y te llega <b class="g2">${cuando}</b> en AMBA.</p>
  </div>
  <div class="abs centro" style="bottom:220px;left:0;right:0">${pildoraWeb()}${linkBio}</div>`,

  // N5 · 3 pasos
  (L, cuando) => `
  ${marca(L)}
  <div class="abs" style="top:300px;left:96px;right:96px">
    <span class="tag">AMBA</span>
    <h2 style="font-size:100px;margin-top:30px">Así de <span class="g">fácil</span></h2>
  </div>
  <div class="abs" style="top:640px;left:96px;right:96px">
    ${[['Entrás a la web', 'drakofit.com.ar'], ['Comprás esta noche', 'Antes de irte a dormir'], [`Lo recibís ${cuando}`, 'Si estás en AMBA']].map(([t, s], i) => `
    <div class="paso"><div class="num">${i + 1}</div><div><b>${t}</b><span>${s}</span></div></div>`).join('')}
  </div>
  <div class="abs centro" style="bottom:220px;left:0;right:0">${pildoraWeb()}${linkBio}</div>`,

  // N6 · Navegador
  (L, cuando) => `
  ${marca(L)}
  <div class="abs centro" style="top:300px;left:60px;right:60px">
    <h2 style="font-size:96px">Un click y<br>llega <span class="g">${cuando}</span></h2>
  </div>
  <div class="nav" style="top:640px">
    <div class="nav-bar"><i></i><i></i><i></i><div class="nav-url">${ico.link(30, '#A39E95')} drakofit.com.ar</div></div>
    <div class="nav-body">
      <img src="${L}" style="width:220px">
      <div class="nav-logo">DRAKOFIT</div>
      <div class="kick" style="margin-top:14px">Suplementos 100% originales</div>
      <div class="nav-btn">Comprar ahora</div>
    </div>
  </div>
  <div class="abs centro" style="top:1530px;left:60px;right:60px"><p style="font-size:40px">Comprá esta noche y te llega <b>${cuando}</b> en AMBA</p></div>
  <div class="abs centro" style="bottom:210px;left:0;right:0">${linkBio}</div>`,

  // N7 · AMBA gigante
  (L, cuando) => `
  <div class="cielo"></div>
  ${marca(L)}
  <div class="abs centro" style="top:330px;left:0;right:0">
    <div class="kick">Envío exprés</div>
    <div class="amba">AMBA</div>
  </div>
  <div class="abs centro" style="top:760px;left:70px;right:70px">
    <div class="orn">${ico.estrella(22)}<i></i>${ico.luna(46)}<i></i>${ico.estrella(22)}</div>
    <h2 style="font-size:82px;margin-top:40px">Si comprás <span class="g">hoy</span>,<br>te llega <span class="g">${cuando}</span></h2>
  </div>
  <div class="abs centro" style="bottom:220px;left:0;right:0">${pildoraWeb()}${linkBio}</div>`,
];

// ============================================================
// HISTORIA 2 · DATO CURIOSO (plantilla fija)
// ============================================================
const destacar = (s) => s.replace(/\*(.+?)\*/g, '<span class="g">$1</span>');
const dato = (L, d, n) => {
  const largoTit = d.titulo.replace(/\*/g, '').length;
  const fsTit = largoTit > 44 ? 72 : largoTit > 32 ? 84 : 96;
  return `
  <div class="abs" style="top:140px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:center">
    <div class="marca" style="position:static"><img src="${L}"><span>DRAKOFIT</span></div>
    <div class="nro">N.º ${String(n).padStart(2, '0')}</div>
  </div>
  <div class="abs" style="top:330px;left:96px;right:96px">
    <span class="tag">Dato curioso del día</span>
    <div class="kick" style="margin-top:34px">${d.tema}</div>
  </div>
  <div class="abs" style="top:${d.stat ? 520 : 560}px;left:96px;right:96px">
    ${d.stat ? `<div class="stat">${d.stat}</div><div class="stat-l">${d.statLabel}</div>` : `<div class="comillas">“</div>`}
    <h2 style="font-size:${fsTit}px;margin-top:${d.stat ? 46 : 0}px">${destacar(d.titulo)}</h2>
    <div class="line"></div>
    <p style="font-size:42px;line-height:1.45">${d.texto}</p>
    <div class="fuente">Fuente: ${d.fuente}</div>
  </div>
  <div class="abs" style="bottom:230px;left:96px;right:96px;display:flex;justify-content:space-between;align-items:flex-end">
    <div class="lema">La ciencia,<br><span class="g">no el mito</span></div>
    <div class="sab">¿Lo sabías?<br><span>Respondé esta historia</span></div>
  </div>`;
};

module.exports = { horarios, noche, dato };
