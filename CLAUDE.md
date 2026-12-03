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
| `ipanema/` | **Subproyecto borrador**: la web nueva en Ipanema. Tiene su propio `CLAUDE.md`. |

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

## Identidad visual

- Negro `#141414` / `#0D0D0D`, dorado `#d4af37` (botones `#C9A227`), bordó `#800020`, verde OK `#36d36a`.
- Tipografías: Oswald (títulos, mayúsculas), Inter (texto), Cinzel (logo / piezas especiales).
- Todo lo nuevo debe verse bien en celular primero.

## Datos del negocio A CONFIRMAR con el dueño (hoy hay contradicciones)

- **Envío gratis:** el script dice desde $120.000; el borrador Ipanema dice $140.000 (y CABA desde $80.000).
- **Horario:** historias dicen L–V 9:00–17:30 y S–D 9:00–20:00; el borrador Ipanema dice Lun a Sáb 9 a 18.
- Descuento por transferencia/efectivo: 15% (coinciden).
Cuando el dueño confirme, actualizar esta sección y unificar en todos lados.

## Fuera de alcance

- El repo `drakofit-bot` (bot de WhatsApp) **no** se integra ni se toca.
- Reporte semanal automático: no por ahora.
- Nunca nombrar proveedores de pago o envío en textos de la tienda.
