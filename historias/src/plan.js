// Decide qué imagen se publica en cada franja, según la fecha en Argentina.
// Uso: node historias/src/plan.js [horarios|dato|noche] [AAAA-MM-DD]
//      node historias/src/plan.js semana [AAAA-MM-DD]   → muestra la semana completa
//
// Reglas:
// - horarios (9:00) y noche (20:00): 7 diseños por semana (lunes a domingo). Cada semana
//   se usa un orden distinto, fijo y reproducible (semilla = año + semana ISO). Nunca se
//   repite el orden de la semana anterior ni el diseño del domingo anterior el lunes.
// - noche: viernes y sábado dice «el lunes» (no hay despachos el fin de semana); el resto, «mañana».
// - dato (13:00): recorre los 45 datos en orden, uno por día, y al terminar vuelve a empezar.

const REPO = 'drakofitsuplementos-cyber/drakofit';
const REF = process.env.HISTORIAS_REF || 'main';
const INICIO_DATOS = '2026-12-03'; // el dato N.º 01 sale este día
const TOTAL_DATOS = require('./datos.json').length;
const N = 7;

const hoyAR = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' });
const aUTC = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const diaSemana = (s) => (aUTC(s).getUTCDay() + 6) % 7; // 0 = lunes … 6 = domingo

function semanaISO(s) {
  const d = aUTC(s);
  d.setUTCDate(d.getUTCDate() + 3 - diaSemana(s)); // jueves de esa semana
  const y = d.getUTCFullYear();
  const w = 1 + Math.round((d - Date.UTC(y, 0, 4)) / 864e5 / 7 - (3 - ((new Date(Date.UTC(y, 0, 4)).getUTCDay() + 6) % 7)) / 7);
  return { y, w, lunes: new Date(d.getTime() - 3 * 864e5) };
}

function mulberry32(a) {
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function mezcla(semilla) {
  const r = mulberry32(semilla), a = [1, 2, 3, 4, 5, 6, 7];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Orden de la semana: se calcula en cadena desde una semana ancla para poder
// garantizar que no repita el orden ni el diseño de la semana anterior.
const ANCLA = '2026-11-30'; // lunes
const cache = {};
function ordenSemana(tipo, lunesStr) {
  const key = tipo + lunesStr;
  if (cache[key]) return cache[key];
  const sal = tipo === 'noche' ? 7919 : 104729;
  const { y, w } = semanaISO(lunesStr);
  let previa = null;
  if (lunesStr > ANCLA) {
    const p = new Date(aUTC(lunesStr).getTime() - 7 * 864e5).toISOString().slice(0, 10);
    previa = ordenSemana(tipo, p);
  }
  let intento = 0, orden;
  do {
    orden = mezcla(y * 1000 + w * 10 + sal + intento * 7777);
    intento++;
  } while (previa && (orden.join() === previa.join() || orden[0] === previa[6]));
  return (cache[key] = orden);
}

function lunesDe(s) { return new Date(aUTC(s).getTime() - diaSemana(s) * 864e5).toISOString().slice(0, 10); }

function plan(tipo, fecha = hoyAR()) {
  const url = (f) => `https://raw.githubusercontent.com/${REPO}/${REF}/historias/${f}`;
  const dia = diaSemana(fecha);
  if (tipo === 'horarios') {
    const n = ordenSemana('horarios', lunesDe(fecha))[dia];
    const f = `horarios/horarios-${n}.jpg`;
    return { tipo, fecha, diseno: n, archivo: f, url: url(f) };
  }
  if (tipo === 'noche') {
    const n = ordenSemana('noche', lunesDe(fecha))[dia];
    const variante = dia === 4 || dia === 5 ? 'lunes' : 'manana';
    const f = `noche/noche-${n}-${variante}.jpg`;
    return { tipo, fecha, diseno: n, variante, archivo: f, url: url(f) };
  }
  if (tipo === 'dato') {
    const dias = Math.round((aUTC(fecha) - aUTC(INICIO_DATOS)) / 864e5);
    const n = (((dias % TOTAL_DATOS) + TOTAL_DATOS) % TOTAL_DATOS) + 1;
    const f = `datos/dato-${String(n).padStart(2, '0')}.jpg`;
    return { tipo, fecha, dato: n, archivo: f, url: url(f) };
  }
  throw new Error('tipo inválido: ' + tipo);
}

module.exports = { plan, ordenSemana, lunesDe };

if (require.main === module) {
  const [tipo = 'semana', fecha = hoyAR()] = process.argv.slice(2);
  if (tipo === 'semana') {
    const nombres = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const l = lunesDe(fecha);
    for (let i = 0; i < 7; i++) {
      const f = new Date(aUTC(l).getTime() + i * 864e5).toISOString().slice(0, 10);
      const h = plan('horarios', f), d = plan('dato', f), n = plan('noche', f);
      console.log(`${nombres[i]} ${f} | 9h horarios-${h.diseno} | 13h dato-${String(d.dato).padStart(2, '0')} | 20h noche-${n.diseno} (${n.variante})`);
    }
  } else {
    console.log(JSON.stringify(plan(tipo, fecha), null, 2));
  }
}
