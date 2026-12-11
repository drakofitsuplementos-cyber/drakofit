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

## Publicación automática (GitHub Actions)

> **07/12/2026: el dueño pausó la de horarios (9 h) y la de noche (20 h). Solo se publica sola el dato curioso.**
> Para reactivarlas: agregar el tipo en `ACTIVAS` de `src/publicar.js` y sus horarios en el workflow.

Desde el 05/12/2026 las historias las publica GitHub solo, sin depender de ningún chat:
`.github/workflows/historias.yml` corre `historias/src/publicar.js auto` desde las 8:52, 12:52 y 19:52 (hora Argentina).

- GitHub a veces arranca horas tarde o se saltea corridas, por eso corre **varias veces por franja**
  (cada 15–45 min). El programa mira la hora de Argentina y publica solo si en esa franja todavía no
  salió ninguna historia: nunca repite, y fuera de horario no hace nada.
- Franjas: horarios 8:45–11:30 · dato 12:45–15:30 · noche 19:45–22:30. Si el dueño sube una historia
  a mano dentro de una franja, ese día no se publica la automática de esa franja.

- La llave de Instagram está en el secreto `IG_TOKEN` (Settings → Secrets and variables → Actions). **Nunca** en el repo.
  Es una llave de Facebook (EAA…) que dura 60 días: hay que renovarla antes del 03/02/2027.
- Probar sin publicar: pestaña Actions → "Historias de Instagram" → Run workflow con "Solo probar".
- Si una corrida falla, GitHub manda un mail al dueño del repo.
