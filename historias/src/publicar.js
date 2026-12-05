// Publica la historia del día en Instagram usando la API oficial de Meta.
// Lo corre GitHub Actions (.github/workflows/historias.yml). La llave va en el secreto IG_TOKEN.
// Acepta las dos clases de llave:
//   - EAA...  (inicio de sesión con Facebook) → graph.facebook.com + cuenta de Instagram vinculada a la página
//   - IGAA... (inicio de sesión con Instagram) → graph.instagram.com
// Uso: IG_TOKEN=... node historias/src/publicar.js <horarios|dato|noche> [--probar]
//   --probar: arma la historia en Instagram pero NO la publica (sirve para verificar la llave).
const { plan } = require('./plan');

const TOKEN = (process.env.IG_TOKEN || '').trim().replace(/^["']|["']$/g, '');
const FACEBOOK = TOKEN.startsWith('EAA');
const API = FACEBOOK ? 'https://graph.facebook.com/v21.0' : 'https://graph.instagram.com/v21.0';
const [tipo, modo] = process.argv.slice(2);
const probar = modo === '--probar';
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(metodo, ruta, params = {}) {
  const body = new URLSearchParams({ ...params, access_token: TOKEN });
  const res = metodo === 'GET'
    ? await fetch(`${API}${ruta}?${body}`)
    : await fetch(API + ruta, { method: 'POST', body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(`${ruta}: ${JSON.stringify(json.error || json)}`);
  return json;
}

// Devuelve el id de la cuenta de Instagram a la que se publica
async function cuentaInstagram() {
  if (!FACEBOOK) {
    const yo = await api('GET', '/me', { fields: 'user_id,username' });
    console.log('Cuenta:', yo.username);
    return 'me';
  }
  // Vencimiento de la llave de Facebook (solo informativo)
  await api('GET', '/debug_token', { input_token: TOKEN }).then(({ data }) => {
    console.log(data.expires_at === 0 ? 'Llave: no vence' : `Llave: vence en ${Math.round((data.expires_at * 1000 - Date.now()) / 864e5)} días`);
  }).catch(() => {});
  const { data = [] } = await api('GET', '/me/accounts', { fields: 'name,instagram_business_account{id,username}', limit: '100' });
  const conIG = data.filter((p) => p.instagram_business_account);
  const elegida = conIG.find((p) => /drakofit/i.test(p.instagram_business_account.username || '')) || conIG[0];
  if (!elegida) throw new Error('La llave no ve ninguna página de Facebook con Instagram vinculado. Páginas: ' + data.map((p) => p.name).join(', '));
  console.log(`Cuenta: ${elegida.instagram_business_account.username} (página ${elegida.name})`);
  return elegida.instagram_business_account.id;
}

async function main() {
  if (!TOKEN) throw new Error('Falta el secreto IG_TOKEN');
  if (!['horarios', 'dato', 'noche'].includes(tipo)) throw new Error('Tipo inválido: ' + tipo);

  const p = plan(tipo);
  console.log(`Historia ${tipo} del ${p.fecha}: ${p.archivo}`);

  if (!FACEBOOK) {
    // Mantiene viva la llave de Instagram (cada uso la extiende 60 días)
    await api('GET', '/refresh_access_token', { grant_type: 'ig_refresh_token' })
      .then((r) => console.log(`Llave renovada (vence en ${Math.round(r.expires_in / 86400)} días)`))
      .catch((e) => console.log('Aviso: no se pudo renovar la llave:', e.message));
  }

  const ig = await cuentaInstagram();
  const { id } = await api('POST', `/${ig}/media`, { media_type: 'STORIES', image_url: p.url });
  console.log('Contenedor:', id);

  // Espera a que Instagram termine de procesar la imagen
  for (let i = 0; i < 20; i++) {
    const { status_code } = await api('GET', '/' + id, { fields: 'status_code' });
    if (status_code === 'FINISHED') break;
    if (status_code === 'ERROR' || status_code === 'EXPIRED') throw new Error('Instagram no pudo procesar la imagen: ' + status_code);
    await esperar(3000);
  }

  if (probar) { console.log('Modo prueba: todo OK, no se publicó nada.'); return; }

  let ultimoError;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const r = await api('POST', `/${ig}/media_publish`, { creation_id: id });
      console.log('Publicada. id:', r.id);
      return;
    } catch (e) { ultimoError = e; console.log(`Intento ${intento} falló:`, e.message); await esperar(10000); }
  }
  throw ultimoError;
}

main().catch((e) => { console.error('ERROR:', e.message); process.exit(1); });
