# Plan web nueva · basado en la competencia (08/12/2026)

Versión visual con etapas: pestaña **"Plan de acción"** del tablero (`prediseno/Plan-accion.dc.html`).

## Pedidos del dueño (prioridad alta, van en la ficha y en el armado)
1. **Solicitar stock por WhatsApp** en la web nueva (hoy funciona en `drakofit.js`: si el sabor está agotado,
   el botón "Sin stock" pasa a ser un botón verde "Solicitar stock" que abre WhatsApp con
   "Hola! Queria consultar stock del producto: <nombre> / Sabor: <sabor>"). En Ipanema, mejorarlo:
   mensaje con producto, todas las variantes elegidas, cantidad y link; mostrar los sabores que sí hay;
   cartel también en listados y en la barra fija del celular. Se escribe en `ipanema/drakofit.js`
   (el script de la tienda actual no se toca).
2. **Combos con variante de cada producto**: elegir sabor de la proteína y sabor de la creatina por separado.
   En Tienda Nube: cada combo con 2 tipos de variante (ej. "Sabor proteína" + "Sabor creatina"; Tienda Nube
   permite hasta 3), con stock por combinación. Así lo hace Recoleta al Fallo. Antes de tocar productos:
   lista de combos, respaldo en `respaldos/tienda/` y OK del dueño. En la ficha: dos selectores con foto;
   si una combinación no tiene stock → Solicitar stock.

Competidores analizados: Platense Fit, Recoleta al Fallo, ProteViking (portada + una ficha de producto de cada uno).

> 09/12/2026: Platense Fit y ProteViking ahora están en **Shopify** (checkout de una sola página). Lo de la vidriera sigue valiendo; el checkout de Tienda Nube no se puede copiar igual, solo se ajusta (colores, campos, mensajes). Etapa 4 en pausa. Etapa 5 sin regalo por monto ni app de suscripción (paga / plan superior). Instagram en el inicio es nativo de Tienda Nube.
Orden acordado con el dueño: **1) diseño → 2) funciones → 3) legales.**

## Qué hacen ellos que nosotros todavía no

| Cosa | Platense | Recoleta | Viking | Drakofit hoy |
|---|---|---|---|---|
| Barra de anuncios arriba (envío, % transf., cuotas) | – | – | sí, rota | franja con contador |
| "Tu zona / calculá tu envío" en el encabezado | sí | – | sí | – |
| Nota y opiniones de compra verificada arriba | 4,9 · 41 | – | 4,9 · 62 + Google 5,0 · 480 | solo Google en el inicio |
| Comprá por objetivo (ganar músculo, energía…) | – | – | sí | – |
| Combos con "$X c/u" / "rinde 6 meses" | sí | sí | sí | – |
| Ficha con pestañas (cómo tomarlo, info nutricional, preguntas, opiniones) | sí | larga | sí | pendiente |
| Precio por medio de pago en tabla + "ahorrás $X" | sí | – | sí | parcial |
| Comprar ahora (directo al pago) | sí | – | – | – |
| Sin stock → "te avisamos por WhatsApp" | – | – | sí | sí (script actual) |
| Regalo por monto / regalo en el carrito | – | regalo > $125.000 | e-books gratis | – |
| "Agregá uno más y tenés envío gratis" en la ficha | – | sí | – | solo en carrito |
| Suscripción / recompra con descuento | – | 15% OFF | – | – |
| Guías / blog "aprendé a usar tus suplementos" | – | – | sí | – |
| Bloque Instagram con reels | sí | sí | sí | – |
| Marcas oficiales | sí (menú) | sí | sí | – |
| Mayoristas | – | sí | sí | – |
| Seguí tu pedido | – | sí | sí | – |
| Sellos pago seguro / garantía en carrito | sí | – | sí | – |
| Botón de arrepentimiento + Defensa del Consumidor | sí | – | sí | falta (legales) |

Lo que ya tenemos y ellos no: barra del dragón en el carrito, voucher de despacho con hora real, cotizador + envío en el total, retiro en Caballito.

## 1 · Diseño (front)

Prioridad alta
1. ✅ Ficha de producto compu (`C-Ficha`, 09/12/2026): estrellas sutiles, precio por forma de pago, precio por porción, sabores en botones, Solicitar stock mejorado, cotizador + voucher, "Comprar ahora", "¿Dudas? Te asesoramos", "Llevá también" (creatina; shaker cuando haya stock). Sin pestañas por ahora. Combos con 2 sabores: armado en `combos-2-sabores.md`, se carga con el proyecto nuevo (stock).
2. ✅ Versión celular (09/12/2026, pestaña "Celular"): inicio, menú con Categorías / Marcas / Objetivos, "Calculá tu envío" en hoja desde abajo, ficha con barra fija (Agregar + WhatsApp; si está agotado, Solicitar stock) y carrito a pantalla completa. Marcas: hecho 10/12/2026 (16 combos mixtos → "Drakofit").
3. ✅ Barra de anuncios rotativa arriba (despachamos hoy con reloj · 15% transf. · envío gratis según la zona · 3 cuotas). Hecho 09/12/2026.
4. ✅ "Calculá tu envío" en el encabezado: con el CP muestra vouchers según la zona (CABA: hoy / mañana + gratis desde $80.000 + retiro; resto del país: 3 a 6 días + gratis desde $140.000). Hecho 09/12/2026.
5. ✅ Sellos discretos en el carrito: pago seguro · productos originales · cambios y devoluciones. Hecho 09/12/2026.

Prioridad media
6. ✅ Comprá por objetivo (inicio, `C-Objetivos`). Hecho 09/12/2026.
7. ✅ Stickers en combos: "Ahorrás", "$X c/u", "rinde X meses", "envío gratis". Hecho 10/12/2026 (28 combos).
8. ✅ Franja "5 estrellas" + tarjetas "Compró: producto" con reseñas reales de `resenas.json` (`C-Opiniones`). Hecho 09/12/2026.
9. Marcas oficiales (logos) — al publicar, junto con Instagram.
10. Bloque Instagram con reels — al publicar: lo trae el tema con el token de Instagram.
11. Seguí tu pedido, Preguntas frecuentes, Quiénes somos, Solicitar stock: el dueño quiere verlas en detalle, con muy buen diseño (10/12/2026). (La página 404 se sacó del plan a pedido del dueño, 09/12/2026.)

Prioridad baja
12. Guías / blog (sirve también para SEO).
13. Mayoristas (página + formulario por WhatsApp).
14. Mega menú con categorías + marcas.

## 2 · Funciones

1. ✅ Cuenta regresiva real: voucher de despacho en el carrito con hora Argentina (10/12/2026).
2. Parcial: en la ficha sale "te faltan $X para el envío gratis" dentro de "Llevá también"; falta para el producto solo.
3. Regalo por monto (ej.: shaker o muestra desde cierto monto) — decide el dueño.
4. ✅ "Llevá también" en la ficha y fila "Sumale" en el carrito (creatina ↔ proteína). Falta shaker cuando haya stock.
5. ✅ Comprar ahora (directo al pago).
6. ✅ "¡Solo quedan X en stock!" nativo de Tienda Nube (stock real).
7. Pedido de opinión después de la compra para sumar reseñas verificadas.
8. ✅ Precio por porción en la ficha (32 productos). Hecho 10/12/2026.
9. ✅ Test "¿Qué suplemento me conviene?" (10/12/2026): tarjeta en el inicio debajo de Objetivos o link `#test`; 3 preguntas → 2 productos (precio en vivo) + WhatsApp. `ipanema/src/test.js`.
10. Recompra: aviso cuando se le está por terminar el producto (evaluar app de suscripción de Tienda Nube).
11. Captura de contacto suave (newsletter / primera compra), sin pop-ups invasivos.
12. Checkout: colores de marca, mensaje en "compra confirmada", campos mínimos.
13. ✅ Reseñas de Google: se traen con Firecrawl cuando el dueño pide "actualizá las reseñas" (10/12/2026: 68 en total). Automático con clave de Google armado pero apagado.

## 3 · Legales (al final)
- ✅ Ya vienen en el pie del borrador (revisado 10/12/2026).

## Datos de negocio para comparar (no son tareas de diseño)
- Viking: envío gratis CABA desde $30.000 y país desde $90.000, 16% transf., 6 cuotas, llega hoy comprando antes de las 12.
- Platense: 16% transf., envío gratis desde $130.000, 3 cuotas.
- Recoleta: 20% efectivo/transf., envío gratis desde $149.999, 6 cuotas.
- Drakofit: 15% transf., CABA desde $80.000, país desde $140.000, 3 cuotas.
