// Diseños de historias Drakofit (1080x1920). Cada función devuelve el <body> en HTML.
// Criterios: poco texto, lectura simple, contenido centrado, sin links, botones ni marca.
// Paleta: negro #0B0B0C, bordó #4A0E1A, dorado #D4AF37, rojo #B0141F, marfil #F2EDE4.
// Tipografía: Cinzel (títulos), Oswald (etiquetas), Inter (texto).

const SEM = { dias: 'Lunes a viernes', corto: 'Lun a vie', desde: '9:00', hasta: '17:30' };
const FDS = { dias: 'Sábados y domingos', corto: 'Sáb y dom', desde: '9:00', hasta: '20:00' };

const ico = {
  reloj: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
  luna: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>`,
  camion: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.4" stroke-linejoin="round"><path d="M2 6h11v10H2z"/><path d="M13 9h4.5l3.5 4v3h-8z"/><circle cx="6" cy="17.5" r="1.8" fill="#0B0B0C"/><circle cx="17" cy="17.5" r="1.8" fill="#0B0B0C"/></svg>`,
  bolsa: (s = 64, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.4"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  flechaAbajo: (s = 90, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6"><path d="M12 3v17M6 14l6 6 6-6"/></svg>`,
  estrella: (s = 22, c = '#D4AF37') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M12 2l1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-1.8z"/></svg>`,
};
const orn = (centro = ico.estrella(22)) => `<div class="orn">${ico.estrella(16)}<i></i>${centro}<i></i>${ico.estrella(16)}</div>`;
const col = (html, extra = '') => `<div class="col" ${extra}>${html}</div>`;

const relojGrande = (tam = 520) => `
  <svg width="${tam}" height="${tam}" viewBox="0 0 640 640">
    <defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DD86"/><stop offset="1" stop-color="#B8912A"/></linearGradient></defs>
    <circle cx="320" cy="320" r="290" fill="none" stroke="rgba(212,175,55,.18)" stroke-width="3"/>
    <circle cx="320" cy="320" r="250" fill="rgba(212,175,55,.04)" stroke="url(#gg)" stroke-width="7"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 90) * Math.PI / 180; const r1 = i % 3 ? 222 : 206; return `<line x1="${320 + r1 * Math.cos(a)}" y1="${320 + r1 * Math.sin(a)}" x2="${320 + 236 * Math.cos(a)}" y2="${320 + 236 * Math.sin(a)}" stroke="#D4AF37" stroke-width="${i % 3 ? 3 : 7}"/>`; }).join('')}
    <line x1="320" y1="320" x2="320" y2="140" stroke="#F2EDE4" stroke-width="11" stroke-linecap="round"/>
    <line x1="320" y1="320" x2="${320 + 135 * Math.cos(-150 * Math.PI / 180)}" y2="${320 + 135 * Math.sin(-150 * Math.PI / 180)}" stroke="#D4AF37" stroke-width="15" stroke-linecap="round"/>
    <circle cx="320" cy="320" r="17" fill="#D4AF37"/>
  </svg>`;

// Bloque simple de horario: días arriba, horas abajo
const bloque = (h, tam = 110) => `<div class="bl"><div class="kick">${h.dias}</div><div class="hora" style="font-size:${tam}px">${h.desde} – ${h.hasta}</div></div>`;

// ============================================================
// HISTORIA 1 · HORARIOS DE RETIRO (7 diseños, lectura simple)
// ============================================================
const horarios = [
  // H1 · Reloj + dos cajas
  () => col(`
    <h2 style="font-size:92px">Horarios<br>de <span class="g">retiro</span></h2>
    <div style="margin:70px 0">${relojGrande(500)}</div>
    <div class="dos">
      ${[SEM, FDS].map((h) => `<div class="caja"><div class="kick">${h.corto}</div><div class="hora" style="font-size:72px;margin-top:14px">${h.desde}<br>${h.hasta}</div></div>`).join('')}
    </div>`),

  // H2 · Semana día por día
  () => col(`
    <h2 style="font-size:92px;margin-bottom:70px">Horarios<br>de <span class="g">retiro</span></h2>
    <div style="width:100%">
    ${['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d, i) => {
      const h = i < 5 ? SEM : FDS;
      return `<div class="dia ${i >= 5 ? 'dia-f' : ''}"><span>${d}</span><b>${h.desde} – ${h.hasta}</b></div>`;
    }).join('')}
    </div>`),

  // H3 · Dos bloques grandes sobre bordó
  () => `<div class="bg-bordo"></div>` + col(`
    <div style="margin-bottom:60px">${ico.reloj(130)}</div>
    <h2 style="font-size:92px">Horarios<br>de <span class="g">retiro</span></h2>
    <div style="height:110px"></div>
    ${bloque(SEM)}
    ${orn()}
    ${bloque(FDS)}`),

  // H4 · Reloj grande arriba + filas
  () => col(`
    ${relojGrande(560)}
    <h2 style="font-size:84px;margin:70px 0 50px">Retirá <span class="g">tu pedido</span></h2>
    <div style="width:100%">
      ${[SEM, FDS].map((h) => `<div class="fila"><span>${h.dias}</span><b>${h.desde} – ${h.hasta}</b></div>`).join('')}
    </div>`),

  // H5 · Días como círculos
  () => col(`
    <h2 style="font-size:92px;margin-bottom:110px">Horarios<br>de <span class="g">retiro</span></h2>
    <div class="circs">${['L', 'M', 'M', 'J', 'V'].map((x) => `<i>${x}</i>`).join('')}</div>
    <div class="hora" style="font-size:120px;margin:34px 0 0">${SEM.desde} – ${SEM.hasta}</div>
    <div class="sep"></div>
    <div class="circs">${['S', 'D'].map((x) => `<i class="cg">${x}</i>`).join('')}</div>
    <div class="hora g" style="font-size:120px;margin:34px 0 0">${FDS.desde} – ${FDS.hasta}</div>`),

  // H6 · Barras de horario (línea de tiempo 9 a 20 h)
  () => {
    const barra = (h, hasta) => `
      <div class="tl">
        <div class="tl-top"><span>${h.dias}</span><b>${h.desde} – ${h.hasta}</b></div>
        <div class="tl-bar"><i style="width:${((hasta - 9) / 11) * 100}%"></i></div>
        <div class="tl-esc"><span>9 h</span><span>20 h</span></div>
      </div>`;
    return col(`
      <div style="margin-bottom:60px">${ico.reloj(130)}</div>
      <h2 style="font-size:92px;margin-bottom:110px">Horarios<br>de <span class="g">retiro</span></h2>
      ${barra(SEM, 17.5)}
      ${barra(FDS, 20)}`);
  },

  // H7 · Tarjeta dorada central
  () => col(`
    <h2 style="font-size:92px;margin-bottom:90px">Horarios<br>de <span class="g">retiro</span></h2>
    <div class="tarjeta">
      ${bloque(SEM, 104).replace('class="bl"', 'class="bl bl-o"')}
      <div class="t-sep"></div>
      ${bloque(FDS, 104).replace('class="bl"', 'class="bl bl-o"')}
    </div>`),
];

// ============================================================
// HISTORIA 3 · COMPRÁ HOY, TE LLEGA MAÑANA (AMBA) · 7 diseños
// cuando = 'mañana' (dom–jue) o 'el lunes' (vie y sáb)
// ============================================================
const C = (cuando) => cuando.toUpperCase();
const noche = [
  // N1 · Luna
  (cuando) => `<div class="cielo"></div>` + col(`
    ${ico.luna(220)}
    <div class="xl" style="margin-top:90px">Comprá<br>hoy</div>
    ${orn()}
    <div class="m">te llega</div>
    <div class="xl g">${C(cuando)}</div>
    <div class="amba-s">AMBA</div>`),

  // N2 · AMBA gigante
  (cuando) => `<div class="cielo"></div>` + col(`
    <div class="amba">AMBA</div>
    ${orn(ico.luna(44))}
    <div class="l">Comprá <span class="g">hoy</span></div>
    <div class="l" style="margin-top:16px">Recibí <span class="g">${cuando}</span></div>`),

  // N3 · HOY ↓ MAÑANA
  (cuando) => col(`
    <div class="xxl">HOY</div>
    <div class="m" style="margin-top:6px">comprás</div>
    <div style="margin:70px 0">${ico.flechaAbajo(130)}</div>
    <div class="xxl g" style="font-size:${cuando.length > 7 ? 190 : 210}px">${C(cuando)}</div>
    <div class="m" style="margin-top:6px">lo tenés</div>
    <div class="amba-s" style="margin-top:90px">Envíos en AMBA</div>`),

  // N4 · Bordó
  (cuando) => `<div class="bg-bordo"></div>` + col(`
    <div class="l">Comprá</div>
    <div class="xl g">esta noche</div>
    ${orn(ico.luna(44))}
    <div class="l">y ${cuando}</div>
    <div class="xl g">lo tenés</div>
    <div class="amba-s">AMBA</div>`),

  // N5 · Camión
  (cuando) => col(`
    ${ico.camion(330)}
    <div class="m" style="margin-top:60px">Si comprás hoy, llega</div>
    <div class="xxl g" style="font-size:${cuando.length > 7 ? 180 : 200}px;margin-top:20px">${C(cuando)}</div>
    <div class="amba-s" style="margin-top:80px">Envíos en AMBA</div>`),

  // N6 · Bolsa + pedilo
  (cuando) => `<div class="cielo"></div>` + col(`
    ${ico.bolsa(260)}
    <div class="xl" style="margin-top:80px">Pedilo<br><span class="g">esta noche</span></div>
    ${orn()}
    <div class="l">Llega ${cuando}</div>
    <div class="amba-s">AMBA</div>`),

  // N7 · Luna en círculo dorado
  (cuando) => `<div class="cielo"></div>` + col(`
    <div class="disco">${ico.luna(230, '#0B0B0C')}</div>
    <div class="l" style="margin-top:100px">¿Comprás hoy?</div>
    <div class="xl g" style="margin-top:20px">${C(cuando)}</div>
    <div class="xl">lo tenés</div>
    <div class="amba-s">AMBA</div>`),
];

// ============================================================
// HISTORIA 2 · DATO CURIOSO (plantilla fija)
// ============================================================
const destacar = (s) => s.replace(/\*(.+?)\*/g, '<span class="g">$1</span>');
const dato = (d, img) => {
  const largo = d.titulo.replace(/\*/g, '').length;
  const fs = largo > 44 ? 78 : largo > 30 ? 88 : 98;
  return `
  <div class="col col-dato" style="align-items:flex-start;text-align:left">
    <span class="tag">Dato curioso</span>
    ${d.stat ? `<div class="stat">${d.stat}</div><div class="stat-l">${d.statLabel}</div>` : ''}
    <h2 style="font-size:${fs}px;margin-top:${d.stat ? 50 : 60}px">${destacar(d.titulo)}</h2>
    <div class="line"></div>
    <p class="txt">${d.texto}</p>
    <div class="fuente">Fuente: ${d.fuente}</div>
  </div>
  ${img ? `<div class="pj"><img src="${img}"></div>` : ''}`;
};

module.exports = { horarios, noche, dato };
