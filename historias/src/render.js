// Genera todas las historias como JPG 1080x1920.
// Uso: node historias/src/render.js            (todas)
//      node historias/src/render.js horarios   (solo un grupo: horarios | noche | datos)
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');
const { horarios, noche, dato } = require('./disenos');

const RAIZ = path.resolve(__dirname, '..', '..');
const FUENTES = path.join(RAIZ, 'assets', 'fonts');
const SALIDA = path.join(RAIZ, 'historias');
const datos = require('./datos.json');

const ff = (fam, w) => `@font-face{font-family:${fam};font-weight:${w};src:url('${pathToFileURL(path.join(FUENTES, `${fam}-${w}.ttf`)).href}')}`;
const FONTS = [['Cinzel', 700], ['Cinzel', 900], ['Oswald', 400], ['Oswald', 500], ['Oswald', 600], ['Oswald', 700],
  ['Inter', 400], ['Inter', 500], ['Inter', 600], ['Inter', 700], ['Inter', 800]].map(([f, w]) => ff(f, w)).join('\n');

const CSS = `${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#0B0B0C}
.s{position:relative;width:1080px;height:1920px;color:#F2EDE4;font-family:Inter,sans-serif;overflow:hidden;
  background:radial-gradient(ellipse 1000px 900px at 90% 6%,rgba(122,18,34,.42),transparent 70%),
             radial-gradient(ellipse 900px 800px at 0% 100%,rgba(212,175,55,.09),transparent 70%),#0B0B0C}
.grain{position:absolute;inset:0;opacity:.06;pointer-events:none;z-index:50;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")}
.col{position:absolute;top:250px;bottom:250px;left:90px;right:90px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;z-index:3}
.bg-bordo{position:absolute;inset:0;background:radial-gradient(ellipse 900px 1100px at 50% 40%,#6A1426,#4A0E1A 60%,#2A0710)}
.cielo{position:absolute;inset:0;background:radial-gradient(ellipse 800px 700px at 50% 30%,rgba(212,175,55,.14),transparent 70%),
  radial-gradient(2px 2px at 120px 300px,#F2EDE4,transparent),radial-gradient(2px 2px at 900px 220px,#F2EDE4,transparent),
  radial-gradient(1.5px 1.5px at 300px 520px,#D4AF37,transparent),radial-gradient(2px 2px at 860px 640px,#F2EDE4,transparent),
  radial-gradient(1.5px 1.5px at 140px 1000px,#D4AF37,transparent),radial-gradient(2px 2px at 980px 1100px,#F2EDE4,transparent),
  radial-gradient(1.5px 1.5px at 60px 1400px,#F2EDE4,transparent),radial-gradient(2px 2px at 760px 1600px,#D4AF37,transparent)}
.tag{display:inline-block;background:#B0141F;color:#fff;font-family:Oswald;font-weight:500;font-size:38px;letter-spacing:6px;padding:12px 26px;text-transform:uppercase}
.kick{font-family:Oswald;font-weight:500;font-size:40px;letter-spacing:7px;color:#C9C3B8;text-transform:uppercase}
h1,h2{font-family:Cinzel;font-weight:900;text-transform:uppercase;line-height:1.04;letter-spacing:1px;color:#F2EDE4}
.g{color:#D4AF37}
.line{height:4px;width:200px;background:#D4AF37;margin:56px 0}
.hora{font-family:Cinzel;font-weight:900;color:#F2EDE4;line-height:1.05}
.hora.g{color:#D4AF37}
.bl{margin:10px 0}.bl .hora{margin-top:14px}
.bl-o .kick{color:#3A2A08}.bl-o .hora{color:#0B0B0C}
.orn{display:flex;align-items:center;justify-content:center;gap:18px;margin:60px 0}
.orn i{display:block;width:130px;height:2px;background:rgba(212,175,55,.6)}
.dos{display:flex;gap:34px;width:100%}
.caja{flex:1;border:3px solid rgba(212,175,55,.55);border-radius:30px;padding:40px 20px;background:rgba(212,175,55,.05)}
.dia{display:flex;justify-content:space-between;align-items:baseline;padding:30px 6px;border-bottom:2px solid rgba(212,175,55,.25)}
.dia span{font-family:Cinzel;font-weight:700;font-size:54px;text-transform:uppercase}
.dia b{font-family:Oswald;font-weight:600;font-size:56px;letter-spacing:2px;color:#D4AF37}
.dia-f span{color:#D4AF37}.dia-f b{color:#F6DD86}
.fila{display:flex;justify-content:space-between;align-items:baseline;padding:36px 6px;border-top:2px solid rgba(212,175,55,.35)}
.fila:last-child{border-bottom:2px solid rgba(212,175,55,.35)}
.fila span{font-family:Oswald;font-weight:500;font-size:42px;letter-spacing:4px;text-transform:uppercase;color:#C9C3B8}
.fila b{font-family:Cinzel;font-weight:900;font-size:66px;color:#D4AF37}
.circs{display:flex;gap:22px;justify-content:center}
.circs i{width:118px;height:118px;border-radius:50%;border:3px solid #D4AF37;display:flex;align-items:center;justify-content:center;
  font-style:normal;font-family:Cinzel;font-weight:900;font-size:58px;color:#F2EDE4}
.circs i.cg{background:linear-gradient(160deg,#F6DD86,#D4AF37 60%,#B8912A);color:#0B0B0C;border:none}
.sep{width:100%;height:2px;background:rgba(212,175,55,.35);margin:90px 0}
.tl{width:100%;margin:40px 0;text-align:left}
.tl-top{display:flex;justify-content:space-between;align-items:baseline}
.tl-top span{font-family:Oswald;font-weight:500;font-size:40px;letter-spacing:4px;text-transform:uppercase;color:#C9C3B8}
.tl-top b{font-family:Cinzel;font-weight:900;font-size:64px;color:#F2EDE4}
.tl-bar{height:40px;border-radius:20px;background:rgba(242,237,228,.1);margin-top:26px;overflow:hidden}
.tl-bar i{display:block;height:100%;border-radius:20px;background:linear-gradient(90deg,#B8912A,#D4AF37,#F6DD86)}
.tl-esc{display:flex;justify-content:space-between;font-family:Oswald;font-size:30px;letter-spacing:3px;color:#8E897F;margin-top:12px}
.tarjeta{width:100%;border-radius:40px;padding:80px 40px;background:linear-gradient(160deg,#F6DD86,#D4AF37 55%,#B8912A);box-shadow:0 30px 90px rgba(212,175,55,.18)}
.t-sep{height:3px;background:rgba(11,11,12,.25);margin:56px 60px}
.xxl{font-family:Cinzel;font-weight:900;font-size:260px;line-height:.95;text-transform:uppercase}
.xl{font-family:Cinzel;font-weight:900;font-size:150px;line-height:1.1;text-transform:uppercase}
.l{font-family:Cinzel;font-weight:900;font-size:100px;line-height:1.12;text-transform:uppercase}
.m{font-family:Oswald;font-weight:500;font-size:56px;letter-spacing:8px;text-transform:uppercase;color:#C9C3B8}
.amba{font-family:Cinzel;font-weight:900;font-size:330px;line-height:1;background:linear-gradient(180deg,#F6DD86,#D4AF37 55%,#8A6A1C);-webkit-background-clip:text;color:transparent}
.amba-s{font-family:Oswald;font-weight:600;font-size:48px;letter-spacing:14px;text-transform:uppercase;color:#D4AF37;margin-top:80px;
  border:3px solid rgba(212,175,55,.6);padding:14px 40px 14px 54px;border-radius:999px}
.disco{width:400px;height:400px;border-radius:50%;background:linear-gradient(160deg,#F6DD86,#D4AF37 60%,#B8912A);display:flex;align-items:center;justify-content:center;box-shadow:0 0 120px rgba(212,175,55,.3)}
.stat{font-family:Cinzel;font-weight:900;font-size:180px;line-height:1;margin-top:56px;background:linear-gradient(180deg,#F6DD86,#D4AF37 60%,#9C7A22);-webkit-background-clip:text;color:transparent}
.stat-l{font-family:Oswald;font-weight:500;font-size:40px;letter-spacing:6px;text-transform:uppercase;color:#E9E3D8;margin-top:14px}
.col-dato{top:210px;bottom:var(--pj,700px);justify-content:center}
.pj{position:absolute;left:0;right:0;bottom:170px;height:calc(var(--pj,700px) - 220px);display:flex;justify-content:center;align-items:flex-end;z-index:2}
.pj img{height:100%;opacity:.92;-webkit-mask-image:radial-gradient(farthest-side,#000 70%,transparent 100%)}
.txt{font-size:50px;line-height:1.4;color:#E9E3D8}
.fuente{font-family:Inter;font-size:30px;color:#8E897F;margin-top:56px;font-style:italic}
`;

const page = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="s">${body}<div class="grain"></div></div></body></html>`;

async function main() {
  const solo = process.argv[2];
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const tmp = path.join(SALIDA, 'src', '_tmp.html');
  const shot = async (html, out, ajustar = false) => {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(tmp, html);
    await pg.goto(pathToFileURL(tmp).href);
    await pg.evaluate(() => document.fonts.ready);
    if (ajustar) {
      // Achica el personaje hasta que el texto entre sin superponerse
      await pg.evaluate(() => {
        const s = document.querySelector('.s'), c = document.querySelector('.col-dato');
        for (let pj = 700; pj >= 420; pj -= 20) {
          s.style.setProperty('--pj', pj + 'px');
          if (c.scrollHeight <= c.clientHeight + 1) break;
        }
      });
    }
    await pg.screenshot({ path: out, type: 'jpeg', quality: 92 });
    console.log('ok', path.relative(RAIZ, out));
  };
  if (!solo || solo === 'horarios') {
    for (let i = 0; i < horarios.length; i++) await shot(page(horarios[i]()), path.join(SALIDA, 'horarios', `horarios-${i + 1}.jpg`));
  }
  if (!solo || solo === 'noche') {
    for (let i = 0; i < noche.length; i++) {
      await shot(page(noche[i]('mañana')), path.join(SALIDA, 'noche', `noche-${i + 1}-manana.jpg`));
      await shot(page(noche[i]('el lunes')), path.join(SALIDA, 'noche', `noche-${i + 1}-lunes.jpg`));
    }
  }
  if (!solo || solo === 'datos') {
    for (let i = 0; i < datos.length; i++) {
      const f = path.join(__dirname, 'img', 'recorte', `${datos[i].personaje}.jpg`);
      const img = fs.existsSync(f) ? pathToFileURL(f).href : null;
      await shot(page(dato(datos[i], img)), path.join(SALIDA, 'datos', `dato-${String(i + 1).padStart(2, '0')}.jpg`), true);
    }
  }
  fs.rmSync(tmp, { force: true });
  await browser.close();
}

main().catch((e) => { console.error(e); process.exit(1); });
