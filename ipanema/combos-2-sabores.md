# Combos con sabor de cada producto (listo para cargar con el proyecto nuevo)

Decidido por el dueño (10/12/2026): cada proteína se elige por separado (Proteína 1, Proteína 2) + sabor de creatina,
y se suman todos los sabores que tiene la proteína suelta. Se carga junto con el sistema de stock del proyecto nuevo
(opción B). Antes de cargar: respaldo en `respaldos/tienda/` y revisar stock real de cada producto suelto.

Modelo (como Recoleta al Fallo): atributos de variante "Proteína" / "Proteína 2" / "Creatina"; una variante por combinación,
cada una con su stock. Creatinas sin sabor (One Fit 200 g, Gold, Optimum) no llevan selector.

Sabores (10/12/2026):
- One Fit Classic Whey 907 g: Chocolate, Frutilla, Dulce de Leche, Lemon Pie, Vainilla
- Body Advance Whey 2 lb: Chocolate, Vainilla, Frutos Rojos, Dulce de Leche
- ENA 100% Whey 2 lb: Chocolate, Vainilla, Frutilla
- ENA Truemade 2 lb: Chocolate, Cookies & Cream, Vainilla, Frutilla, Banana
- Creatina ENA 300 g: Neutro, Naranja, Fruit Punch
- Creatina Star 300 g doypack: Neutro, Frutos rojos

| Combo (slug) | Atributos | Combinaciones |
|---|---|---|
| Proteína One Fit + Creatina ENA (`1-proteina-one-fit-1-creatina-ena-doypack-1ehtq`) | Proteína × Creatina | 5 × 3 = 15 |
| Proteína One Fit + Creatina Star (`1-proteina-one-fit-1-creatina-star-nutrition-doypack-1b2q4`) | Proteína × Creatina | 5 × 2 = 10 |
| 2x Proteína One Fit + Creatina ENA (`2-porteinas-one-fit-1-creatina-ena-doypack-1ywei`) | Proteína × Proteína 2 × Creatina | 5 × 5 × 3 = 75 |
| 2x Proteína One Fit + Creatina Star (`2-porteinas-one-fit-1-creatina-star-nutrition-doypack-wmd4j`) | Proteína × Proteína 2 × Creatina | 5 × 5 × 2 = 50 |
| 2x Proteína Body Advance + Creatina ENA (`2-proteinas-body-advance-1-creatina-ena-1b76s`) | Proteína × Proteína 2 × Creatina | 4 × 4 × 3 = 48 |
| 2x Proteína Body Advance + Creatina Star (`2-proteinas-body-advance-1-creatina-star-nutrition-doypack-1uhlp`) | Proteína × Proteína 2 × Creatina | 4 × 4 × 2 = 32 |
| Proteína ENA + Creatina ENA (`combo-proteina-creatina-ena`) | Proteína × Creatina | 3 × 3 = 9 |
| ENA Truemade + Creatina ENA (`combo-ena-truemade-whey-2lb-creatina-monohidrato-300g`) | Proteína × Creatina | 5 × 3 = 15 |

Total: 254 variantes. Otros combos con 2 proteínas sin creatina con sabor (2x Body Advance, 2x ENA, One Fit 2x Proteína,
One Fit 2x Proteína + 2x Creatina) también pueden llevar "Proteína" × "Proteína 2".

Ojo (10/12/2026): la creatina ENA suelta tiene 1 unidad (Naranja) y los 4 combos que la llevan figuran con stock 2 a 5.
La ficha del borrador (`ipanema/src/ficha.js`) hoy pinta solo el primer grupo de variantes: adaptarla a 2-3 selectores.
