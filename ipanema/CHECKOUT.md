# Checkout · análisis y plan (09/12/2026)

Recorrido completo del checkout de Drakofit en celular con datos de prueba (sin pagar), comparado con
Platense Fit y ProteViking (ambos ahora en Shopify: checkout de una sola página que pide todo de entrada).

## Lo que ya está bien (mantener)
- Colores de marca aplicados: franja bordó, fondo negro, botones dorados.
- Primer paso corto: solo e-mail y código postal, y ya muestra el costo de envío (ellos piden nombre, dirección, provincia y teléfono antes).
- El total se ve siempre arriba ("Ver detalles de mi compra").

## Qué mejorar (en orden de impacto)
1. **Cupón demasiado arriba.** "Agregar cupón de descuento" es lo primero que se ve en los 3 pasos: invita a salir a buscar códigos.
   Tienda Nube no deja moverlo desde la configuración; se reduce el efecto no publicando cupones genéricos y avisando
   el 15% por transferencia antes del checkout (carrito y ficha, ya diseñados).
2. **15% por transferencia visible en el pago.** Configurar el descuento por medio de pago en el admin (Pagos → transferencia → 15%)
   para que el checkout muestre el precio final con descuento junto a esa opción. Revisar que la transferencia quede primera.
3. **Demasiadas formas de pago parecidas.** Hoy hay 4 cobradores activos (9 métodos, tarjeta repetida en dos). Dejar una sola opción de tarjeta
   + transferencia + efectivo al retirar. Menos opciones = decisión más rápida.
4. **Demasiadas opciones de envío para CABA (6).** Para un CP de CABA aparecen también 2 envíos por correo más caros y lentos que el propio
   y 2 puntos de retiro pagos. Desactivar para CABA los que no convienen y dejar: envío propio CABA + retiro gratis en el local.
5. **Textos de las opciones (los cargás vos en el admin):**
   - "Envio a C.A.B.A" → "Envío en CABA (llega hoy o mañana)".
   - "Deposito - Jose Bonifacio 256, 1, Caballito, Capital Federal, Capital Federal" → "Retiro gratis en nuestro local de Caballito (José Bonifacio 256)".
   - Horario del retiro: hoy dice "lunes a sábado 09:00 a 18:00"; el real es lun a vie 9 a 17:30 y sáb y dom 9 a 20.
6. **Paso 2 largo:** Nombre, Apellido, Teléfono, Calle, Número, Depto, Barrio y DNI. Barrio y Depto ya son opcionales; no se pueden quitar más
   campos obligatorios de Tienda Nube.
7. **Contraste del botón:** texto gris sobre dorado en "CONTINUAR PARA EL PAGO" / "REALIZAR PEDIDO" se lee poco → texto negro (#141414)
   en la configuración de colores del checkout.
8. **Compra confirmada:** mensaje propio con "Despachamos hoy si compraste antes de las 11" y botón de WhatsApp.

## Sobre Shopify
No conviene cambiarse: cobra en dólares y comisión extra, y su checkout pide más datos al principio.
Lo que copiamos de la competencia era la vidriera (inicio, ficha, carrito), que sigue valiendo.

## Decisiones del dueño (09/12/2026)
- Cupón: moverlo o, si no se puede, sacarlo. No hay cupones activos y el campo igual aparece: Tienda Nube no permite moverlo ni ocultarlo desde la configuración.
- 15% por transferencia en el pago: ya configurado por el dueño.
- Formas de pago: se dejan TODAS (más opciones, más libertad para el cliente).
- Envíos CABA: dejar solo el envío propio y el retiro en el local (se cambia en el admin de envíos).
- Compra confirmada: agregar WhatsApp.
- Checkout en blanco con letra negra como la web nueva: propuesta en la página "Checkout" del lienzo (Checkout-blanco.dc.html).
  En el tema Ipanema se pueden configurar: fondo, texto, color de acento, botón (fondo y texto) y encabezado (fondo y texto).
  La estructura (pasos, orden de campos, lugar del cupón) la fija Tienda Nube.

## Actualización 12/12/2026
- Colores del checkout en el borrador Ipanema: blanco, letra negra, botón bordó con letra blanca, encabezado negro (hecho).
- Campo de cupón del carrito: apagado en el borrador. El del checkout no se puede sacar.
- Mensaje de compra confirmada con despacho antes de las 11 y WhatsApp: cargado por el dueño.
- Envíos por correo en CABA: se quedan. Sacarlos solo de CABA pide subir de plan y el dueño no lo va a hacer. Destildar las modalidades los sacaría de todo el país: no hacerlo.
- Nombres y horarios de los envíos: el dueño decidió no cambiarlos.
