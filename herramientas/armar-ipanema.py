#!/usr/bin/env python3
"""Arma ipanema/drakofit.js (script del borrador Ipanema) a partir de:
   - ipanema/bloques/*.html  -> secciones del inicio (portada, objetivos, reseñas, retiro)
   - ipanema/src/diseno.js    -> encabezado, beneficios, categorías con foto y tarjetas del diseño
   - ipanema/src/sumar.js     -> sumar un producto al carrito con un toque
   - ipanema/src/carrito.js   -> carrito lateral del diseño
   - ipanema/src/ficha.js     -> ficha de producto del diseño
   - ipanema/src/descripcion.js -> descripción del producto con tarjetas y pestañas
   - ipanema/src/listado.js   -> páginas de categoría / listado
   - ipanema/src/test.js      -> test "¿Qué suplemento me conviene?"
   - ipanema/src/paginas.js   -> Quiénes somos, Preguntas frecuentes y Solicitar stock con diseño
   - ipanema/src/promo.js     -> Promo de la semana (lee promo.json de main)
   - ipanema/src/navidad.js   -> adornos de Navidad del inicio (se sacan solos)
   - ipanema/src/vacaciones.js -> modo vacaciones (se prende y apaga solo por fecha)
   - ipanema/src/funciones.js -> carteles de combos, reloj, barra del dragón, solicitar stock
   En el tema, cada sección del inicio es un bloque de código con <div data-drk="NOMBRE"></div>,
   y el pie carga este archivo desde jsDelivr fijado a un commit."""
import json, os, re
R = os.path.join(os.path.dirname(__file__), '..', 'ipanema')
bloques = {}
for f in sorted(os.listdir(os.path.join(R, 'bloques'))):
    if f.endswith('.html'):
        h = open(os.path.join(R, 'bloques', f), encoding='utf-8').read()
        h = re.sub(r'^<!--.*?-->\s*', '', h, flags=re.S)
        bloques[f[:-5]] = h
filler = r'''
(function () {
  var B = __BLOQUES__;
  function llenar() {
    document.querySelectorAll('[data-drk]').forEach(function (slot) {
      if (slot.dataset.drkOk) return; var h = B[slot.getAttribute('data-drk')]; if (!h) return;
      slot.dataset.drkOk = 1; slot.style.minHeight = '';
      var t = document.createElement('div'); t.innerHTML = h;
      var sc = [].slice.call(t.querySelectorAll('script')); sc.forEach(function (s) { s.remove(); });
      while (t.firstChild) slot.appendChild(t.firstChild);
      sc.forEach(function (s) { var n = document.createElement('script'); n.textContent = s.textContent; slot.appendChild(n); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', llenar); else llenar();
})();
'''.replace('__BLOQUES__', json.dumps(bloques, ensure_ascii=False))
fun = open(os.path.join(R, 'src', 'funciones.js'), encoding='utf-8').read()
dis = open(os.path.join(R, 'src', 'diseno.js'), encoding='utf-8').read()
car = open(os.path.join(R, 'src', 'sumar.js'), encoding='utf-8').read() + '\n' + open(os.path.join(R, 'src', 'carrito.js'), encoding='utf-8').read()
fic = open(os.path.join(R, 'src', 'ficha.js'), encoding='utf-8').read()
fic += '\n' + open(os.path.join(R, 'src', 'descripcion.js'), encoding='utf-8').read()
lis = open(os.path.join(R, 'src', 'listado.js'), encoding='utf-8').read()
tes = open(os.path.join(R, 'src', 'test.js'), encoding='utf-8').read()
pag = open(os.path.join(R, 'src', 'paginas.js'), encoding='utf-8').read()
pro = open(os.path.join(R, 'src', 'promo.js'), encoding='utf-8').read()
vac = open(os.path.join(R, 'src', 'vacaciones.js'), encoding='utf-8').read()
nav = open(os.path.join(R, 'src', 'navidad.js'), encoding='utf-8').read()
out = '/* ARCHIVO ARMADO con herramientas/armar-ipanema.py: no editar a mano (editar ipanema/bloques y ipanema/src). */\n' + vac + '\n' + filler + '\n' + nav + '\n' + dis + '\n' + car + '\n' + fic + '\n' + lis + '\n' + tes + '\n' + pag + '\n' + pro + '\n' + fun
open(os.path.join(R, 'drakofit.js'), 'w', encoding='utf-8').write(out)
print('ok', len(out), 'bytes,', ', '.join(bloques))
