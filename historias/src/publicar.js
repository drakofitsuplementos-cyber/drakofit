// Publica la historia del día en Instagram usando la API oficial (Instagram Login).
// Lo corre GitHub Actions (.github/workflows/historias.yml). La llave va en el secreto IG_TOKEN.
// Uso: IG_TOKEN=... node historias/src/publicar.js <horarios|dato|noche> [--probar]
//   --probar: arma la historia en Instagram pero NO la publica (sirve para verificar la llave).
const { plan } = require('./plan');

const API = 'https://graph.instagram.com/v21.0';
const TOKEN = (process.env.IG_TOKEN || '').trim().replace(/^["']|["']$/g, '');
const [tipo, modo] = process.argv.slice(2);
const probar = modo === '--probar';
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function ig(metodo, ruta, params = {}) {
  const url = new URL(API + ruta);
  const body = new URLSearchParams({ ...params, access_token: TOKEN });
  const res = metodo === 'GET'
    ? await fetch(url + '?' + body)
    : await fetch(url, { method: 'POST', body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(`${ruta}: ${JSON.stringify(json.error || json)}`);
  return json;
}

async function main() {
  if (!TOKEN) throw new Error('Falta el secreto IG_TOKEN');
  if (!['horarios', 'dato', 'noche'].includes(tipo)) throw new Error('Tipo inválido: ' + tipo);

  const p = plan(tipo);
  console.log(`Historia ${tipo} del ${p.fecha}: ${p.archivo}`);

  // Mantiene viva la llave (cada uso la extiende 60 días). Si falla, sigue igual.
  await ig('GET', '/refresh_access_token', { grant_type: 'ig_refresh_token' })
    .then((r) => console.log(`Llave renovada (vence en ${Math.round(r.expires_in / 86400)} días)`))
    .catch((e) => console.log('Aviso: no se pudo renovar la llave:', e.message));

  const yo = await ig('GET', '/me', { fields: 'username' });
  console.log('Cuenta:', yo.username);

  const { id } = await ig('POST', '/me/media', { media_type: 'STORIES', image_url: p.url });
  console.log('Contenedor:', id);

  // Espera a que Instagram termine de procesar la imagen
  for (let i = 0; i < 20; i++) {
    const { status_code } = await ig('GET', '/' + id, { fields: 'status_code' });
    if (status_code === 'FINISHED') break;
    if (status_code === 'ERROR' || status_code === 'EXPIRED') throw new Error('Instagram no pudo procesar la imagen: ' + status_code);
    await esperar(3000);
  }

  if (probar) { console.log('Modo prueba: todo OK, no se publicó nada.'); return; }

  let ultimoError;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const r = await ig('POST', '/me/media_publish', { creation_id: id });
      console.log('Publicada. id:', r.id);
      return;
    } catch (e) { ultimoError = e; console.log(`Intento ${intento} falló:`, e.message); await esperar(10000); }
  }
  throw ultimoError;
}

main().catch((e) => { console.error('ERROR:', e.message); process.exit(1); });
