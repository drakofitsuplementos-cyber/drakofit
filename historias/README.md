# Historias automáticas de Instagram · Drakofit

| Hora (AR) | Historia | Imágenes |
|---|---|---|
| 09:00 | Horarios de retiro (L–V 9:00–17:30 · S–D 9:00–20:00) | `horarios/horarios-1..7.jpg` |
| 13:00 | Dato curioso del día (45 datos en ciclo) | `datos/dato-01..45.jpg` |
| 20:00 | Comprá hoy y te llega mañana en AMBA | `noche/noche-1..7-{manana,lunes}.jpg` |

- Horarios y noche: 7 diseños, en un orden distinto cada semana (ver `src/plan.js`).
- Noche: viernes y sábado usa la variante «el lunes» porque no hay despachos el fin de semana.
- Datos: arrancan con el N.º 01 el 03/12/2026 y, al llegar al 45, vuelven a empezar en el mismo orden.

## Comandos

```bash
node historias/src/plan.js semana          # qué sale cada día de esta semana
node historias/src/plan.js dato            # qué toca hoy a las 13 h (incluye la URL)
NODE_PATH=$(npm root -g) node historias/src/render.js   # regenera todas las imágenes
```

Para cambiar textos: horarios y frases en `src/disenos.js`; datos en `src/datos.json`. Después hay que volver a generar las imágenes.
