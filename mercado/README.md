# Mercado · agente que analiza la competencia

Acá se guarda todo lo que el agente averigua del mercado de suplementos: tus precios, los de la
competencia (Mercado Libre, tiendas web, marcas, locales de la zona) y cómo van cambiando.

## Cómo usarlo

Pedíselo a Claude en palabras normales, por ejemplo:

- "Usá el analista de mercado y relevá Mercado Libre para la proteína ENA Truemade 2lb."
- "Auditá la competencia de todos los productos de seguimiento."
- "¿Quién vende creatina más barata que yo en CABA?"
- "Mostrame cómo cambiaron los precios de Star Nutrition este mes."
- "Comparame con mis costos" (los márgenes se muestran solo en el chat, no se guardan).

## Qué guarda

- `datos/precios.csv` — el histórico de todos los precios vistos (se abre con Excel / Google Sheets).
- `datos/mis-precios/` — una foto de tus precios por día.
- `informes/` — los informes de cada relevamiento.
- `seguimiento.json` — los productos que se vigilan siempre (se pueden sumar más).
- `competidores.json` — los competidores conocidos.

## Importante

- Tus **costos no se guardan acá**, porque este repositorio es público. El agente los lee de Tienda Nube
  en el momento y te muestra el margen solo en la conversación.
- El agente **no cambia precios**. Sugiere, y si querés cambiar algo se hace como siempre:
  tabla antes → después y tu OK.
