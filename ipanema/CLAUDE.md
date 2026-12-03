# Subproyecto IPANEMA (borrador de la web nueva)

Todo lo de esta carpeta es **borrador**: nada de acá lo ven los clientes hasta que el dueño publique
el tema desde el admin de Tienda Nube. Las reglas generales están en `../CLAUDE.md` (identidad, SEO,
respaldos, datos a confirmar) y valen también acá.

## El tema borrador

- Nombre en Tienda Nube: **"Drakofit — web nueva (Ipanema)"** — `theme_id` **14894938**.
- Tema publicado hoy: Toluca (`theme_id` 13965883, clásico, no editable por herramientas). **No tocarlo.**
- Vista previa: pedir la URL con la herramienta de preview del tema y pasársela al dueño después de cada cambio.
- No está "forkeado": solo se pueden editar `templates/**` y `config/settings_data.json`.
  Para elementos nuevos (barras, carteles, widgets) usar la sección `custom` con un bloque `code`.
- Hay una actualización del tema disponible (v1 → v2): consultarlo con el dueño antes de hacerla.
- **Nunca publicar el tema**: lo publica el dueño desde el admin cuando lo apruebe.

## Carpeta `tema/`

Copia de los archivos editables del borrador, tal como están en Tienda Nube.
Flujo para cada cambio:
1. Leer el archivo actual del tema y guardarlo en `tema/<misma ruta>` → commit ("respaldo antes de ...").
2. Aplicar el cambio en Tienda Nube.
3. Volver a leer el archivo y guardarlo en `tema/` → commit ("ipanema: ...").
4. Pasar link de vista previa.

## Script propio de Ipanema

El `drakofit.js` de la raíz está hecho para el HTML de Toluca (clases como `js-addtocart`,
`#quickshop-form`, etc.) y **no** se carga en este borrador. Cuando haga falta una función del script en
Ipanema, se adapta en `ipanema/drakofit.js` y se carga desde un bloque `code` del borrador con
`https://drakofitsuplementos-cyber.github.io/drakofit/ipanema/drakofit.js`.
Así el script de la tienda publicada nunca se ve afectado.

## Pendientes conocidos

- Unificar datos con el dueño (envío gratis $120.000 vs $140.000, horarios) — ver `../CLAUDE.md`.
- Decidir qué funciones del script actual se pasan a Ipanema (despacho, cuotas, envío progresivo,
  reseñas, barra fija en celular, solicitar stock por WhatsApp).
