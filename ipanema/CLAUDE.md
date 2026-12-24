# Subproyecto IPANEMA (web publicada desde el 14/12/2026)

> **Desde el 14/12/2026 está publicado 15113569: el pie carga `ipanema/drakofit.js` de `main` (GitHub Pages, caché 10 min). Todo push a `main` sale en vivo: probar local + capturas y OK del dueño antes de pushear a `main`.**

> **14/12/2026: el dueño PUBLICÓ Ipanema (`theme_id` 15094961).** Es la web que ven los clientes. Revisado en vivo ese día: inicio, listados, fichas, páginas, blog y búsqueda cargan el script, sin errores; promo de la semana visible. El tema publicado no se edita con las herramientas: para cambiar algo del tema (incluido el commit fijado en el pie) hay que clonarlo como borrador, cambiarlo ahí y que el dueño lo publique. La promo semanal NO necesita eso (solo se actualiza `promo.json` en `main`).

Todo lo de esta carpeta es **borrador**: nada de acá lo ven los clientes hasta que el dueño publique
el tema desde el admin de Tienda Nube. Las reglas generales están en `../CLAUDE.md` (identidad, SEO,
respaldos, datos a confirmar) y valen también acá.

## El tema borrador

- Borrador actual (versión 2, creado 11/12/2026): nombre "Ipanema" — `theme_id` **15094961**. Tiene todo el diseño pasado.
- Borrador viejo (versión 1, ya no se usa): "Drakofit — web nueva (Ipanema)" — `theme_id` 14894938. Se puede borrar desde el admin.
- En v2 cambiaron nombres de ajustes (botones `primary_button_*`, etiquetas `primary_label_*`, fuentes `headings_font`/`body_font`) y la ficha se arma con bloques (`product-header`, `product-prices`, `product-form`). Copia de fábrica en `tema-v2-fabrica/`.
- Tema publicado hoy: Toluca (`theme_id` 13965883, clásico, no editable por herramientas). **No tocarlo.**
- Vista previa: pedir la URL con la herramienta de preview del tema y pasársela al dueño después de cada cambio.
- No está "forkeado": solo se pueden editar `templates/**` y `config/settings_data.json`.
  Para elementos nuevos (barras, carteles, widgets) usar la sección `custom` con un bloque `code`.
- Actualización v1 → v2: hecha el 11/12/2026 (borrador nuevo 15094961). `tema/` ahora refleja el v2.
- **Nunca publicar el tema**: lo publica el dueño desde el admin cuando lo apruebe.

## Carpeta `tema/`

Copia de los archivos editables del borrador, tal como están en Tienda Nube.
Flujo para cada cambio:
1. Leer el archivo actual del tema y guardarlo en `tema/<misma ruta>` → commit ("respaldo antes de ...").
2. Aplicar el cambio en Tienda Nube.
3. Volver a leer el archivo y guardarlo en `tema/` → commit ("ipanema: ...").
4. Pasar link de vista previa.

## Script propio de Ipanema

El `drakofit.js` de la raíz está hecho para el HTML de Toluca y **no** se carga en este borrador.
Lo de Ipanema vive en:
- `ipanema/bloques/*.html`: secciones nuevas del inicio (portada rotativa, objetivos, reseñas de Google, retiro).
- `ipanema/src/paginas.js`: Quiénes somos, Preguntas frecuentes (FAQPage para Google), Política de devolución (con plazos de entrega del 11/12/2026) y Solicitar stock (`/solicitar-stock1/`) con diseño. "Preguntas frecuentes" hay que crearla en el admin (Páginas) para que exista `/preguntas-frecuentes/`.
- `ipanema/bloques/marcas.html`: carrusel de logos clickeable (logos en `prediseno/assets/marcas/`).
- `ipanema/src/descripcion.js`: descripción del producto con tarjetas de beneficios deslizables, pestañas (Cómo tomarlo / Lo que aporta / Importante) y sellos. Lee la descripción cargada en Tienda Nube (no la cambia). 131 productos tienen el formato armado; Faltan reescribir 52: 42 con texto simple + 10 combos que decían "Nova Fortis" y textos genéricos. Se arman con `herramientas/descripciones.py` (datos en `herramientas/descripciones/*.json`, revisando la foto de cada combo). Muestra 1 aplicada 11/12/2026 (D3+K2 ENA, combo Truemade, combo 2 One Fit + Omega 3 + Creatina Star, que antes no nombraba el Omega).
- `ipanema/src/funciones.js`: carteles de combos, reloj de despacho en la franja, barra del dragón en el carrito, Solicitar stock.
- `ipanema/src/sumar.js`: sumar al carrito con un toque (usa `LS.addToCartEnhanced` del tema). Llevá también: proteína → Creatina Star 300 g; creatina → Platinum Whey Star 1 kg (mejor ganancia, 12/12/2026). Sumale del carrito: Creatina One Fit / Platinum Whey. Ojo: agregar al carrito no se puede probar con navegador automático (la tienda responde 403); lo prueba el dueño.
- Carrito (16/12/2026, OK del dueño): arriba una sola tarjeta con envío gratis (barra del dragón + CABA/Resto del país) y "Sale hoy si comprás en hh:mm:ss · en CABA te llega hoy" (el dueño pidió "llega hoy", no "hoy/mañana"); resto del país: "3 a 6 días hábiles". Cada producto: transferencia grande verde + "Tarjeta $X" sin centavos. Pie: total con transferencia (grande) + con tarjeta (chico, 3 cuotas) y UN solo botón bordó "Finalizar compra →" + "Compra segura · elegís cómo pagar en el próximo paso". El aviso "Despachamos hoy…" solo sale con el carrito vacío. Con el carrito o la ventanita de agregar abiertos se traba la página de atrás (el tema no lo hacía y en iPhone se movía la home).
- Listados (16/12/2026): tarjetas sin ningún sabor con stock muestran selector de sabor + botón verde "Solicitar stock" (WhatsApp con nombre, sabor y link) donde iría "Agregar al carrito". Ficha sin ningún sabor con stock: el botón va a lo ancho (`dks-solo`).
- Sin stock: el botón gris se reemplaza por "Solicitar stock" (WhatsApp) + aviso bordó "Este sabor está agotado…". Concepto: lo conseguimos del distribuidor, no "te avisamos".
- `ipanema/src/promo.js` (14/12/2026): **Promo de la semana**. Lee `promo.json` de la raíz de `main` (raw.githubusercontent, caché ~5 min). Si `activa` no es true, no empezó `inicio`, ya pasó `fin` o falta el archivo: no muestra nada. Muestra cartel debajo de la portada (tarjetas, cuenta regresiva real hasta `fin`, "Quedan X" = menor entre `cupo` y el stock real de la ficha; 0 = Agotado), sello PROMO abajo a la izquierda de la foto en listados y aviso con reloj debajo del precio en la ficha. Vista de ejemplo: `?drk=promo` usa `promo-ejemplo.json` (sale cartel verde EJEMPLO; `?drk=normal` lo saca). Cada semana el chat "Precio/Stock" manda los datos y solo se actualiza `promo.json` en `main` (no hace falta armar ni tocar el pie). Campo opcional `imagen` por producto (si no, usa la foto de la ficha) y `ahorro_texto` (ej. "$11.000 menos", reemplaza al % OFF). Versión 2 (pedido del dueño 14/12): franja clara y compacta (fondo crema, borde dorado fino), precio grande = transferencia, tachado = precio_antes × 0,85, "Tarjeta $X" chico, % sobre transferencia. "Quedan X" = suma de todos los sabores (tope cupo); Agotado solo si la suma es 0. Si ningún sabor tiene ya el precio por transferencia de la promo (volvió al normal), se oculta la tarjeta, el sello y la línea de la ficha, sin aviso. En la ficha: recuadro claro con cuenta regresiva en cajitas bordó y "Quedan X" en pastilla. Cada tarjeta del inicio tiene "Agregar al carrito" (con selector de sabor si hay más de uno; usa drkSumar) — pedido del dueño 14/12. `promo-ejemplo.json` = copia de la promo real. Primera promo activa: 14/12 08:35 → 20/12 20:00 (One Fit 200 g, Optimum 300 g, Gold Whey 5 lb).
- `ipanema/src/navidad.js` (22/12/2026): adornos de Navidad SOLO del inicio (guirnalda, gorrito en el logo, nieve continua en toda la pantalla, medias navideñas a los dos lados de los títulos; el dueño NO quiere nieve sobre los productos) + mensaje "¡felices fiestas!" en la franja. Se sacan solos el 7/1/2027 (`HASTA`). No modifican el diseño.
- `ipanema/src/vacaciones.js` (24/12/2026): **modo vacaciones**, se prende y apaga solo por fecha (del 24/12/2026 al 7/1/2027; el 8/1 vuelve todo a lo normal). Cambia portada, franja, fichas, botones ("Reservar"), carrito, envíos y preguntas frecuentes con `drkVac()`. Si cambia la vuelta: `VUELVE`, `DIA` y `CORTO` ahí + `data-hasta` y textos de la placa en `bloques/portada.html`. No llega al checkout: esos plazos se cambian en Tienda Nube > Medios de envío.
- `herramientas/armar-ipanema.py` junta todo en `ipanema/drakofit.js` (no editarlo a mano).

En el tema: cada sección nueva del inicio es un bloque `code` con `<div data-drk="portada"></div>` (etc.) y el pie
(`templates/layout/footer.json`, sección `drk_script`) carga
`https://cdn.jsdelivr.net/gh/drakofitsuplementos-cyber/drakofit@<commit>/ipanema/drakofit.js`.
Después de cambiar algo: armar, commit, push, y actualizar `<commit>` en el pie del borrador.
(GitHub Pages solo publica `main`, por eso se usa jsDelivr fijado a un commit de esta rama.)
Las fotos recortadas se sirven igual, desde `ipanema/prediseno/recortes/` y `ipanema/prediseno/assets/`.
Antes de publicar el tema conviene llevar esta rama a `main` para que los commits no se pierdan.

## Prediseño (fondo blanco, opción B elegida por el dueño el 04/12/2026)

- Tablero visual: https://claude.ai/artifact/1F5goPPNAAsn5XxHzsmbrq — copia de las pantallas en `prediseno/`.
- Pantallas: Inicio compu, Inicio celular, Ficha de producto compu, Listado celular.
- Estilo: fondo blanco `#FFFFFF`, gris cálido `#F6F4F1` para fondos de foto y secciones, negro `#141414`
  en la franja de arriba y el pie, bordó `#800020` en botones y precio con transferencia, dorado solo en
  detalles finos (líneas, círculo, estrellas; sobre negro `#E3C562`). Logo oscuro (dragón bordó + letras negras):
  `prediseno/logo-oscuro.png`.
- Flujo: el dueño aprueba en el tablero → recién ahí se arma en el borrador Ipanema (ver arriba).

## Pendientes conocidos

- **14/12/2026: borrador "Ipanema - arreglos directo de GitHub" (`theme_id` 15113569)**: copia del publicado con el pie cargando `https://drakofitsuplementos-cyber.github.io/drakofit/ipanema/drakofit.js` (sin commit fijo). Trae el arreglo de "Solicitar stock" en la ventanita de los listados. Vista previa revisada OK. Falta que el dueño lo publique. Una vez publicado: cada push a `main` sale en la web en 1–10 min, sin publicar tema (probar siempre local en celular y compu y pasar capturas al dueño antes de subir).

Orden acordado con el dueño (08/12/2026): **1) diseño → 2) funciones → 3) detalles legales.**

### Diseño (ahora)
- Cuenta regresiva: elegida la tarjeta de pasos (voucher, dorados y negro), ya va dentro del carrito (`C-Despacho`).
- Plan completo por etapas: `PLAN.md` y pestaña "Plan de acción" del tablero. Incluye los 2 pedidos del dueño: Solicitar stock por WhatsApp mejorado y combos con sabor de cada producto.
- Más adelante (el dueño avisa): ficha de producto, versión celular, checkout.
- Etapa 1 hecha (09/12/2026): franja de anuncios rotativa, "Calculá tu envío" en el encabezado con vouchers por zona, sellos discretos en el carrito, Comprá por objetivo, franja 5 estrellas. Carteles en combos: hechos (10/12/2026), ahorro recalculado con precios del 10/12; 4 combos hoy salen más caros que sueltos (2x Body Advance, 2x BA + creatina ENA, 2x BA + creatina Star, 3x creatina Star): sin "Ahorrás" hasta que el dueño decida.
- Etapa 3 · inicio celular v2 (09/12/2026): portada rotativa (3 slides), 4 beneficios en grilla, carrusel de combos → categorías → carrusel de productos (2 por fila, con "Agregar al carrito"), sin franja 5 estrellas ni banner 15%, reseñas de Google en movimiento, Instagram y Dónde estamos junto a "Calculá tu envío".
- Marcas + Instagram: al publicar (bloque de Instagram del tema con token). Página 404: descartada por el dueño.

### Funciones (cuando se arme en Ipanema)
- Cuenta regresiva real (hora Argentina, corte 11:00, mismas reglas que `drakofit.js`).
- Cotizador de envío del carrito: los precios del diseño son de ejemplo; en la tienda los calcula Tienda Nube.
- Envío gratis CABA desde $80.000: confirmado por el dueño que está configurado (08/12/2026).
- Punto de retiro "Deposito": el dueño cargó lun a vie 9–17:30 y sáb 9–20 (11/12/2026); falta sumar el domingo 9–20.
- Reseñas de Google en tiempo real (10/12/2026): `.github/workflows/resenas-google.yml` (en `main`) corre 2 veces por día `herramientas/resenas-google.py`, que suma arriba las reseñas nuevas (textuales) y actualiza promedio y total. Necesita el secreto `GOOGLE_PLACES_KEY` en GitHub; sin él no hace nada. Google devuelve hasta 5 reseñas por consulta.
- Botón flotante de WhatsApp (ya lo tiene la tienda; mantenerlo al publicar).

### Recordatorios para el dueño
- Fotos de portada para las 3 guías del blog (opcional, el dueño lo pidió para más adelante; recordárselo al publicar la web nueva).
- El blog está en `/blog/`; en la web nueva el link "Guías" ya está en el menú (no hace falta agregarlo al menú de la tienda).

### Legales
- Hecho (revisado 10/12/2026): el pie del borrador ya trae Botón de arrepentimiento, Defensa del Consumidor y Data fiscal (QR AFIP), igual que la tienda publicada.

- Confirmado por el dueño (04/12/2026): 3 cuotas sin interés. Envío gratis CABA desde $80.000 y todo el país desde $140.000. Drakofit es tienda online (asesoramiento por chat), no local a la calle.
- Decidir qué funciones del script actual se pasan a Ipanema (despacho, cuotas, envío progresivo,
  reseñas, barra fija en celular, solicitar stock por WhatsApp).

### Descripciones de productos — tanda 2 (11/12/2026)
- Aplicadas EN VIVO las 49 descripciones de `herramientas/descripciones/tanda-2.json` (con OK del dueño), todas sin errores. Respaldo previo: `respaldos/tienda/2026-12-11_1900_descripciones-tanda-2.json`.
- Varias fichas "rotas" en realidad estaban vacías; ahora tienen texto.
- Se sacaron las frases de precio ("mejor precio", "más barato", etc.) y "Nova Fortis" de la ficha del Combo 3x Creatina One Fit. Ojo: 4 combos salen más caros que comprar suelto; no decir que conviene.
- Combos: cada ficha dice "Qué trae el combo" según la foto. El par Star (2 productos separados) quedó identificado aparte del todo-en-uno.
- Pendiente del dueño: la etiqueta de la foto de Colágeno Star + Vit C está mal (la corrige él; no toco fotos).
- La tienda tiene 181 productos en total; las otras fichas ya tenían descripción de la tanda 1 o no entraron en esta tanda.

### Descripciones de productos — tanda 3 (12/12/2026)
- Revisadas y reescritas EN VIVO las 122 descripciones visibles (con OK del dueño), sin errores. Respaldo previo: `respaldos/tienda/2026-12-11_2330_descripciones-tanda-3.json`.
- En todas: el sello "Envío 24-48 h" pasó a "Sale hoy pidiendo antes de las 11". Se sacaron frases de precio. Se corrigió el error de tipeo "Ideál" → "Ideal".
- Se suavizaron promesas de salud: Arginina (circulación), K2+D3 (huesos), Magnesio x6 (se sacó todo "descanso"/sueño, ahora "músculos y nervios" y "metabolismo energético"), Pre Work Gold. Arreglos: Colágeno 60 caps (decía otra presentación), Shaker (es un accesorio, no suplemento).
- El dueño aceptó dejar frases suaves: colágeno (articulaciones, piel, pelo, uñas), sistema inmune/defensas, "reduce el cansancio", termogénico "tasa metabólica", creatina "fuerza, potencia y volumen", pump/vasodilatación, "acompaña el descenso de grasa".
- La foto de Colágeno + Vit C queda como está (decisión del dueño).
- 8 productos ocultos no se tocaron: 357209636, 357209222, 357209269, 357209410, 357209530, 357209646, 357209660, 357209693. Ojo: el 636 está oculto pero tiene stock; el 646 tiene nombre y dirección web que no coinciden.
- Precio "promo clientes" restaurado: 357209772 → 43411.76 y 357209468 → 27058.82.
