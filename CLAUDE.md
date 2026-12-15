# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Drakofit · reglas del proyecto

Tienda de suplementos deportivos en Tienda Nube: **Drakofit** — https://drakofit.com.ar
Local / depósito: José Bonifacio 256, Caballito, CABA. WhatsApp: 11 7638-7287 (`5491176387287`).
El dueño no es programador: hablarle en castellano rioplatense, simple, sin jerga técnica.

## Qué hay en este repo

| Ruta | Qué es |
|---|---|
| `drakofit.js` | Script que ven **todos los clientes** (tienda publicada, diseño Toluca). |
| `prueba/drakofit.js` | Versión borrador del script. Solo se ve entrando con `?drk=prueba`. |
| `herramientas/prueba.sh` | `diferencias` / `publicar` / `reiniciar` del modo prueba. |
| `resenas.json` | Reseñas por producto (estrellas en fichas y listados). |
| `resenas-google.json` | Reseñas reales de Google que rotan en el carrusel del inicio. |
| `historias/` | Historias automáticas de Instagram (ver `historias/README.md`). |
| `respaldos/` | Copias de seguridad de datos de la tienda antes de cada cambio. |
| `automatizaciones/` | Control de precios, combos/stock y "¿a quién le compro?" (ver `automatizaciones/README.md`). |
| `ipanema/` | **Subproyecto**: la web nueva en Ipanema. Tiene su propio `CLAUDE.md` (leerlo antes de tocar el tema). |
| `promo.json` / `promo-ejemplo.json` | Solo en `main`: promo de la semana que lee la web Ipanema (ver "Promo de la semana"). |
| `panel/` | Panel visual de pedidos de diseño (ver "Panel visual"). |
| `seo/` | Tandas de títulos/descripciones SEO ya aplicadas (registro). |
| `herramientas/*.py` | Scripts sueltos: descripciones, reseñas de Google, armado de Ipanema. |
| `.github/workflows/` | `historias.yml` (publica historias de Instagram) y `resenas-google.yml` (actualiza `resenas-google.json` 2 veces por día). |

## Comandos habituales

```bash
herramientas/prueba.sh diferencias   # qué cambia la prueba vs. lo publicado
herramientas/prueba.sh publicar      # prueba/drakofit.js -> drakofit.js (solo con OK del dueño)
herramientas/prueba.sh reiniciar     # la prueba vuelve a ser igual a lo publicado
node --check prueba/drakofit.js
python3 automatizaciones/precios/control.py <carpeta_trabajo>                     # propuesta de precios
python3 automatizaciones/precios/combos_stock.py <carpeta_trabajo> [estado.json]  # combos según stock
```
No hay build ni tests automáticos: se verifica con `node --check` y Playwright sobre la web real.
Las carpetas de trabajo de los scripts de precios van **fuera del repo** (tienen costos).

## Ramas

- `main`: lo que publica GitHub Pages (script, reseñas, `promo.json`). Lo que se pushea ahí lo ve la web.
- `claude/optimistic-ritchie-5sm69t`: `automatizaciones/` y respaldos de precios. **Las tareas programadas
  leen `automatizaciones/` de esta rama**: si se cambia un script, pushearlo ahí.
- Las tareas programadas **no pueden pushear a GitHub**: lo que tienen que recordar lo guardan en el Google
  Drive del dueño ("Drakofit - combos estado.json", "Drakofit - pitbull anterior.json", "Drakofit - promo semana.json",
  siempre el más nuevo; el conector no reemplaza contenido, se crea uno nuevo y el viejo va a la papelera).

## Cómo llega el script a la web

- En el pie de la tienda (Toluca) hay **una sola línea**:
  `<script src="https://drakofitsuplementos-cyber.github.io/drakofit/drakofit.js"></script>`
- GitHub Pages publica la rama `main`. Un cambio pusheado aparece en la web en **1 a 10 minutos**
  (build de Pages + caché de 10 min). Las reseñas se leen de `raw.githubusercontent.com` (caché 5 min).
- **Nunca** cambiar esa URL ni el nombre/ubicación de `drakofit.js`: rompería la web.

## Flujo obligatorio para cambiar el script

1. Editar **solo** `prueba/drakofit.js` (nunca `drakofit.js` directo).
2. `node --check prueba/drakofit.js`.
3. Probar con Playwright sobre la web real, interceptando `drakofitsuplementos-cyber.github.io/drakofit/**`
   para servir los archivos locales (celular 390px y compu). Sin errores de consola nuevos.
4. Commit + push a `main` → el dueño mira `https://drakofit.com.ar/?drk=prueba` (sale cartel "MODO PRUEBA").
5. Con el OK explícito del dueño: `herramientas/prueba.sh publicar`, commit, push a `main`.
6. Verificar que `https://drakofitsuplementos-cyber.github.io/drakofit/drakofit.js` ya sirva la versión nueva.

El bloque "MODO PRUEBA" del principio de `drakofit.js` y su cierre al final no se tocan.
Salir del modo prueba: `?drk=normal`.

## Copias de seguridad (siempre, antes de cada cambio)

- **Script / reseñas / historias:** git ya guarda todo. Volver atrás = `git revert` del commit.
- **Datos de la tienda** (precios, stock, nombres, descripciones, SEO, categorías, cupones, promociones):
  antes de modificar, leer el estado actual de lo que se va a tocar y guardarlo en
  `respaldos/tienda/AAAA-MM-DD_HHMM_<motivo>.json` (ver `respaldos/README.md`). Commit del respaldo
  **antes** de aplicar el cambio. Si el dueño pide deshacer, se restaura desde ese archivo.
- **Borrador Ipanema:** antes de editar un archivo del tema, guardar la versión actual en
  `ipanema/tema/<misma ruta>` y commitear.
- El repo es **público**: nunca guardar datos de clientes, pedidos, mails, teléfonos de clientes ni claves.

## Precios y catálogo

- 181 productos. Marcas principales: ENA, Star Nutrition, Gold Nutrition, One Fit.
- Antes de cambiar precios en cantidad: mostrar al dueño una tabla "antes → después" y esperar su OK.
- Reglas de precios (redondeos, % por marca/categoría) son secundarias en este proyecto: hacerlas solo si las pide.

## SEO (posicionamiento en Google)

- Título SEO ≤ 60 caracteres, descripción SEO ≤ 155, en castellano argentino, sin MAYÚSCULAS sostenidas.
- Formato de título sugerido: `<Producto> <Marca> <presentación> | Drakofit`.
- Descripción: beneficio + presentación + "Envíos a todo el país y retiro en Caballito".
- No inventar propiedades del producto ni hacer promesas de salud. Respaldo antes de cada tanda.

## Reseñas de Google (carrusel que rota en el inicio)

- Mantenerlo simple: el dueño pasa captura o texto de reseñas nuevas → se agregan **arriba** de
  `reviews` en `resenas-google.json` con `n` (nombre), `s` (estrellas), `f` (fecha AAAA-MM-DD), `t` (texto textual).
- Actualizar `total`, `promedio_real` y `actualizado`. Nunca inventar ni editar reseñas.
- Forma rápida (10/12/2026): Firecrawl → proveedor `firecrawl-maps`, `businesses/reviews` con `feature_id` `0x95bccb8b55883675:0x2f7669e842ffe7f0`, `sort: newest`, `count: 60`, `language: es` (10 créditos). Agregar solo las que tienen texto y no están; `total` sale de `businesses/search`. Después copiar el archivo también a `main` (la web lo lee de ahí).

## Identidad visual

- Negro `#141414` / `#0D0D0D`, dorado `#d4af37` (botones `#C9A227`), bordó `#800020`, verde OK `#36d36a`.
- Tipografías: Oswald (títulos, mayúsculas), Inter (texto), Cinzel (logo / piezas especiales).
- Todo lo nuevo debe verse bien en celular primero.

## Datos del negocio

- **Despacho y entrega** (confirmado 11/12/2026): pidiendo antes de las 11 (lun a vie) sale ese día. CABA/AMBA: casi siempre llega el mismo día, si no al día hábil siguiente. Resto del país: plazo según localidad (sin número confirmado).

- **Envío gratis:** CABA desde **$80.000** · resto del país desde **$140.000**
  (confirmado por el dueño el 03/12/2026; el de $140.000 es una promoción nativa de Tienda Nube).
- Descuento por transferencia/efectivo: **15%**.
- **Horario del local:** lunes a viernes 9:00–17:30 · sábados y domingos 9:00–20:00
  (confirmado 03/12/2026; es el de las historias de Instagram).

## Aviso de recompra (10/12/2026)

- Tarea programada diaria 8:43 (hora AR) `trig_011dkTYhRG6Ka4pjnuxpyF7w`: lee pedidos pagados, calcula a quién le quedan ~5 días de proteína/creatina y manda un mail a drakofitsuplementos@gmail.com con botón de WhatsApp por cliente. Si no hay nadie, no manda nada.
- Conectores Tienda Nube y Gmail agregados por el dueño (11/12/2026). Los datos de clientes van solo en el mail, nunca al repo.
- **Pendiente (el dueño lo pidió dejar para más adelante):** además del mail, crear cada mañana un evento en su Google Calendar con la lista y los links de WhatsApp. Necesita el conector Google Calendar en la tarea; después actualizar el texto de la tarea.

## Precios, proveedores y combos (13/12/2026)

- Reglas, fuentes y scripts en `automatizaciones/README.md`. Costos y márgenes **nunca** al repo.
- ¿A quién comprar? Pitbull (sin mínimo), salvo que otro esté 5% o más barato.
- Al subir un precio nunca quedar más caro que el competidor más barato. Combos = sueltos −3%.
- Tareas programadas: control de precios los lunes (manda propuesta por mail, no aplica sin OK);
  combos/stock 3 veces por día + aviso de suba de Pitbull a la mañana; ranking de ganancia el día 1 de cada mes.
- IDs: lunes `trig_01P8tQSdMd9QfLq7cFutVLLN` · combos/Pitbull `trig_01DLfkeBQ4R72zN71Ny2Hqbm` · mensual `trig_012dB3aAwwqhRTR55Qu5Bq5J`
  (necesitan conectores Tienda Nube, Gmail, Google Drive y Google Sheets agregados por el dueño).
- Mínimo para 2 cuotas sin interés: el dueño lo sube a mano en el panel de pagos (no hay API).

## Fuera de alcance

- El repo `drakofit-bot` (bot de WhatsApp) **no** se integra ni se toca.
- Reporte semanal automático: no por ahora.
- Nunca nombrar proveedores de pago o envío en textos de la tienda.

## Panel visual (pedidos de diseño)

- Panel: https://claude.ai/artifact/WpnXcSMTASBavaD3qMQH7f — fuente en `panel/index.html`, capturas en `panel/capturas/`.
- El dueño marca una zona de la captura (Home / Ficha / Listado, celular o compu) y escribe el pedido.
  Se guarda en la base del panel, colección `pedidos`: `pagina`, `vista`, `x`, `y` (0–1 sobre la captura), `texto`,
  `estado`, `creado`, `adjunto` (id de archivo, opcional).
- Cuando dice "revisá el panel": leer `pedidos` con ArtifactData, hacer cada cambio en `prueba/drakofit.js` (flujo normal),
  subir capturas antes/después a `panel/cambios/` (publicarlas con el panel) y actualizar el pedido con
  `estado: "en_prueba"`, `antes`, `despues` (rutas `cambios/...`) y `nota` (qué se hizo, en simple).
- Estados: `pendiente` → `en_prueba` → (`ajuste` si pide cambios, leer `ajuste`) → `aprobado` → `publicado`
  (después de `herramientas/prueba.sh publicar`). `descartado` lo pone el dueño.
- Recapturar `panel/capturas/` cuando cambie mucho la web (y actualizar las medidas en `CAPS` del panel).

## Promo de la semana (14/12/2026)

- Lunes: el mail de precios propone 2–3 productos (reglas en `automatizaciones/README.md`). El dueño da el OK en el chat "Precio/Stock".
- Precio/Stock aplica precio promo + cupo de stock (real, nunca falso), guarda todo en Drive "Drakofit - promo semana.json" y le pasa los datos a la sesión "Front Tienda".
- Front Tienda mantiene `promo.json` (raíz, main) y lo muestra en la **web Ipanema** (no en el `drakofit.js` de Toluca): franja en el home, sello en listados y una línea en la ficha, con contador hasta `fin` y "quedan X a precio promo" (suma de sabores, tope el cupo). Se oculta solo al terminar o si el producto ya no tiene el precio promo. Precio grande = transferencia. Vista de ejemplo: `?drk=promo` (`promo-ejemplo.json`).
- Termina domingo 20 hs: la tarea de combos de las 20:07 vuelve precios y stock guardado.
