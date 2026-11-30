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
const LOGO = pathToFileURL(path.join(RAIZ, 'assets', 'logo_dragon_gold.png')).href;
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
.abs{position:absolute}
.centro{text-align:center}
.bg-bordo{position:absolute;inset:0;background:radial-gradient(ellipse 900px 1100px at 50% 35%,#6A1426,#4A0E1A 60%,#2A0710)}
.cielo{position:absolute;inset:0;background:radial-gradient(ellipse 800px 700px at 50% 22%,rgba(212,175,55,.16),transparent 70%),
  radial-gradient(2px 2px at 120px 300px,#F2EDE4,transparent),radial-gradient(2px 2px at 900px 220px,#F2EDE4,transparent),
  radial-gradient(1.5px 1.5px at 300px 520px,#D4AF37,transparent),radial-gradient(2px 2px at 820px 640px,#F2EDE4,transparent),
  radial-gradient(1.5px 1.5px at 180px 900px,#D4AF37,transparent),radial-gradient(2px 2px at 980px 1000px,#F2EDE4,transparent),
  radial-gradient(1.5px 1.5px at 60px 1300px,#F2EDE4,transparent),radial-gradient(2px 2px at 700px 1450px,#D4AF37,transparent)}
.marca{position:absolute;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:16px;
  font-family:Cinzel;font-weight:700;font-size:34px;letter-spacing:8px;color:#D4AF37;z-index:5}
.marca img{height:70px}
.tag{display:inline-block;background:#B0141F;color:#fff;font-family:Oswald;font-weight:500;font-size:32px;letter-spacing:5px;padding:10px 22px;text-transform:uppercase}
.kick{font-family:Oswald;font-weight:500;font-size:34px;letter-spacing:7px;color:#A39E95;text-transform:uppercase}
h1,h2{font-family:Cinzel;font-weight:900;text-transform:uppercase;line-height:1.04;letter-spacing:1px;color:#F2EDE4}
.g{color:#D4AF37}
.g2{color:#F6DD86}
p{color:#E9E3D8;line-height:1.4}
b{color:#fff;font-weight:700}
.mut{color:#A39E95}
.line{height:3px;background:linear-gradient(90deg,#D4AF37,rgba(212,175,55,0));margin:44px 0}
.hora{font-family:Cinzel;font-weight:900;font-size:92px;color:#F2EDE4;line-height:1.05;margin-top:8px}
.fila{border-top:2px solid rgba(212,175,55,.35);padding:34px 0}
.fila:last-child{border-bottom:2px solid rgba(212,175,55,.35)}
.web{display:inline-flex;align-items:center;gap:18px;background:linear-gradient(135deg,#F6DD86,#D4AF37 55%,#B8912A);color:#0B0B0C;
  font-family:Oswald;font-weight:700;font-size:52px;letter-spacing:4px;padding:26px 50px;border-radius:999px;box-shadow:0 18px 50px rgba(212,175,55,.25)}
.bio{font-family:Oswald;font-size:30px;letter-spacing:5px;text-transform:uppercase;color:#A39E95;margin-top:26px}
.sub{display:inline-flex;align-items:center;gap:14px;font-family:Oswald;font-weight:500;font-size:40px;letter-spacing:5px;text-transform:uppercase;color:#F2EDE4}
.numgig{font-family:Cinzel;font-weight:900;font-size:150px;line-height:1;color:#D4AF37;margin:14px 0 10px;text-shadow:0 8px 40px rgba(0,0,0,.35)}
.numgig .sep{font-size:90px;color:#F2EDE4;margin:0 22px;vertical-align:middle}
.orn{display:flex;align-items:center;justify-content:center;gap:18px;margin:44px 0}
.orn i{display:block;width:120px;height:2px;background:rgba(212,175,55,.6)}
.dos{display:flex;gap:30px;justify-content:center}
.caja{flex:1;border:2px solid rgba(212,175,55,.5);border-radius:28px;padding:36px 20px;background:rgba(212,175,55,.05);text-align:center}
.caja-g{background:linear-gradient(160deg,#F6DD86,#D4AF37 60%,#B8912A);border:none}
.ticket{position:absolute;left:110px;right:110px;border-radius:34px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.t-top{background:linear-gradient(135deg,#F6DD86,#D4AF37 60%,#B8912A);padding:56px 60px;text-align:center}
.t-tit{font-family:Cinzel;font-weight:900;font-size:66px;color:#0B0B0C;text-transform:uppercase;margin-top:10px}
.t-cut{height:0;border-top:4px dashed rgba(212,175,55,.6);background:#151416;position:relative}
.t-body{background:#151416;padding:40px 60px 50px}
.t-row{display:flex;justify-content:space-between;align-items:baseline;padding:28px 0;border-bottom:1px solid rgba(242,237,228,.12)}
.t-row span{font-family:Oswald;font-size:36px;letter-spacing:3px;text-transform:uppercase;color:#A39E95}
.t-row b{font-family:Cinzel;font-weight:900;font-size:52px;color:#D4AF37}
.t-code{display:flex;gap:4px;height:90px;margin-top:44px;justify-content:center}
.t-code i{display:block;background:#F2EDE4;opacity:.85}
.dia{display:flex;justify-content:space-between;align-items:baseline;padding:30px 0;border-bottom:1px solid rgba(212,175,55,.25)}
.dia span{font-family:Cinzel;font-weight:700;font-size:50px;text-transform:uppercase}
.dia b{font-family:Oswald;font-weight:600;font-size:50px;letter-spacing:2px;color:#D4AF37}
.dia-f span{color:#D4AF37}.dia-f b{color:#F6DD86}
.gig{font-family:Cinzel;font-weight:900;font-size:150px;line-height:.98;text-transform:uppercase}
.lin2{padding:26px 0;border-left:6px solid #D4AF37;padding-left:34px;margin-bottom:30px}
.franja{position:absolute;left:-200px;width:1500px;transform:rotate(-6deg);background:#D4AF37;color:#0B0B0C;
  font-family:Oswald;font-weight:700;font-size:54px;letter-spacing:6px;padding:20px 0;white-space:nowrap;overflow:hidden;z-index:2}
.franja.f2{background:#B0141F;color:#F2EDE4;transform:rotate(4deg)}
.ruta{position:absolute;left:96px;right:96px;display:flex;align-items:center;justify-content:space-between;
  background:repeating-linear-gradient(90deg,rgba(212,175,55,.7) 0 30px,transparent 30px 56px) center/100% 4px no-repeat}
.pto{background:#151416;border:2px solid rgba(212,175,55,.6);border-radius:24px;padding:24px 30px;text-align:center;min-width:240px}
.pto b{display:block;font-family:Cinzel;font-weight:900;font-size:54px;color:#F2EDE4}
.pto span{font-family:Oswald;font-size:30px;letter-spacing:4px;text-transform:uppercase;color:#A39E95}
.pto-g{background:linear-gradient(160deg,#F6DD86,#D4AF37);border:none}.pto-g b,.pto-g span{color:#0B0B0C}
.cam{background:#0B0B0C;padding:0 14px}
.cal{width:380px;border-radius:30px;overflow:hidden;border:2px solid rgba(212,175,55,.5);background:#151416}
.cal-h{background:#B0141F;color:#fff;font-family:Oswald;font-weight:700;font-size:48px;letter-spacing:6px;text-align:center;padding:22px}
.cal-b{padding:50px 20px;text-align:center}
.cal-b span{display:block;margin-top:22px;font-family:Cinzel;font-weight:900;font-size:50px;text-transform:uppercase}
.cal-g{border:none}.cal-g .cal-h{background:#0B0B0C;color:#D4AF37}.cal-g .cal-b{background:linear-gradient(160deg,#F6DD86,#D4AF37 60%,#B8912A)}.cal-g .cal-b span{color:#0B0B0C}
.paso{display:flex;align-items:center;gap:40px;padding:40px 0;border-bottom:1px solid rgba(212,175,55,.25)}
.paso .num{flex:0 0 130px;height:130px;border-radius:50%;background:linear-gradient(160deg,#F6DD86,#D4AF37 60%,#B8912A);color:#0B0B0C;
  font-family:Cinzel;font-weight:900;font-size:76px;display:flex;align-items:center;justify-content:center}
.paso b{display:block;font-family:Cinzel;font-weight:900;font-size:54px;text-transform:uppercase;line-height:1.1}
.paso span{display:block;font-family:Oswald;font-size:34px;letter-spacing:4px;text-transform:uppercase;color:#A39E95;margin-top:10px}
.nav{position:absolute;left:100px;right:100px;border-radius:30px;overflow:hidden;border:2px solid rgba(212,175,55,.45);box-shadow:0 30px 80px rgba(0,0,0,.5)}
.nav-bar{background:#1C1B1E;padding:26px 30px;display:flex;align-items:center;gap:14px}
.nav-bar i{width:20px;height:20px;border-radius:50%;background:#3A383C}
.nav-url{flex:1;margin-left:20px;background:#0B0B0C;border-radius:999px;padding:16px 28px;display:flex;align-items:center;gap:12px;
  font-family:Inter;font-weight:600;font-size:34px;color:#F2EDE4}
.nav-body{background:radial-gradient(ellipse 600px 500px at 50% 30%,rgba(122,18,34,.5),transparent 70%),#0F0E10;padding:70px 40px 70px;text-align:center}
.nav-logo{font-family:Cinzel;font-weight:900;font-size:80px;letter-spacing:10px;color:#D4AF37;margin-top:20px}
.nav-btn{display:inline-block;margin-top:44px;background:linear-gradient(135deg,#F6DD86,#D4AF37);color:#0B0B0C;font-family:Oswald;font-weight:700;
  font-size:42px;letter-spacing:5px;text-transform:uppercase;padding:24px 60px;border-radius:999px}
.amba{font-family:Cinzel;font-weight:900;font-size:330px;line-height:1;margin-top:20px;
  background:linear-gradient(180deg,#F6DD86,#D4AF37 55%,#8A6A1C);-webkit-background-clip:text;color:transparent}
.nro{font-family:Oswald;font-weight:500;font-size:34px;letter-spacing:5px;color:#A39E95}
.stat{font-family:Cinzel;font-weight:900;font-size:190px;line-height:1;background:linear-gradient(180deg,#F6DD86,#D4AF37 60%,#9C7A22);-webkit-background-clip:text;color:transparent}
.stat-l{font-family:Oswald;font-weight:500;font-size:36px;letter-spacing:6px;text-transform:uppercase;color:#E9E3D8;margin-top:12px}
.comillas{font-family:Cinzel;font-weight:900;font-size:260px;line-height:.7;color:#D4AF37;height:150px}
.fuente{font-family:Inter;font-size:28px;color:#A39E95;margin-top:40px;font-style:italic}
.lema{font-family:Cinzel;font-weight:900;font-size:44px;text-transform:uppercase;line-height:1.1}
.sab{font-family:Oswald;font-weight:600;font-size:38px;letter-spacing:3px;text-transform:uppercase;text-align:right;color:#D4AF37}
.sab span{font-weight:400;font-size:28px;color:#A39E95;letter-spacing:3px}
`;

const page = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="s">${body}<div class="grain"></div></div></body></html>`;

async function main() {
  const solo = process.argv[2];
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const tmp = path.join(SALIDA, 'src', '_tmp.html');
  const shot = async (html, out) => {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(tmp, html);
    await pg.goto(pathToFileURL(tmp).href);
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: out, type: 'jpeg', quality: 92 });
    console.log('ok', path.relative(RAIZ, out));
  };
  if (!solo || solo === 'horarios') {
    for (let i = 0; i < horarios.length; i++) await shot(page(horarios[i](LOGO)), path.join(SALIDA, 'horarios', `horarios-${i + 1}.jpg`));
  }
  if (!solo || solo === 'noche') {
    for (let i = 0; i < noche.length; i++) {
      await shot(page(noche[i](LOGO, 'mañana')), path.join(SALIDA, 'noche', `noche-${i + 1}-manana.jpg`));
      await shot(page(noche[i](LOGO, 'el lunes')), path.join(SALIDA, 'noche', `noche-${i + 1}-lunes.jpg`));
    }
  }
  if (!solo || solo === 'datos') {
    for (let i = 0; i < datos.length; i++) await shot(page(dato(LOGO, datos[i], i + 1)), path.join(SALIDA, 'datos', `dato-${String(i + 1).padStart(2, '0')}.jpg`));
  }
  fs.rmSync(tmp, { force: true });
  await browser.close();
}

main().catch((e) => { console.error(e); process.exit(1); });
