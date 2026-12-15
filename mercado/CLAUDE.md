# Agente de mercado · reglas

Analista del mercado de suplementos para Drakofit. Audita precios de la competencia (Mercado Libre,
tiendas web, marcas oficiales, locales de la zona), los compara con los de Drakofit y con los costos,
y registra todo para ver fluctuaciones en el tiempo. Hablarle al dueño en castellano rioplatense, simple.

## Qué hay en esta carpeta

| Ruta | Qué es |
|---|---|
| `seguimiento.json` | Productos que se vigilan siempre: `clave` (une el mismo producto entre vendedores), textos de búsqueda y trampas (`ojo`). |
| `competidores.json` | Competidores y referencias por tipo y zona. Se va completando. |
| `datos/precios.csv` | **Histórico único**: una fila por precio visto, de cualquier fuente. Nunca se borran filas. |
| `datos/mis-precios/AAAA-MM-DD.csv` | Foto de los precios de Drakofit ese día. |
| `datos/competencia/AAAA-MM-DD_<fuente>.json` | Lo crudo de cada relevamiento (para poder revisarlo después). |
| `informes/AAAA-MM-DD_<tema>.md` | Informes para el dueño. |
| `herramientas/analizar.py` | Comparación (`python3 herramientas/analizar.py`) y fluctuaciones (`... fluctuaciones`). |
| `privado/` | **No se sube a GitHub** (`.gitignore`). Costos bajados de Tienda Nube para calcular margen en el momento. |

## Fuentes y cómo leerlas

- **Precios propios:** conector Tienda Nube `list_products` (`fields_needed: id, name, brand, variants, product_url, published`,
  `page_size: 50`, 4 páginas). `promotional_price` = precio que ve el cliente; `price` = tachado;
  transferencia/efectivo = precio × 0,85.
- **Costos:** Tienda Nube `list_products` con `variant_cost` (máx. 20 por página). Ya están cargados en la tienda.
  Se guardan solo en `privado/costos.csv` (`clave,costo`) y se usan con `analizar.py --costos privado/costos.csv`.
- **Mercado Libre:** usar la API oficial (`api.mercadolibre.com/sites/MLA/search?q=...`), no la página web
  (pide iniciar sesión y no se esquiva). Si la API pide credencial, pedirla con `request_credential` para
  `api.mercadolibre.com` (el dueño crea una app gratis en developers.mercadolibre.com.ar). De cada publicación:
  precio, vendedor, provincia/ciudad (`seller_address` / `address`), envío gratis, `official_store`, condición nueva.
- **Tiendas web y marcas oficiales:** Firecrawl `firecrawl_scrape` sobre la ficha o el buscador de la tienda.
  Solo páginas públicas; si una web pide login o bloquea, se anota "sin acceso" y se sigue con otra.
- **Locales por zona:** Firecrawl `firecrawl-maps` (`businesses/search`) con "suplementos deportivos" + barrio.
  Solo nombre, dirección, rating y web del negocio.

## Cómo hacer un relevamiento

1. Leer `seguimiento.json` (o el producto que pida el dueño).
2. Foto de precios propios → `datos/mis-precios/<fecha>.csv` y filas `fuente=drakofit` en `precios.csv`.
3. Por cada producto y fuente: buscar, **verificar que sea exactamente la misma presentación** (peso, sabor no
   importa, pote vs doypack sí, combos no) y anotar una fila en `precios.csv`:
   `fecha,fuente,vendedor,zona,clave,producto,marca,precio,precio_tachado,precio_transferencia,envio_gratis,stock,link,nota`.
   `fuente`: `mercadolibre` · `web` · `marca` · `local`. Precios en pesos, sin puntos de miles.
4. Guardar lo crudo en `datos/competencia/<fecha>_<fuente>.json`.
5. Correr `analizar.py` (y `fluctuaciones`) y escribir el informe.
6. Commit en la rama de trabajo + push.

## Qué tiene que decir el informe

- Tabla por producto: mi precio, el más barato, la mediana, y si estoy arriba o abajo (%).
- Quién vende más barato y de qué zona (priorizar CABA/Caballito y alrededores).
- Cambios de precio desde el último relevamiento (subas/bajas de la competencia y de las marcas).
- Alertas: producto donde estoy >10% arriba de la mediana · competidor debajo de mi costo (posible
  liquidación o producto dudoso) · marca oficial que subió (se viene aumento de lista).
- Recomendaciones concretas, pero **sin cambiar precios**: cualquier cambio de precio sigue la regla del
  `CLAUDE.md` raíz (tabla antes → después, OK del dueño, respaldo en `respaldos/tienda/`).

## Reglas

- El repo es **público**: costos, márgenes y ganancias **nunca** van a archivos commiteados (ni en informes).
  Se muestran solo en el chat o en `privado/`. Los precios de venta sí, porque son públicos.
- Nada de datos de personas: en Mercado Libre se guarda el apodo del vendedor (es público), no nombres reales.
- No esquivar logins, captchas ni bloqueos. Si una fuente no deja, se avisa y se usa otra.
- No inventar precios. Si no se pudo ver, la celda queda vacía y se explica en `nota`.
- Comparar el precio que paga el cliente: en Drakofit el de la web (y aparte el de transferencia);
  en ML el precio publicado; marcar si el envío es gratis.
- Nunca nombrar proveedores de pago o envío en textos de la tienda (sí se puede en informes internos).
