# Respaldos

Antes de cada cambio en la tienda se guarda acá cómo estaba lo que se va a modificar.

- `tienda/AAAA-MM-DD_HHMM_<motivo>.json` — productos, precios, stock, SEO, categorías, cupones o promociones.

Formato de cada archivo:

```json
{
  "fecha": "2026-12-03T15:30:00-03:00",
  "motivo": "subir 8% proteínas ENA",
  "tipo": "productos",
  "antes": [ { "id": 123, "name": "...", "variants": [ { "id": 456, "price": "...", "promotional_price": null, "stock": 3 } ] } ]
}
```

Para deshacer: pedirle a Claude "volvé atrás el cambio de <motivo>" y restaura desde el archivo.

No se guardan datos de clientes ni pedidos (el repo es público).
El script y las reseñas no necesitan respaldo aparte: git guarda cada versión.
