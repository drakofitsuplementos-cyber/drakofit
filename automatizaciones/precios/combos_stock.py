"""Sincroniza los sabores de los combos con el stock de los productos sueltos.

Uso:  python3 combos_stock.py <carpeta_de_trabajo> [<archivo_estado.json>]
      (las tareas programadas pasan el estado bajado de Google Drive: "Drakofit - combos estado.json")

Lee   <carpeta>/tienda/*.json   (Tiendanube list_products con ["id","name","variants","variant_stock"], todas las páginas)
y el estado guardado en automatizaciones/combos/estado.json (qué sabores apagamos nosotros y con cuánto stock estaban).

Regla:
  - Para cada sabor de cada combo se calcula cuántos combos se pueden armar con los sueltos:
    mínimo, entre sus componentes, de (stock del suelto ÷ cantidad que lleva el combo).
    Si el suelto tiene sabores y el combo también, se usa el MISMO sabor; si el combo no tiene sabor
    (o el suelto no tiene ese sabor), se suma el stock de todos los sabores del suelto.
  - Si se pueden armar 0 y el combo tiene stock > 0  -> se APAGA (stock 0) y se anota el stock que tenía.
  - Si lo apagamos nosotros y ya se pueden armar      -> se PRENDE con min(stock anotado, combos armables).
  - Los combos que el dueño puso en 0 a mano no se tocan (no están en el estado).

Antes de eso, descuenta de los sueltos lo vendido en combos (pedidos pagados nuevos, ver <carpeta>/pedidos/).

Escribe <carpeta>/combos_cambios.json con la lista de updates para update_stock_and_price
y el estado nuevo en automatizaciones/combos/estado.json (hay que commitearlo).
"""
import sys, os, re, json, glob, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from combos import COMBOS as _COMBOS

W = sys.argv[1]
EST = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'combos', 'estado.json')
INF = 10 ** 6


def N(s):
    s = unicodedata.normalize('NFD', s or '')
    return re.sub(r'\s+', ' ', ''.join(c for c in s if unicodedata.category(c) != 'Mn')).strip().lower()


SAB = {'cookies and cream': 'cookies', 'cookies & cream': 'cookies', 'cookie': 'cookies', 'vanilla': 'vainilla',
       'ddl': 'dulce de leche'}


def sab(v):
    s = N(' / '.join(v['properties'].values()))
    return SAB.get(s, s)


COMBOS = {N(k): [(N(c), q) for c, q in v if not c.startswith('@')] for k, v in _COMBOS.items()}
T = {}
for f in sorted(glob.glob(os.path.join(W, 'tienda', '*.json'))):
    for p in json.load(open(f))['products']:
        T[N(p['name'])] = p

estado = json.load(open(EST)) if os.path.exists(EST) else {}


def st(v):
    return INF if v.get('stock') is None else v['stock']


def disponibles(comp, sabor):
    vs = comp['variants']
    if len(vs) == 1 and not vs[0]['properties']:
        return st(vs[0])
    m = [v for v in vs if sabor and sab(v) == sabor]
    return st(m[0]) if m else sum(min(st(v), INF) for v in vs)


cambios, log = [], []

# ---------- 1) descontar de los sueltos lo que se vendió en combos ----------
# Pedidos: <carpeta>/pedidos/*.json = respuestas de list_orders (payment_status ["paid"], status ["open","closed"],
# completed_at_from = hace 15 días). En el estado solo se guarda una huella (hash) de cada pedido ya descontado,
# nunca datos del pedido (el repo es público).
import hashlib, datetime
ped = estado.setdefault('_pedidos', {'desde': '2026-12-13T21:00:00Z', 'hechos': {}})
hoy = datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)
ped['hechos'] = {h: f for h, f in ped['hechos'].items()
                 if (hoy - datetime.datetime.fromisoformat(f.replace('Z', ''))).days < 40}
IDX = {str(p['id']): p for p in T.values()}
CK = {str(T[k]['id']): k for k in COMBOS if k in T}
desc = {}  # variant_id suelto -> unidades a descontar
for f in sorted(glob.glob(os.path.join(W, 'pedidos', '*.json'))):
    for o in json.load(open(f)).get('orders', []):
        if o.get('payment_status') != 'paid' or o.get('status') == 'cancelled':
            continue
        fecha = o.get('completed_at') or ''
        h = hashlib.sha1(str(o['id']).encode()).hexdigest()[:12]
        if fecha < ped['desde'] or h in ped['hechos']:
            continue
        for it in o.get('items', []):
            ck = CK.get(str(it['product_id']))
            if not ck:
                continue
            s = N(' / '.join(x['value'] for x in it.get('variant_values') or [])) or None
            s = SAB.get(s, s)
            for c, q in COMBOS[ck]:
                comp = T.get(c)
                if not comp:
                    log.append(f"REVISAR A MANO: no encontré el suelto {c} del combo {it['name']}")
                    continue
                vs = comp['variants']
                if len(vs) == 1:
                    v = vs[0]
                else:
                    m = [x for x in vs if s and sab(x) == s]
                    if not m:  # el combo no elige sabor de este suelto: Neutro, o si no el que más stock tiene
                        m = [x for x in vs if sab(x) == 'neutro'] or sorted(vs, key=lambda x: -min(st(x), INF))
                        log.append(f"(el combo {it['name']} no dice sabor de {comp['name']}: descuento {sab(m[0])})")
                    v = m[0]
                if v.get('stock') is None:
                    continue
                desc[str(v['id'])] = desc.get(str(v['id']), 0) + q * it['quantity']
        ped['hechos'][h] = fecha
for p in T.values():
    for v in p['variants']:
        n = desc.get(str(v['id']))
        if n:
            nuevo = max(0, v['stock'] - n)
            log.append(f"DESCONTADO: {p['name']} · {sab(v) if v['properties'] else 'único'}: {v['stock']} → {nuevo} (vendido en combos)")
            v['stock'] = nuevo
            cambios.append({'product_id': int(p['id']), 'variant_id': int(v['id']), 'stock': nuevo})

# ---------- 2) apagar / prender sabores de combos ----------
for key, parts in COMBOS.items():
    if key not in T or not parts:
        continue
    cp = T[key]
    if any(c not in T for c, q in parts):
        log.append(f"AVISO: falta un suelto de {cp['name']}")
        continue
    for v in cp['variants']:
        s = sab(v) if v['properties'] else None
        if s and not any(sab(x) == s for c, q in parts for x in T[c]['variants'] if x['properties']):
            armables = 0  # ningún suelto tiene ese sabor
        else:
            armables = min(disponibles(T[c], s) // q for c, q in parts)
        vid = str(v['id'])
        actual = st(v)
        if armables == 0 and actual > 0:
            estado[vid] = {'combo': cp['name'], 'sabor': s, 'stock_previo': None if actual == INF else actual}
            cambios.append({'product_id': int(cp['id']), 'variant_id': int(v['id']), 'stock': 0})
            log.append(f"APAGADO: {cp['name']} · {s or 'único'} (se agotó un producto suelto)")
        elif armables > 0 and actual == 0 and vid in estado:
            prev = estado.pop(vid)['stock_previo']
            nuevo = min(prev if prev is not None else INF, armables)
            if nuevo >= INF:
                cambios.append({'product_id': int(cp['id']), 'variant_id': int(v['id']), 'infinite_stock': True})
            else:
                cambios.append({'product_id': int(cp['id']), 'variant_id': int(v['id']), 'stock': int(nuevo)})
            log.append(f"PRENDIDO: {cp['name']} · {s or 'único'} (volvió el stock, queda en {nuevo if nuevo < INF else 'sin límite'})")

json.dump(cambios, open(os.path.join(W, 'combos_cambios.json'), 'w'), indent=0)
os.makedirs(os.path.dirname(EST), exist_ok=True)
json.dump(estado, open(EST, 'w'), ensure_ascii=False, indent=1, sort_keys=True)
print('\n'.join(log) if log else 'Sin cambios en combos.')
print(f"{len(cambios)} cambios")
