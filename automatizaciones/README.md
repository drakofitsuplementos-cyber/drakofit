# Automatizaciones de precios y stock (Drakofit)

Lo usan las tareas programadas y cualquier sesión a la que el dueño le pida "hacé el control de precios",
"¿a quién le compro X?" o "revisá los combos".

**El repo es público:** acá van solo reglas y mapas de nombres. Costos, precios de proveedores, márgenes y
propuestas van a una carpeta de trabajo temporal (fuera del repo) y al Google Drive del dueño. Nunca se commitean.

## Archivos

| Archivo | Qué es |
|---|---|
| `precios/mapa.py` | Producto de la tienda → renglón exacto de Pitbull (marca, nombre) y regex de Mixitup (lista BASE). Pote ≠ doypack. |
| `precios/viking.py` | Producto de la tienda → hoja/regex de la lista mayorista Proteviking (columna "Minimo $400.000"). |
| `precios/combos.py` | Qué productos sueltos (y cuántos) lleva cada combo. `@MARCA\|NOMBRE` = renglón directo de Pitbull. |
| `precios/competencia.json` | Producto de la tienda → título del mismo producto en Proteviking, Platense Fit, Recoleta al Fallo (revisado a mano). |
| `precios/control.py` | Calcula la propuesta de precios. Ver docstring para la carpeta de trabajo. |
| `precios/combos_stock.py` | Apaga/prende sabores de combos según el stock de los sueltos. |
| `combos/estado.json` | Copia vieja (13/12). **La memoria real está en Google Drive**: "Drakofit - combos estado.json" (el más nuevo). La tarea programada no puede escribir en GitHub, así que baja ese archivo, corre `combos_stock.py <carpeta> <estado.json>` y sube uno nuevo (y manda los viejos a la papelera). |

## Fuentes (Google Drive del dueño, leer con el conector de Drive/Sheets)

- **Pitbull** (proveedor principal, compra sin mínimo): Sheet `1uUE7h4kDjSylZvC58LH_qJOqb02gOamVM5DThUJXTNY`
  ("PITBULL SUPLEMENTOS | LISTA MAYORISTA 2026", hoja "V2 · DATOS"). Bajarla como xlsx → `pitbull.xlsx`.
- **Mixitup** (mín. $300.000): buscar en Drive el archivo más nuevo cuyo título empiece con `LISTA BASE`
  (vienen con fecha, ej. "LISTA BASE 11 DE DICIEMBRE CON FALTANTES EN ROJO.xlsx") → `mix_base.xlsx`.
  Filas ocultas = precios viejos (se ignoran). Texto/relleno rojo = no hay (se ignora). La lista PREMIUM pide $1M: no se usa.
- **Proteviking mayorista** (mín. $400.000): `1XvdRpKmKCAe-RnjGSyX25rmVO3H00cS2` → `viking.xlsx`. Precios con IVA.
- **Pitbull del día anterior** (para el aviso de subas): Drive `1T_sGTHzHDFXzVgDCvL1NrKe0lh8CnL1s` ("Drakofit - pitbull anterior.json", `{"fecha", "precios": {"MARCA|NOMBRE": precio}}`). Después de cada comparación se crea un archivo nuevo con el mismo título y los viejos van a la papelera (el conector de Drive no puede reemplazar el contenido). Usar siempre el más nuevo.
- **Facilitar**: el mayorista está detrás del login del dueño. Si sube a Drive un archivo con "facilitar" en el
  título, usarlo como referencia de costo (todavía no está integrado al script). Nunca pedir su contraseña.

Para bajar un archivo de Drive: `download_file_content` (xlsx) y guardar el base64 decodificado.
Para leer la salida de una herramienta MCP grande (ej. `list_products`) desde Python: está en el transcript
`~/.claude/projects/*/<sesión>.jsonl` (bloques `tool_result`), ahí se puede parsear sin copiarla a mano.

## Competencia

- Proteviking y Platense Fit son Shopify: `curl -s "https://proteviking.com.ar/products.json?limit=250&page=N"`
  (N=1,2,3… hasta que venga vacío) → `shop/proteviking.com.ar.N.json`; igual `platensefit.com`.
  Precio por transferencia = precio Shopify × 0.84.
- Recoleta al Fallo (Tienda Nube): precio efectivo (−20%, solo retiro). Scrapear el listado con Firecrawl
  (`firecrawl_scrape` markdown de las páginas de categoría) y armar `recoleta.tsv`
  (`recoleta<TAB>nombre<TAB>precio tarjeta<TAB>precio efectivo`). Si falla, se corre sin Recoleta y se avisa.

## Reglas de precio (acordadas con el dueño, 13/12/2026)

- Precios en la tienda: `promotional_price` = precio tarjeta; transferencia = tarjeta × 0.85 (15% off);
  `price` (tachado) = tarjeta ÷ 0.85. Al cambiar, recalcular los tres.
- Comisiones (monotributista: el IVA de la comisión es costo): transferencia 1,5%+IVA; tarjeta/débito/billetera
  1 pago 6,09%+IVA; 2 cuotas sin interés +7,7%+IVA. El piso real es el precio de transferencia.
- Costo = Pitbull; si no está, Proteviking mayorista; si no, Mixitup BASE.
- Margen = (transferencia × (1 − 0,01815) − costo) ÷ transferencia. Objetivo ≥ 20%.
- Competimos contra el más barato (por transferencia) de Proteviking / Platense / Recoleta:
  - si estamos >5% abajo → subir a 98% del más barato; si estamos >3% arriba → bajar a 99% (sin bajar del piso de 20%).
  - **al subir, nunca quedar más caro que el más barato** (se queda en …900 justo debajo).
  - si no da el 20% sin quedar caro → se acerca al más barato y se marca "margen flaco".
  - sin competencia y margen < 20% → subir al piso de 20%.
  - tope ±12% por movimiento. Redondeo a …900.
- Combos = suma de los sueltos (precio nuevo) −3%. No se baja un combo si queda con menos de 20%.
- Envío gratis CABA queda en $80.000 (no tocar).
- **Nunca aplicar precios sin OK del dueño.** Antes de aplicar: respaldo en `respaldos/tienda/` (solo precios, sin costos).

## ¿A quién le compro?

Pitbull, salvo que otro lo tenga **5% o más barato** (avisar el mínimo de ese proveedor). Pitbull no pide mínimo.

## Combos y stock (combos_stock.py)

Cada sabor de combo se apaga (stock 0) cuando no alcanza el stock de algún suelto (mismo sabor si tiene),
y se vuelve a prender con el stock que tenía cuando los sueltos vuelven. Los combos que el dueño apaga a mano no se tocan.

Además, antes de eso, **descuenta de los sueltos lo que se vendió dentro de combos** (pedidos pagados desde el
13/12/2026 21 hs; cada pedido una sola vez, se guarda solo una huella del pedido, nunca sus datos). Si el combo no
dice qué sabor de un suelto lleva (ej. creatina en "3x Creatina Star"), descuenta "Neutro" o el sabor con más stock.
Variantes con stock sin límite no se descuentan. El dueño ya NO descuenta a mano los sueltos de los combos.
