#!/usr/bin/env python3
"""Actualiza resenas-google.json con los datos REALES del perfil de Google de Drakofit.

- Lee promedio, cantidad total de reseñas y las reseñas que devuelve Google (hasta 5 por consulta).
- Las reseñas nuevas se agregan ARRIBA, textuales (sin editar). Nunca borra las que ya están.
- La llave va en la variable GOOGLE_PLACES_KEY (secreto de GitHub). Nunca en el repo.

Uso:  GOOGLE_PLACES_KEY=... python3 herramientas/resenas-google.py [--probar]
"""
import json, os, sys, urllib.request, urllib.parse, datetime, pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ARCHIVO = RAIZ / 'resenas-google.json'
BUSQUEDA = 'Drakofit Suplementos, José Bonifacio 256, Caballito, Buenos Aires'
API = 'https://places.googleapis.com/v1/'


def pedir(url, campos, cuerpo=None):
    h = {'X-Goog-FieldMask': campos, 'Content-Type': 'application/json'}
    k = os.environ.get('GOOGLE_PLACES_KEY')
    if k:
        h['X-Goog-Api-Key'] = k
    data = json.dumps(cuerpo).encode() if cuerpo is not None else None
    req = urllib.request.Request(url, data=data, headers=h, method='POST' if data else 'GET')
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def clave(n, t):
    return (n or '').strip().lower() + '|' + ' '.join((t or '').split()).lower()[:60]


def main():
    probar = '--probar' in sys.argv
    actual = json.loads(ARCHIVO.read_text(encoding='utf-8'))
    pid = os.environ.get('GOOGLE_PLACE_ID') or actual.get('place_id')
    if not pid:
        r = pedir(API + 'places:searchText', 'places.id,places.displayName,places.formattedAddress',
                  {'textQuery': BUSQUEDA, 'languageCode': 'es'})
        lugares = r.get('places') or []
        if not lugares:
            sys.exit('No encontré el negocio en Google.')
        p = lugares[0]
        print('Encontrado:', p.get('displayName', {}).get('text'), '·', p.get('formattedAddress'))
        if 'drakofit' not in (p.get('displayName', {}).get('text') or '').lower():
            sys.exit('El primer resultado no es Drakofit: revisar a mano y poner GOOGLE_PLACE_ID.')
        pid = p['id']

    d = pedir(API + 'places/' + urllib.parse.quote(pid) + '?languageCode=es',
              'id,displayName,rating,userRatingCount,reviews')

    vistas = {clave(r.get('n'), r.get('t')) for r in actual.get('reviews', [])}
    nuevas = []
    for rv in d.get('reviews') or []:
        n = (rv.get('authorAttribution') or {}).get('displayName', '').strip()
        t = ((rv.get('originalText') or {}).get('text') or (rv.get('text') or {}).get('text') or '').strip()
        s = int(rv.get('rating') or 0)
        f = (rv.get('publishTime') or '')[:10]
        if not n or not t or not s or clave(n, t) in vistas:
            continue
        nuevas.append({'n': n, 's': s, 'f': f or datetime.date.today().isoformat(), 't': t})
        vistas.add(clave(n, t))
    nuevas.sort(key=lambda r: r['f'], reverse=True)

    nuevo = dict(actual)
    nuevo['place_id'] = pid
    if d.get('rating'):
        nuevo['promedio_real'] = round(float(d['rating']), 2)
        nuevo['promedio'] = round(float(d['rating']), 1)
    if d.get('userRatingCount'):
        nuevo['total'] = int(d['userRatingCount'])
    nuevo['reviews'] = nuevas + actual.get('reviews', [])
    cambio = {k: v for k, v in nuevo.items() if k != 'actualizado'} != {k: v for k, v in actual.items() if k != 'actualizado'}
    if cambio:
        nuevo['actualizado'] = datetime.date.today().isoformat()

    print('Promedio:', nuevo.get('promedio_real'), '· Total:', nuevo.get('total'), '· Nuevas:', len(nuevas))
    for r in nuevas:
        print('  +', r['f'], r['n'], '★' * r['s'], '-', r['t'][:70])
    if probar:
        print('(solo prueba: no se guardó nada)')
        return
    if cambio:
        ARCHIVO.write_text(json.dumps(nuevo, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print('Guardado.')
    else:
        print('Sin cambios.')


if __name__ == '__main__':
    main()
