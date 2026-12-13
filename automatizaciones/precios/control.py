"""Control de precios de Drakofit (se corre cada lunes, o cuando el dueño lo pida).

Uso:  python3 control.py <carpeta_de_trabajo>

La carpeta de trabajo (FUERA del repo, nunca se commitea) tiene que tener:
  tienda/*.json        respuestas crudas de Tiendanube list_products con
                       fields_needed ["id","name","variants","variant_stock"] (todas las páginas)
  pitbull.xlsx         lista Pitbull (hoja "V2 · DATOS")
  mix_base.xlsx        lista BASE de Mixitup más nueva (filas ocultas = precios viejos; rojo = falta)
  viking.xlsx          lista mayorista Proteviking (columna "Minimo $400.000")
  shop/proteviking.com.ar.N.json, shop/platensefit.com.N.json   (/products.json?limit=250&page=N)
  recoleta.tsv         opcional: "recoleta<TAB>nombre<TAB>precio tarjeta<TAB>precio efectivo"

Escribe en la carpeta de trabajo: propuesta.json (todo) y resumen.txt (para el mail).
Las reglas están explicadas en README.md.
"""
import sys, os, re, json, glob, math, csv
import openpyxl
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unicodedata
from mapa import MAP as _MAP
from combos import COMBOS as _COMBOS
from viking import viking as _viking


def N(s):
    """Nombre normalizado: sin tildes, minúsculas, espacios simples (la tienda usa tildes y los mapas no)."""
    s = unicodedata.normalize('NFD', s)
    return re.sub(r'\s+', ' ', ''.join(c for c in s if unicodedata.category(c) != 'Mn')).strip().lower()


MAP = {N(k): v for k, v in _MAP.items()}
COMBOS = {N(k): [(c if c.startswith('@') else N(c), q) for c, q in v] for k, v in _COMBOS.items()}

W = sys.argv[1]
AQUI = os.path.dirname(os.path.abspath(__file__))
COMP = json.load(open(os.path.join(AQUI, 'competencia.json')))

IVA = 1.21
F_TRF = 0.015 * IVA            # transferencia
F_1P = 0.0609 * IVA            # tarjeta / débito / billetera 1 pago
F_2C = (0.0609 + 0.077) * IVA  # 2 cuotas sin interés
MARGEN_MIN = 0.20
TOPE = 0.12


def r900(x):
    if x < 20000:
        return int(round(x / 500.0)) * 500 - 100 if x > 1000 else x
    return int(math.floor(x / 1000.0)) * 1000 + 900 if (x % 1000) >= 400 else int(math.floor(x / 1000.0)) * 1000 - 100


# ---------- tienda ----------
T = {}
for f in sorted(glob.glob(os.path.join(W, 'tienda', '*.json'))):
    for p in json.load(open(f))['products']:
        T[N(p['name'])] = p


def precio_trf(p):
    pr = [float((v.get('promotional_price') or v['price'])['amount']) for v in p['variants']]
    return round(max(pr) * 0.85)


def stock_txt(p):
    return ','.join(f"{'/'.join(v['properties'].values()) or 'u'}:{'∞' if v.get('stock') is None else v['stock']}" for v in p['variants'])


def con_stock(p):
    return any(v.get('stock') is None or v['stock'] > 0 for v in p['variants'])


# ---------- proveedores ----------
pit = {}
wb = openpyxl.load_workbook(os.path.join(W, 'pitbull.xlsx'), data_only=True)
ws = [s for s in wb.worksheets if 'DATOS' in s.title.upper()][0]
for row in ws.iter_rows(values_only=True):
    v = [str(x).strip() if x is not None else '' for x in row]
    v = [x for x in v if x != '']
    if len(v) >= 5:
        try:
            pit[(v[1], v[0])] = float(v[4])
        except ValueError:
            pass

mix = []
ws = openpyxl.load_workbook(os.path.join(W, 'mix_base.xlsx')).worksheets[0]
hdr = None
for row in ws.iter_rows():
    if ws.row_dimensions[row[0].row].hidden:
        continue
    vals = [str(c.value).strip() if c.value else '' for c in row]
    if 'DESCRIPCION' in vals:
        hdr = vals
        continue
    if not hdr:
        continue
    d = dict(zip(hdr, row))
    desc, pr = d.get('DESCRIPCION'), d.get('PRECIO')
    if not desc or not desc.value or not pr or not isinstance(pr.value, (int, float)):
        continue
    col = desc.font.color.rgb if desc.font and desc.font.color and desc.font.color.type == 'rgb' else ''
    fill = desc.fill.fgColor.rgb if desc.fill and desc.fill.fgColor and desc.fill.fgColor.type == 'rgb' else ''
    red = (isinstance(col, str) and col[-6:].upper() in ('FF0000', 'C00000', 'E06666', 'CC0000')) or \
          (isinstance(fill, str) and fill[-6:].upper() in ('FF0000', 'C00000', 'E06666', 'EA9999', 'F4CCCC'))
    if red:
        continue
    mix.append((str(row[1].value or '').strip(), str(desc.value).strip(), float(pr.value)))

VK = {N(k): v for k, v in _viking(os.path.join(W, 'viking.xlsx')).items()}
COMP = {N(k): v for k, v in COMP.items()}


def costo_suelto(n):
    if n.startswith('@'):
        b, nm = n[1:].split('|')
        return pit.get((b, nm)), None, None
    pk, mk = MAP.get(n, (None, None))
    pv = pit.get(pk) if pk else None
    mv = None
    if mk:
        c = [x[2] for x in mix if x[0] == mk[0] and re.search(mk[1], x[1])]
        mv = min(c) if c else None
    return pv, mv, VK.get(n)


def costo(n):
    pv, mv, vv = costo_suelto(n)
    for c, f in ((pv, 'Pitbull'), (vv, 'Proteviking'), (mv, 'Mixitup')):
        if c:
            return c, f
    return None, 'sin lista'


def mejor_compra(pv, mv, vv):
    alt = [(x, k) for x, k in ((mv, 'Mixitup (mín. $300.000)'), (vv, 'Proteviking (mín. $400.000)')) if x]
    if pv:
        alt = [a for a in alt if a[0] <= pv * 0.95]
        return min(alt)[1] if alt else 'Pitbull'
    return min(alt)[1] if alt else 'sin lista'


# ---------- competencia ----------
comp_px = {'viking': {}, 'platense': {}, 'recoleta': {}}
for site, k in (('proteviking.com.ar', 'viking'), ('platensefit.com', 'platense')):
    for f in sorted(glob.glob(os.path.join(W, 'shop', f'{site}.*.json'))):
        for p in json.load(open(f)).get('products', []):
            pr = [float(v['price']) for v in p['variants'] if v.get('available', True)]
            if pr:
                px = round(min(pr) * 0.84)  # transferencia = -16%
                comp_px[k][p['title'].strip()] = px
                comp_px[k][f"{p.get('vendor', '')} {p['title']}".strip()] = px
rf = os.path.join(W, 'recoleta.tsv')
if os.path.exists(rf):
    for r in csv.reader(open(rf), delimiter='\t'):
        comp_px['recoleta'][r[1].strip()] = float(r[3])  # precio efectivo (solo retiro)

faltan_comp = []
rows = []
for n, p in T.items():
    trf = precio_trf(p)
    if n in COMBOS:
        partes = [(costo(c)[0], q) for c, q in COMBOS[n]]
        if any(c is None for c, q in partes):
            continue
        crep = sum(c * q for c, q in partes)
        tipo, fuente, riv, comp, pv = 'Combo', 'suma de componentes', None, {}, (None, None, None)
    elif n in MAP:
        tipo = 'Individual'
        crep, fuente = costo(n)
        if crep is None:
            continue
        pv = costo_suelto(n)
        comp = {}
        for k, title in COMP.get(n, {}).items():
            if k == 'facilitar':
                continue
            if title in comp_px[k]:
                comp[k] = comp_px[k][title]
            else:
                faltan_comp.append((n, k, title))
        riv = min(comp.values()) if comp else None
    else:
        continue
    m = (trf * (1 - F_TRF) - crep) / trf
    piso = crep / ((1 - MARGEN_MIN) - F_TRF)
    T2, acc = trf, 'OK'
    if tipo == 'Individual' and riv:
        if trf < riv * 0.95:
            T2, acc = max(r900(riv * 0.98), trf), 'SUBIR'
        elif trf > riv * 1.03:
            T2, acc = max(r900(riv * 0.99), r900(piso)), 'BAJAR'
        if T2 < piso:
            T2 = r900(piso)
            acc = 'SUBIR' if T2 > trf else acc
        if acc == 'BAJAR' and T2 >= trf:
            T2, acc = trf, 'MANTENER'
        if piso > riv * 1.03 and m < MARGEN_MIN:
            acc = 'REVISAR'  # no da el margen sin quedar caro: se acerca al más barato sin pasarlo
            T2 = max(trf, r900(riv))
        if T2 > trf and T2 > riv:  # al subir, nunca quedar más caro que el más barato
            T2 = max(trf, r900(riv))
    elif tipo == 'Individual':
        acc = 'sin competencia'
        if m < MARGEN_MIN:
            T2, acc = r900(piso), 'SUBIR'
    if T2 > trf * (1 + TOPE):
        T2 = r900(trf * (1 + TOPE))
    if T2 < trf * (1 - TOPE):
        T2 = max(r900(trf * (1 - TOPE)), r900(piso))
    rows.append(dict(producto=p['name'], clave=n, id=int(p['id']), tipo=tipo, con_stock=con_stock(p), stock=stock_txt(p),
                     costo=round(crep), fuente_costo=fuente, pitbull=pv[0], mixitup=pv[1], proteviking_may=pv[2],
                     mejor_compra=mejor_compra(*pv) if tipo == 'Individual' else None,
                     transferencia=trf, margen=round(m * 100, 1),
                     margen_2cuotas=round(((trf / 0.85) * (1 - F_2C) - crep) / (trf / 0.85) * 100, 1),
                     competencia=comp, rival_mas_barato=riv, accion=acc, propuesta=T2))

# combos: suma de sueltos propuestos −3%, sin bajar de 20% de margen
B = {r['clave']: r for r in rows}
for r in rows:
    if r['tipo'] != 'Combo':
        continue
    parts = COMBOS[r['clave']]
    if any(c.startswith('@') or c not in B for c, q in parts):
        continue
    trf = r['transferencia']
    T2 = r900(sum(B[c]['propuesta'] * q for c, q in parts) * 0.97)
    T2 = min(max(T2, r900(trf * (1 - TOPE))), r900(trf * (1 + TOPE)))
    if T2 < trf and (T2 * (1 - F_TRF) - r['costo']) / T2 < MARGEN_MIN:
        T2 = trf
    r['propuesta'] = T2
    r['accion'] = 'SUBIR' if T2 > trf else ('BAJAR' if T2 < trf else 'OK')

for r in rows:
    T2 = r['propuesta']
    r['cambio'] = T2 - r['transferencia']
    r['margen_propuesto'] = round((T2 * (1 - F_TRF) - r['costo']) / T2 * 100, 1)
    r['promo_nuevo'] = round(T2 / 0.85, 2)
    r['precio_nuevo'] = round(T2 / 0.85 / 0.85, 2)

json.dump(dict(rows=rows, faltan_comp=faltan_comp), open(os.path.join(W, 'propuesta.json'), 'w'), ensure_ascii=False, indent=0)


def f(x):
    return f"{x:,.0f}".replace(',', '.')


out = []
ch = [r for r in rows if r['cambio']]
out.append(f"Productos analizados: {len(rows)} · con cambio propuesto: {len(ch)} ({sum(r['con_stock'] for r in ch)} con stock)")
for tit, cond in (('SUBEN', lambda r: r['cambio'] > 0), ('BAJAN', lambda r: r['cambio'] < 0)):
    out.append(f"\n== {tit} (transferencia actual → nueva, margen) ==")
    for r in sorted([r for r in ch if cond(r)], key=lambda r: (not r['con_stock'], -abs(r['cambio']))):
        out.append(f"{'' if r['con_stock'] else '[sin stock] '}{r['producto']}: {f(r['transferencia'])} → {f(r['propuesta'])} ({r['margen']}% → {r['margen_propuesto']}%)"
                   + (f" · más barato: {f(r['rival_mas_barato'])}" if r['rival_mas_barato'] else ''))
out.append("\n== MARGEN FLACO: quedan justo debajo del más barato (ver si conviene seguir trayéndolos) ==")
for r in rows:
    if r['accion'] == 'REVISAR' and r['con_stock']:
        out.append(f"{r['producto']}: costo {f(r['costo'])}, queda en {f(r['propuesta'])} ({r['margen_propuesto']}%), más barato {f(r['rival_mas_barato'])}")
out.append("\n== MARGEN BAJO (<15%) CON STOCK ==")
for r in rows:
    if r['con_stock'] and r['margen_propuesto'] < 15:
        out.append(f"{r['producto']}: {r['margen_propuesto']}%")
if faltan_comp:
    out.append(f"\n(Aviso técnico: {len(faltan_comp)} productos de la competencia no se encontraron por nombre; puede que hayan cambiado el título.)")
open(os.path.join(W, 'resumen.txt'), 'w').write('\n'.join(out))
print('\n'.join(out))
