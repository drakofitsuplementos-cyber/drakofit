"""Sincroniza los sabores de los combos con el stock de los productos sueltos.

Uso:  python3 combos_stock.py <carpeta_de_trabajo>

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

Escribe <carpeta>/combos_cambios.json con la lista de updates para update_stock_and_price
y el estado nuevo en automatizaciones/combos/estado.json (hay que commitearlo).
"""
import sys, os, re, json, glob, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from combos import COMBOS as _COMBOS

W = sys.argv[1]
EST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'combos', 'estado.json')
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
for key, parts in COMBOS.items():
    if key not in T or not parts:
        continue
    cp = T[key]
    if any(c not in T for c, q in parts):
        log.append(f"AVISO: falta un suelto de {cp['name']}")
        continue
    for v in cp['variants']:
        s = sab(v) if v['properties'] else None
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
