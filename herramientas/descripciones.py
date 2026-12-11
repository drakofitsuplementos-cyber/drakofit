#!/usr/bin/env python3
"""Arma descripciones de producto con el mismo formato que ya usan 131 productos de la tienda
(marca, título, datos, "Lo que vas a notar", "Cómo tomarlo", "Lo que aporta", sellos, aviso legal).
La tienda publicada (Toluca) las muestra en negro tal cual; la web nueva (Ipanema) las pasa a claro
y las rearma con tarjetas y pestañas (ipanema/src/descripcion.js).

Uso:  python3 herramientas/descripciones.py <archivo.json>   -> imprime {product_id: html}
Cada producto del JSON: marca, titulo, titulo_dorado, intro (puede tener <b>), datos [[valor, etiqueta]],
beneficios [[titulo, texto]], pasos [texto], aporta [texto], aviso_extra (opcional).
Reglas: no inventar propiedades ni prometer resultados de salud; usar solo lo que dice el envase,
la foto o la ficha de cada producto. No nombrar proveedores de pago o envío."""
import html, json, sys

H3 = ("font-family:'Oswald','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.06em;"
      "font-size:16px;color:#fff;margin:0 0 {mb}px;")
RAYA = ('<span style="display:inline-block;height:2px;width:38px;background:linear-gradient(90deg,#d4af37,#800020);'
        'vertical-align:middle;margin-left:8px;"></span>')
LEGAL = ("Suplemento dietario: complementa una alimentación variada, no la reemplaza. Consultá a tu médico y/o "
         "farmacéutico. No consumir durante embarazo o lactancia. Menores de 18, bajo supervisión. Conservar en "
         "lugar fresco y seco, fuera del alcance de los niños.")
SELLOS = ['100% original', 'Sellado de fábrica', 'Vencimiento vigente', 'Sale hoy pidiendo antes de las 11']


def e(s):
    return html.escape(s, quote=False)


def rico(s):
    """texto con <b> permitido: escapa todo y vuelve a habilitar <b>...</b> en blanco"""
    s = e(s).replace('&lt;b&gt;', '<b style="color:#fff;">').replace('&lt;/b&gt;', '</b>')
    return s


def armar(p):
    o = []
    o.append('<div style="max-width:1040px;margin:0 auto;background:#0f0f0f;border:1px solid #2a2a2a;border-radius:16px;'
             'overflow:hidden;font-family:\'Inter\',system-ui,Arial,sans-serif;color:#e8e8e8;line-height:1.6;">')
    o.append('<div style="padding:30px 34px 26px;background:radial-gradient(120% 140% at 0% 0%,rgba(128,0,32,.35) 0%,'
             'rgba(15,15,15,0) 55%),#0f0f0f;border-bottom:1px solid #222;">')
    o.append('<div style="display:inline-block;background:#800020;color:#fff;border-radius:999px;padding:5px 13px;'
             'font-family:\'Oswald\',\'Arial Narrow\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.16em;'
             'text-transform:uppercase;">' + e(p['marca']) + '</div>')
    o.append('<h2 style="font-family:\'Bebas Neue\',\'Oswald\',\'Arial Narrow\',sans-serif;text-transform:uppercase;'
             'letter-spacing:.01em;line-height:1;font-size:38px;font-weight:800;margin:14px 0 6px;color:#fff;">' +
             e(p['titulo']) + (' <span style="color:#d4af37;">' + e(p['titulo_dorado']) + '</span>' if p.get('titulo_dorado') else '') + '</h2>')
    o.append('<p style="margin:10px 0 0;max-width:640px;color:#c7c7c7;font-size:15px;">' +
             rico(p['intro']).replace('<b style="color:#fff;">', '<b style="color:#d4af37;">') + '</p></div>')
    if p.get('datos'):
        o.append('<div style="display:flex;flex-wrap:wrap;gap:12px;padding:22px 34px;background:#0c0c0c;border-bottom:1px solid #222;">')
        for v, l in p['datos']:
            o.append('<div style="flex:1 1 120px;min-width:120px;background:#151515;border:1px solid #2a2a2a;border-radius:12px;'
                     'padding:14px 16px;text-align:center;"><div style="font-family:\'Bebas Neue\',\'Oswald\',sans-serif;'
                     'font-size:26px;color:#d4af37;line-height:1.05;">' + e(v) + '</div><div style="font-size:11px;'
                     'letter-spacing:.08em;text-transform:uppercase;color:#9a9a9a;margin-top:4px;">' + e(l) + '</div></div>')
        o.append('</div>')
    if p.get('beneficios'):
        o.append('<div style="padding:26px 34px 6px;"><h3 style="' + H3.format(mb=16) + '">' + e(p.get('t_beneficios', 'Lo que vas a notar')) + ' ' + RAYA + '</h3>'
                 '<div style="display:flex;flex-wrap:wrap;gap:12px;">')
        for t, d in p['beneficios']:
            o.append('<div style="flex:1 1 46%;min-width:230px;background:#141414;border:1px solid #262626;border-left:3px solid #d4af37;'
                     'border-radius:10px;padding:14px 16px;"><b style="color:#fff;">' + e(t) + '</b><br>'
                     '<span style="color:#b5b5b5;font-size:14px;">' + e(d) + '</span></div>')
        o.append('</div></div>')
    if p.get('pasos'):
        o.append('<div style="padding:24px 34px 6px;"><h3 style="' + H3.format(mb=14) + '">' + e(p.get('t_pasos', 'Cómo tomarlo')) + ' ' + RAYA + '</h3>'
                 '<div style="background:#141414;border:1px solid #262626;border-radius:12px;padding:18px 20px;">')
        n = len(p['pasos'])
        for i, s in enumerate(p['pasos']):
            o.append('<div style="display:flex;gap:14px;align-items:flex-start;' + ('margin-bottom:12px;' if i < n - 1 else '') + '">'
                     '<span style="flex:none;width:26px;height:26px;border-radius:50%;background:#800020;color:#d4af37;font-weight:800;'
                     'font-size:14px;display:flex;align-items:center;justify-content:center;">' + str(i + 1) + '</span>'
                     '<span style="color:#cfcfcf;">' + rico(s) + '</span></div>')
        o.append('</div></div>')
    if p.get('aporta'):
        o.append('<div style="padding:24px 34px 6px;"><h3 style="' + H3.format(mb=14) + '">' + e(p.get('t_aporta', 'Lo que aporta')) + ' ' + RAYA + '</h3>'
                 '<div style="color:#c2c2c2;font-size:14px;">')
        n = len(p['aporta'])
        for i, s in enumerate(p['aporta']):
            o.append('<div style="padding:9px 0;' + ('border-bottom:1px solid #222;' if i < n - 1 else '') + '">'
                     '<span style="color:#d4af37;">&#9670;</span>&nbsp; ' + rico(s) + '</div>')
        o.append('</div></div>')
    o.append('<div style="display:flex;flex-wrap:wrap;gap:10px;padding:22px 34px;margin-top:16px;background:#0c0c0c;border-top:1px solid #222;">')
    for s in SELLOS:
        o.append('<span style="flex:1 1 auto;text-align:center;background:#141414;border:1px solid #262626;border-radius:8px;'
                 'padding:10px;font-size:12px;color:#d0d0d0;"><b style="color:#d4af37;">&#10003;</b> ' + e(s) + '</span>')
    o.append('</div>')
    o.append('<div style="padding:16px 34px 26px;background:#0c0c0c;"><p style="font-size:11px;color:#6f6f6f;margin:0;line-height:1.6;">' +
             e(LEGAL + ((' ' + p['aviso_extra']) if p.get('aviso_extra') else '')) + '</p></div>')
    o.append('</div>')
    return '\n'.join(o)


if __name__ == '__main__':
    datos = json.load(open(sys.argv[1], encoding='utf-8'))
    print(json.dumps({k: armar(v) for k, v in datos.items()}, ensure_ascii=False, indent=1))
