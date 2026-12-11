#!/usr/bin/env python3
"""Datos de la tanda 2 de descripciones (49 productos: combos + simples). Genera tanda-2.json.
Cada dato sale de la ficha del producto suelto en la tienda o de lo que se lee en el envase de la foto."""
import json, os

# componente: (nombre en tarjeta, texto de tarjeta, paso de uso, línea "qué incluye", dato corto, etiqueta dato)
C = {
 'ena_whey2': ('ENA 100% Whey 2 lb', 'Proteína de suero concentrada: 20 g de proteína y 4,5 g de BCAA por porción.',
               '<b>Proteína:</b> 1 medida en 200 ml de agua o leche descremada fría, en el desayuno, la merienda o después de entrenar.',
               'ENA 100% Whey Protein 2 lb — elegís el sabor', '2 lb', 'ENA Whey'),
 'gold_whey2': ('Gold 100% Whey Protein 2 lb', 'Blend concentrado + hidrolizado + aislado: 28 g de proteína, 5,9 g de BCAA y 4,6 g de glutamina por servicio.',
                '<b>Proteína:</b> 1 scoop (35 g) en 200 ml de agua o leche descremada, ideal después de entrenar.',
                'Gold Nutrition 100% Whey Protein 2 lb — elegís el sabor', '28 g', 'Proteína / servicio'),
 'onefit_whey': ('One Fit Classic Whey Protein 907 g', '24 g de proteína por porción, con BCAA y glutamina. Instantánea, se mezcla fácil.',
                 '<b>Proteína:</b> 1 scoop (40 g) en 200 ml de agua o leche, ideal después de entrenar.',
                 'One Fit Classic Whey Protein 907 g (2 lb) — elegís el sabor', '907 g', 'Proteína One Fit'),
 'body_whey': ('Body Advance Whey Protein 2 lb', 'Proteína de suero práctica y económica para completar tu proteína del día.',
               '<b>Proteína:</b> 1 medida en 200 ml de agua o leche descremada, ideal después de entrenar.',
               'Body Advance Whey Protein 2 lb (910 g) — elegís el sabor', '2 lb', 'Body Advance'),
 'just_whey': ('Star Just Whey 2 lb', 'Ultraconcentrado de suero grass fed: 25 g de proteína por porción, 30 servicios.',
               '<b>Proteína:</b> 1 medida (30 g) en 200 ml de agua o leche descremada.',
               'Star Nutrition Just Whey 2 lb (908 g)', '25 g', 'Proteína / porción'),
 'just_plant': ('Star Just Plant 2 lb', 'Proteína 100% vegetal de arveja y arroz: 24 g por porción, sin lactosa.',
                '<b>Proteína vegetal:</b> 1 medida (30 g) en 200-250 ml de agua o bebida vegetal.',
                'Star Nutrition Just Plant 2 lb (908 g) — elegís el sabor', '24 g', 'Proteína vegetal'),
 'star_whey2': ('Star Whey Protein 2 lb', 'Proteína de suero microfiltrada, 30 servicios (908 g).',
                '<b>Proteína:</b> 1 medida en 200 ml de agua o leche, ideal después de entrenar.',
                'Star Nutrition Whey Protein 2 lb (908 g), bolsa — elegís el sabor', '2 lb', 'Whey Protein'),
 'cre_star': ('Creatina Star Nutrition 300 g', 'Creatina monohidrato pura y sin sabor. Mejora el rendimiento en alta intensidad.',
              '<b>Creatina:</b> 3 a 5 g por día en agua, jugo o tu batido. Todos los días, entrenes o no.',
              'Creatina Monohidrato Star Nutrition 300 g, doypack', '300 g', 'Creatina Star'),
 'cre_ena': ('Creatina ENA 300 g', 'Creatina monohidrato micronizada, pura y sin sabor: 5 g por toma, 60 tomas.',
             '<b>Creatina:</b> 3 a 5 g por día en agua, jugo o tu batido. Todos los días, entrenes o no.',
             'Creatina Monohidrato ENA 300 g, doypack', '300 g', 'Creatina ENA'),
 'cre_gold': ('Creatina Gold Nutrition 300 g', 'Creatina monohidrato pura y sin sabor. Mejora el rendimiento en alta intensidad.',
              '<b>Creatina:</b> 3 a 5 g por día en agua, jugo o tu batido. Todos los días, entrenes o no.',
              'Creatina Monohidrato Gold Nutrition 300 g, doypack', '300 g', 'Creatina Gold'),
 'cre_onefit': ('Creatina One Fit 200 g', 'Creatina monohidrato micronizada, sin sabor: se disuelve fácil.',
                '<b>Creatina:</b> 3 a 5 g por día en agua, jugo o tu batido. Todos los días, entrenes o no.',
                'Creatina One Fit 200 g, pote', '200 g', 'Creatina One Fit'),
 'cre_on': ('Creatina Optimum Nutrition 300 g', 'Creatina monohidrato micronizada de una marca líder mundial, sin sabor.',
            '<b>Creatina:</b> 3 a 5 g por día en agua o jugo. Todos los días, entrenes o no.',
            'Creatina Monohidrato Optimum Nutrition 300 g', '300 g', 'Creatina ON'),
 'col_star': ('Colágeno Hidrolizado Star 210 g', 'Colágeno de alta absorción para articulaciones, piel, pelo y uñas.',
              '<b>Colágeno:</b> 1 porción por día en agua o tu bebida. Sostené el consumo.',
              'Colágeno Hidrolizado Star Nutrition 210 g', '210 g', 'Colágeno'),
 'col_sport': ('Collagen Sport Star 360 g', 'Colágeno hidrolizado con magnesio, cúrcuma y ácido hialurónico, pensado para deportistas.',
               '<b>Colágeno Sport:</b> 1 porción por día disuelta en agua.',
               'Collagen Sport Star Nutrition 360 g', '360 g', 'Collagen Sport'),
 'col_plus': ('Collagen Plus Star 360 g', 'Colágeno hidrolizado de alta absorción para articulaciones, piel, pelo y uñas.',
              '<b>Colágeno Plus:</b> 1 porción por día disuelta en agua o tu bebida.',
              'Collagen Plus Star Nutrition 360 g', '360 g', 'Collagen Plus'),
 'col_ena': ('ENA Truemade Pure Collagen 345 g', 'Colágeno hidrolizado de la línea Truemade de ENA, para tu toma diaria.',
             '<b>Colágeno:</b> 1 porción por día en agua o tu bebida.',
             'ENA Truemade Pure Collagen 345 g', '345 g', 'Colágeno ENA'),
 'vitc': ('Vitamina C Star · 60 cápsulas', 'Antioxidante que acompaña las defensas y es necesaria para formar colágeno.',
          '<b>Vitamina C:</b> la porción indicada en el envase, con agua, todos los días.',
          'Vitamina C Star Nutrition, 60 cápsulas', '60 caps', 'Vitamina C'),
 'mag_star': ('Citrato de Magnesio Star · 60 cápsulas', 'Magnesio en forma de citrato: acompaña la función muscular y el descanso.',
              '<b>Magnesio:</b> la porción indicada con agua, ideal a la noche.',
              'Citrato de Magnesio Star Nutrition, 60 cápsulas', '60 caps', 'Magnesio'),
 'mag_gly': ('Magnesio Glicinato Gold · 60 cápsulas', 'Magnesio en forma de glicinato, de buena absorción. Ideal para la noche.',
             '<b>Magnesio glicinato:</b> la porción indicada con agua, a la noche.',
             'Magnesium Glycinate Gold Nutrition, 60 cápsulas', '60 caps', 'Glicinato'),
 'mag_onefit': ('Citrato de Magnesio One Fit 150 g', 'En polvo: 300 mg de magnesio por porción de 2,5 g, 60 servicios.',
                '<b>Magnesio:</b> 1 porción (2,5 g) en agua, preferentemente a la noche.',
                'Citrato de Magnesio One Fit 150 g (60 servicios)', '150 g', 'Magnesio One Fit'),
 'omega_gold': ('Omega 3 Gold · 30 cápsulas', 'Aceite de pescado con EPA y DHA, ácidos grasos esenciales que el cuerpo no produce.',
                '<b>Omega 3:</b> las cápsulas indicadas con una comida.',
                'Omega 3 Fish Oil Gold Nutrition, 30 cápsulas', '30 caps', 'Omega 3'),
 'multi_ena': ('Multivitamínico ENA · 60 comprimidos', 'Vitaminas y minerales para cubrir lo que la dieta a veces no alcanza.',
               '<b>Multivitamínico:</b> la porción indicada con el desayuno.',
               'Multivitamínico ENA, 60 comprimidos', '60', 'Multivitamínico'),
 'shaker_gold': ('Shaker Gold con compartimento', 'Mezcla sin grumos y tiene un compartimento para llevar tu polvo aparte.',
                 '<b>Shaker:</b> cargá la porción y el agua, cerrá y agitá unos segundos.',
                 'Shaker Gold Nutrition con compartimento', '1', 'Shaker'),
 'prewar': ('ENA Pre War 400 g', 'Pre-entreno con 200 mg de cafeína y 3 g de creatina por toma.',
            '<b>Pre War:</b> 1 porción en agua fría antes de entrenar. No superar la dosis indicada.',
            'ENA Pre War 400 g', '400 g', 'Pre War'),
 'beta': ('Beta Alanina Star 300 g', 'Ayuda a retrasar la fatiga en series largas y esfuerzos intensos.',
          '<b>Beta alanina:</b> la porción indicada con agua, a diario. Puede dar un leve hormigueo, es normal.',
          'Beta Alanina Star Nutrition 300 g', '300 g', 'Beta alanina'),
 'gel': ('ENA Enargy Gel', 'Carbohidratos de rápida absorción en sobre individual, para running, ciclismo o trail.',
         '<b>Geles:</b> 1 gel antes o durante el ejercicio, con agua. Repetí según la duración.',
         'ENA Enargy Gel', '12', 'Geles por caja'),
 'carbo': ('ENA Carbo Energy 540 g', 'Carbohidratos de rápida asimilación para reponer energía después de entrenar.',
           '<b>Carbo Energy:</b> la porción indicada en agua, después de entrenar.',
           'ENA Carbo Energy 540 g', '540 g', 'Carbo Energy'),
 'electro_gold': ('Electrolitos Gold', 'Reponen sodio, potasio y magnesio que perdés con el sudor.',
                  '<b>Electrolitos:</b> la porción indicada en agua, durante o después de entrenar.',
                  'Electrolytes Gold Nutrition', '+ sales', 'Electrolitos'),
 'granger': ('Pancakes Proteicos Granger', 'Mezcla para pancakes hecha con avena y clara de huevo, sin gluten, con 15 g de proteína por porción.',
             '<b>Pancakes:</b> prepará la mezcla siguiendo las indicaciones del envase y cocinalos en sartén.',
             'Pancakes Proteicos Granger', '15 g', 'Proteína / porción'),
}

def combo(marca, titulo, intro, partes, datos=None, extra=None, leche=True, sin_legal_suple=False):
    """partes: lista de (clave, cantidad)"""
    ben = []; pasos = []; inc = []; vistos = set()
    for k, n in partes:
        nom, txt, uso, linea, dv, dl = C[k]
        ben.append([('%dx ' % n if n > 1 else '') + nom, txt])
        if uso not in vistos: pasos.append(uso); vistos.add(uso)
        inc.append('%d %s.' % (n, linea))
    ben.append(['Todo junto, mejor precio', 'Te llega todo en un mismo envío y pagás menos que comprando cada uno.'])
    if not datos:
        datos = [[('%d x ' % n if n > 1 else '') + C[k][4], C[k][5]] for k, n in partes][:3]
        datos.append([str(sum(n for _, n in partes)), 'Productos'])
    inc.append('Productos 100% originales, sellados y con vencimiento vigente.')
    d = {'marca': marca, 'titulo': 'Combo', 'titulo_dorado': titulo, 'intro': intro, 'datos': datos,
         't_beneficios': 'Qué trae el combo', 'beneficios': ben[:6], 't_pasos': 'Cómo se toma', 'pasos': pasos[:4],
         't_aporta': 'Qué incluye', 'aporta': inc}
    if leche: d['aviso_extra'] = 'Contiene derivados de leche.'
    if extra: d.update(extra)
    return d

D = {}
# ---------- combos ----------
D['359801881'] = combo('ENA + Gold Nutrition', 'Maratón', 'Para <b>entrenamientos largos y carreras</b>: geles para la energía en el momento, carbohidratos para recargar y electrolitos para la hidratación.',
                       [('gel', 3), ('carbo', 1), ('electro_gold', 1)], datos=[['3 cajas', 'Enargy Gel'], ['540 g', 'Carbo Energy'], ['+ sales', 'Electrolitos'], ['5', 'Productos']], leche=False)
D['359801881']['aporta'][0] = '3 cajas de ENA Enargy Gel (12 geles cada una).'
D['359801881']['beneficios'][0][0] = '3x ENA Enargy Gel · caja de 12'
D['359801876'] = combo('ENA + Gold Nutrition', 'Masa muscular', 'La base para ganar músculo: <b>proteína ENA 100% Whey</b> para la recuperación y <b>creatina Gold</b> para la fuerza.',
                       [('ena_whey2', 1), ('cre_gold', 1)])
D['359801884'] = combo('Star Nutrition + Gold Nutrition', 'Articulaciones de acero', '<b>Colágeno hidrolizado</b> para cuidar las articulaciones y <b>dos tipos de magnesio</b> (citrato y glicinato) para acompañar la función muscular y el descanso.',
                       [('col_star', 1), ('mag_star', 1), ('mag_gly', 1)], leche=False)
D['359801886'] = combo('ENA + Star Nutrition', 'Bestia', 'Para entrenar al máximo: <b>pre-entreno</b> para la energía y el foco, <b>beta alanina</b> para aguantar más series y <b>creatina</b> para la fuerza.',
                       [('prewar', 1), ('beta', 1), ('cre_star', 1)], leche=False,
                       extra={'aviso_extra': 'El Pre War contiene cafeína: no recomendado para personas sensibles a la cafeína.'})
D['359801893'] = combo('ENA', 'Dúo Proteico ENA', '<b>Dos ENA 100% Whey de 2 lb</b>: tu proteína de todos los días asegurada por más tiempo y a mejor precio.',
                       [('ena_whey2', 2)], datos=[['2 x 2 lb', 'ENA 100% Whey'], ['20 g', 'Proteína / porción'], ['4,5 g', 'BCAA'], ['2', 'Productos']])
D['359801889'] = combo('Gold + ENA + Star Nutrition', 'Escudo diario', 'Tres básicos para el día a día: <b>Omega 3</b>, <b>multivitamínico</b> y <b>vitamina C</b>, para acompañar tu alimentación y tus defensas.',
                       [('omega_gold', 1), ('multi_ena', 1), ('vitc', 1)], leche=False)
D['359801897'] = combo('Star Nutrition', 'Dúo Colágeno', '<b>Dos colágenos hidrolizados Star</b> para sostener la toma diaria por más tiempo, a mejor precio.',
                       [('col_star', 2)], datos=[['2 x 210 g', 'Colágeno'], ['Star', 'Nutrition'], ['Hidrolizado', 'Alta absorción'], ['2', 'Productos']], leche=False)
D['359801905'] = combo('Star Nutrition', 'Piel firme Sport', '<b>Collagen Sport</b> con magnesio, cúrcuma y ácido hialurónico, más <b>vitamina C</b>, que es necesaria para formar colágeno.',
                       [('col_sport', 1), ('vitc', 1)], leche=False)
D['359801903'] = combo('Star Nutrition + One Fit', 'Plant Power', 'Para quienes comen vegano o no toleran la lactosa: <b>proteína 100% vegetal</b> + <b>creatina</b> para la fuerza.',
                       [('just_plant', 1), ('cre_onefit', 1)], leche=False)
D['359801909'] = combo('Star Nutrition', 'Piel firme Plus', '<b>Collagen Plus</b> + <b>vitamina C</b>, que es necesaria para formar colágeno. Para cuidar articulaciones, piel, pelo y uñas.',
                       [('col_plus', 1), ('vitc', 1)], leche=False)
D['359801900'] = combo('Star Nutrition', 'Piel firme', '<b>Colágeno hidrolizado Star</b> + <b>vitamina C</b>, que es necesaria para formar colágeno. Para cuidar articulaciones, piel, pelo y uñas.',
                       [('col_star', 1), ('vitc', 1)], leche=False)
D['359801919'] = combo('Star + Gold + ENA', 'Bienestar total', 'Todo para tu bienestar diario: <b>magnesio</b>, <b>Omega 3</b>, <b>multivitamínico</b> y un <b>shaker Gold</b> de regalo dentro del combo.',
                       [('mag_star', 1), ('omega_gold', 1), ('multi_ena', 1), ('shaker_gold', 1)], leche=False)
D['359801914'] = combo('ENA', 'Dúo ENA', 'La dupla clásica, toda de ENA: <b>100% Whey</b> para la recuperación y <b>creatina micronizada</b> para la fuerza.',
                       [('ena_whey2', 1), ('cre_ena', 1)])
D['359801910'] = combo('ENA + Star Nutrition', 'Piel firme by ENA', '<b>ENA Pure Collagen</b> + <b>vitamina C</b>, que es necesaria para formar colágeno. Para cuidar articulaciones, piel, pelo y uñas.',
                       [('col_ena', 1), ('vitc', 1)], leche=False)
D['359801916'] = combo('Gold Nutrition', 'Arranque', 'Para empezar con todo: <b>Gold 100% Whey</b> y su <b>shaker con compartimento</b> para llevarla a donde vayas.',
                       [('gold_whey2', 1), ('shaker_gold', 1)])
D['359801922'] = combo('Body Advance + One Fit', 'Fuerza', '<b>Proteína Body Advance</b> para completar tu proteína diaria + <b>creatina One Fit</b> para la fuerza, a un precio accesible.',
                       [('body_whey', 1), ('cre_onefit', 1)])
D['359801926'] = combo('Star Nutrition + Optimum Nutrition', 'Fuerza premium', '<b>Just Whey</b>, ultraconcentrado grass fed de Star, + <b>creatina Optimum Nutrition</b>, una de las marcas de referencia en el mundo.',
                       [('just_whey', 1), ('cre_on', 1)])
D['364184314'] = combo('Star Nutrition', 'Whey + Creatina', '<b>Dos productos separados</b>: una bolsa de <b>Whey Protein 2 lb</b> y una de <b>creatina monohidrato 300 g</b>. Cada uno se toma por su lado. (Si buscás todo mezclado en una sola bolsa, mirá el Creatine &amp; Whey todo en uno.)',
                       [('star_whey2', 1), ('cre_star', 1)])
D['364184314']['intro'] = D['364184314']['intro'].replace('&amp;', '&')
D['365361497'] = combo('One Fit', 'Proteína + Magnesio', '<b>Classic Whey One Fit</b> para la recuperación + <b>citrato de magnesio</b> para la función muscular y el descanso.',
                       [('onefit_whey', 1), ('mag_onefit', 1)])
D['365361510'] = combo('One Fit', '2 Proteínas', '<b>Dos Classic Whey One Fit de 907 g</b>: tu proteína asegurada por más tiempo y a mejor precio. Podés elegir el sabor.',
                       [('onefit_whey', 2)], datos=[['2 x 907 g', 'Classic Whey'], ['24 g', 'Proteína / porción'], ['BCAA', '+ Glutamina'], ['2', 'Productos']])
D['365361503'] = combo('One Fit', 'Proteína + Creatina', 'La base para entrenar, toda de One Fit: <b>Classic Whey</b> para la recuperación y <b>creatina micronizada</b> para la fuerza.',
                       [('onefit_whey', 1), ('cre_onefit', 1)])
D['365361520'] = combo('One Fit', 'Proteína + Creatina + Magnesio', 'El trío completo de One Fit: <b>proteína</b> para recuperarte, <b>creatina</b> para la fuerza y <b>magnesio</b> para la función muscular y el descanso.',
                       [('onefit_whey', 1), ('cre_onefit', 1), ('mag_onefit', 1)])
D['365361513'] = combo('One Fit', '2 Proteínas + 2 Creatinas', 'Para tener stock para rato: <b>dos Classic Whey</b> y <b>dos creatinas</b> One Fit, a mejor precio que sueltas.',
                       [('onefit_whey', 2), ('cre_onefit', 2)])
D['365361526'] = combo('One Fit', 'Creatina + Magnesio', '<b>Creatina micronizada</b> para la fuerza + <b>citrato de magnesio</b> para la función muscular y el descanso.',
                       [('cre_onefit', 1), ('mag_onefit', 1)], leche=False)
D['365361527'] = combo('One Fit', 'Proteína + 2 Creatinas', '<b>Una Classic Whey</b> y <b>dos creatinas</b> One Fit: la creatina se toma todos los días, así no te quedás sin.',
                       [('onefit_whey', 1), ('cre_onefit', 2)])
D['370982512'] = combo('ENA', '2x Creatina ENA', '<b>Dos creatinas ENA micronizadas de 300 g</b>: 120 tomas en total, stock para varios meses y a mejor precio que llevando una.',
                       [('cre_ena', 2)], datos=[['2 x 300 g', 'Creatina ENA'], ['120', 'Tomas en total'], ['5 g', 'Por toma'], ['Sin sabor', 'Se disuelve']], leche=False)
D['357209801'] = combo('One Fit + Star Nutrition', 'Proteína + Creatina', '<b>Classic Whey One Fit</b> para la recuperación + <b>creatina Star Nutrition 300 g</b> para la fuerza.',
                       [('onefit_whey', 1), ('cre_star', 1)])
D['357209795'] = combo('One Fit + ENA', 'Proteína + Creatina', '<b>Classic Whey One Fit</b> para la recuperación + <b>creatina ENA 300 g</b> micronizada para la fuerza.',
                       [('onefit_whey', 1), ('cre_ena', 1)])
D['357209807'] = combo('Granger', '2x Pancakes', '<b>Dos mezclas de pancakes proteicos Granger</b> (un sabor de cada): desayunos y meriendas ricos, con proteína y sin gluten.',
                       [('granger', 2)], datos=[['2', 'Mezclas'], ['15 g', 'Proteína / porción'], ['Sin gluten', 'Según envase'], ['Avena', '+ clara de huevo']], leche=False,
                       extra={'aviso_extra': 'Contiene huevo.'})
D['357209807']['aporta'][0] = '2 Pancakes Proteicos Granger (un sabor de cada uno).'
D['357209809'] = combo('One Fit + ENA', '2 Proteínas + Creatina', '<b>Dos Classic Whey One Fit</b> + <b>creatina ENA 300 g</b>: proteína para rato y creatina para la fuerza.',
                       [('onefit_whey', 2), ('cre_ena', 1)])
D['357209819'] = combo('Body Advance', '2 Proteínas', '<b>Dos Body Advance Whey de 2 lb</b>: tu proteína del día asegurada por más tiempo.',
                       [('body_whey', 2)], datos=[['2 x 2 lb', 'Body Advance'], ['910 g', 'Cada pote'], ['Whey', 'Proteína de suero'], ['2', 'Productos']])
D['357209839'] = combo('Star Nutrition', '3x Creatina Star', '<b>Tres creatinas Star Nutrition de 300 g</b>: 180 tomas en total, stock para muchos meses.',
                       [('cre_star', 3)], datos=[['3 x 300 g', 'Creatina Star'], ['180', 'Tomas en total'], ['5 g', 'Por toma'], ['Sin sabor', 'Se disuelve']], leche=False)
D['357209831'] = combo('Body Advance + Star Nutrition', '2 Proteínas + Creatina', '<b>Dos Body Advance Whey</b> + <b>creatina Star Nutrition 300 g</b>: proteína para rato y creatina para la fuerza.',
                       [('body_whey', 2), ('cre_star', 1)])
D['357209824'] = combo('Body Advance + ENA', '2 Proteínas + Creatina', '<b>Dos Body Advance Whey</b> + <b>creatina ENA 300 g</b>: proteína para rato y creatina para la fuerza.',
                       [('body_whey', 2), ('cre_ena', 1)])
D['357209837'] = combo('One Fit', '3x Creatina One Fit', '<b>Tres creatinas One Fit de 200 g</b>: la creatina se toma todos los días, así tenés para varios meses.',
                       [('cre_onefit', 3)], datos=[['3 x 200 g', 'Creatina One Fit'], ['120', 'Tomas en total'], ['5 g', 'Por toma'], ['Sin sabor', 'Se disuelve']], leche=False)

# ---------- productos sueltos ----------
def suelto(marca, t, td, intro, datos, ben, pasos, aporta, extra=None):
    d = {'marca': marca, 'titulo': t, 'titulo_dorado': td, 'intro': intro, 'datos': datos, 'beneficios': ben, 'pasos': pasos, 'aporta': aporta}
    if extra: d['aviso_extra'] = extra
    return d

D['359801872'] = suelto('Optimum Nutrition', 'Creatina', '300 g', 'Creatina <b>monohidrato micronizada</b> de Optimum Nutrition, una de las marcas de referencia en calidad y pureza. Sin aditivos ni rellenos.',
    [['300 g', 'Contenido'], ['3-5 g', 'Por toma'], ['Micronizada', 'Tipo'], ['Sin sabor', 'Se disuelve']],
    [['Fuerza y potencia', 'Mejora el rendimiento en entrenamientos intensos.'], ['Volumen muscular', 'Favorece el volumen y la recuperación.'],
     ['Marca líder', 'Calidad premium reconocida en todo el mundo.'], ['Pura', 'Sin aditivos: se suma a cualquier bebida.']],
    ['Tomá <b>3 a 5 g</b> por día en agua o jugo.', 'Tomala todos los días, entrenes o no.', 'La constancia es lo que da resultados.'],
    ['Creatina monohidrato micronizada.', '3 a 5 g por toma diaria.', '300 g.'])
D['360581506'] = suelto('ENA', 'ENA Protein', '12 sobres', 'Proteína en <b>sobres individuales</b>: la dosis justa sin balanza ni medidor, para llevar al gimnasio, la oficina o de viaje.',
    [['12', 'Sobres'], ['20 g', 'Proteína / sobre'], ['1', 'Porción por sobre'], ['99', 'Calorías']],
    [['Recuperación', 'Aporte proteico para recuperar y mantener el músculo.'], ['Dosis justa', 'Cada sobre es una porción: abrís y listo.'],
     ['Para llevar', 'Ideal para la mochila, la oficina o el viaje.'], ['Cualquier momento', 'Post-entreno o como colación.']],
    ['Disolvé <b>1 sobre</b> en agua o leche fría.', 'Agitá bien y tomá.', 'Ideal después de entrenar o como colación proteica.'],
    ['20 g de proteína por sobre.', 'Caja con 12 sobres individuales.', 'Sabor chocolate.'], 'Contiene derivados de leche.')
D['360581510'] = suelto('ENA', 'Creatina', '+ Magnesio', 'Creatina monohidrato y magnesio en una sola fórmula: la <b>creatina</b> para la fuerza y el <b>magnesio</b> para acompañar la función muscular.',
    [['30', 'Servicios'], ['Creatina', 'Monohidrato'], ['+ Magnesio', 'Misma toma'], ['1 por día', 'Toma']],
    [['Fuerza y potencia', 'Creatina para rendir en entrenamientos intensos.'], ['Función muscular', 'El magnesio contribuye a la función muscular normal.'],
     ['Menos cansancio', 'El magnesio ayuda a reducir el cansancio.'], ['2 en 1', 'Dos suplementos en una sola toma.']],
    ['Mezclá <b>1 servicio</b> en agua o tu bebida preferida.', 'Tomalo 1 vez por día, antes o después de entrenar.', 'Constancia diaria, entrenes o no.'],
    ['Creatina monohidrato + magnesio en una sola fórmula.', '1 servicio por día.', '30 servicios.'])
D['360581517'] = suelto('ENA', 'Cúrcuma', '+ Jengibre', 'Fórmula natural con <b>cúrcuma</b> y <b>jengibre</b>, con pimienta negra y vitamina C. Dos raíces con acción antioxidante.',
    [['60', 'Cápsulas'], ['Cúrcuma', '+ Jengibre'], ['+ Pimienta', 'Negra'], ['+ Vit C', 'Antioxidante']],
    [['Antioxidante', 'La cúrcuma es reconocida por su acción antioxidante.'], ['Digestión', 'El jengibre se usa tradicionalmente como apoyo digestivo.'],
     ['Bienestar general', 'Para acompañar el bienestar articular y general.'], ['Natural', 'Extractos de raíces en cápsulas.']],
    ['Tomá las cápsulas con agua.', 'Seguí la porción indicada en el envase o por tu profesional de salud.', 'Consumí a diario.'],
    ['Extractos de cúrcuma y jengibre.', 'Con pimienta negra y vitamina C.', '60 cápsulas.'])
D['360581522'] = suelto('ENA', 'Melena', 'de León', 'Con extracto de hongo <b>Melena de León</b> (Hericium erinaceus) y <b>vitamina B12</b>. Pensado para acompañar el foco y el rendimiento mental.',
    [['60', 'Cápsulas'], ['1.000 mg', 'Melena de León'], ['2,4 mcg', 'Vitamina B12'], ['100%', 'IDR de B12']],
    [['Foco', 'Para acompañar la concentración en días de mucha exigencia.'], ['Sistema nervioso', 'La B12 contribuye a su funcionamiento normal.'],
     ['Menos cansancio', 'La B12 ayuda a reducir el cansancio.'], ['Natural', 'Extracto del cuerpo fructífero del hongo.']],
    ['Tomá la porción indicada en el envase con agua.', 'Consumí a diario.', 'Acompañá con una alimentación variada.'],
    ['1.000 mg de extracto seco de Melena de León por porción.', '2,4 mcg de vitamina B12 (100% de la IDR).', '60 cápsulas.'])
D['360581514'] = suelto('ENA', 'Creatina', '+ Colágeno', 'Creatina monohidrato y <b>colágeno hidrolizado</b> con vitamina C: fuerza por un lado y cuidado de articulaciones y tendones por el otro.',
    [['30', 'Servicios'], ['5 g', 'Creatina'], ['5 g', 'Colágeno'], ['60 mg', 'Vitamina C']],
    [['Fuerza', 'Creatina para fuerza, potencia y volumen.'], ['Articulaciones', 'Colágeno para articulaciones, tendones y tejido conectivo.'],
     ['Con vitamina C', 'Necesaria para formar colágeno.'], ['2 en 1', 'Ideal para entrenamientos de fuerza e impacto.']],
    ['Disolvé <b>1 servicio</b> en agua.', 'Tomalo 1 vez por día.', 'Constancia diaria para mejores resultados.'],
    ['5 g de creatina monohidrato por servicio.', '5 g de colágeno + 60 mg de vitamina C.', '30 servicios.'])
D['360581532'] = suelto('ENA', 'Electrolitos', '15 sobres', 'Electrolitos en <b>sobres prácticos</b> para reponer las sales que perdés al transpirar: entrenamientos largos, días de calor o cuando necesites hidratarte mejor.',
    [['15', 'Sobres'], ['700 mg', 'Electrolitos'], ['78 mg', 'Magnesio'], ['1 sobre', 'Por toma']],
    [['Hidratación', 'Repone sodio, potasio y magnesio perdidos por el sudor.'], ['Mejor que solo agua', 'Hidratación más eficiente en esfuerzos largos.'],
     ['Práctico', 'Un sobre por toma, fácil de llevar.'], ['Días de calor', 'Ideal para entrenar con temperatura alta.']],
    ['Disolvé <b>1 sobre</b> en agua, según indica el envase.', 'Tomalo durante o después de la actividad.', 'Sumalo en días de calor o mucha transpiración.'],
    ['Electrolitos con sodio, potasio y magnesio.', '700 mg de electrolitos y 78 mg de magnesio por sobre.', 'Caja con 15 sobres.'])
D['360791451'] = suelto('Star Nutrition', 'Whey Isolate', '2 lb', 'La proteína premium de Star: <b>100% aislada</b>, con más proteína y menos grasas y carbohidratos por porción. <b>0% azúcar</b>.',
    [['27 g', 'Proteína / porción'], ['30', 'Servicios'], ['0%', 'Azúcar'], ['Sin lactosa', 'Isolate']],
    [['Más pura', '100% aislado de suero: más proteína por porción.'], ['Liviana', 'Menos grasas y carbohidratos que una concentrada.'],
     ['Rápida absorción', 'Ideal para después de entrenar.'], ['Sin azúcar', 'Para cuidar lo que sumás a tu dieta.']],
    ['Mezclá <b>1 medida</b> en 200 ml de agua o leche descremada.', 'Agitá y tomá.', 'Ideal después de entrenar.'],
    ['27 g de proteína aislada por porción.', '0% azúcar · libre de lactosa.', '2 lb · 30 servicios.'], 'Contiene derivados de leche.')
D['360791444'] = suelto('ENA', '100% Whey', '1.2 lb', 'Proteína de suero concentrada para tu día a día: sumala al desayuno, la merienda o al post-entreno. El tamaño ideal para <b>empezar</b>.',
    [['1.2 lb', 'Contenido'], ['20 g', 'Proteína / porción'], ['4,5 g', 'BCAA'], ['200 ml', 'Por medida']],
    [['Proteína de calidad', 'Para la recuperación y el mantenimiento muscular.'], ['Rica en BCAA', '4,5 g de aminoácidos ramificados por porción.'],
     ['Para todos', 'Para complementar la alimentación diaria.'], ['Se disuelve fácil', 'En agua o leche, en segundos.']],
    ['Mezclá <b>1 medida</b> en 200 ml de agua o leche descremada fría.', 'Agitá unos segundos y tomá.', 'Ideal en el desayuno, la merienda o después de entrenar.'],
    ['20 g de proteína por porción.', '4,5 g de BCAA.', '1.2 lb (544 g).'], 'Contiene derivados de leche.')
D['365361493'] = suelto('One Fit', 'Citrato de', 'Magnesio', 'Magnesio en forma de <b>citrato</b>, de buena absorción. Participa en la función muscular, el sistema nervioso, la energía y el descanso.',
    [['150 g', 'Contenido'], ['300 mg', 'Magnesio'], ['2,5 g', 'Porción'], ['60', 'Servicios']],
    [['Músculos', 'Contribuye a la función muscular normal.'], ['Menos cansancio', 'Ayuda a reducir el cansancio y la fatiga.'],
     ['Descanso', 'Acompaña el sistema nervioso y un buen descanso.'], ['Citrato', 'Una forma de magnesio de buena absorción.']],
    ['Disolvé <b>1 porción (2,5 g)</b> en agua.', 'Ideal a la noche.', 'Consumí a diario.'],
    ['300 mg de magnesio por porción.', 'Citrato de magnesio en polvo.', '150 g · 60 servicios.'])
D['365361492'] = suelto('One Fit', 'Creatina', '500 g', 'Creatina <b>monohidrato micronizada</b>, el suplemento deportivo más estudiado. El formato de <b>500 g</b> rinde 100 tomas.',
    [['500 g', 'Contenido'], ['5 g', 'Por toma'], ['100', 'Tomas'], ['Sin sabor', 'Micronizada']],
    [['Fuerza y potencia', 'Mejora el rendimiento en esfuerzos cortos e intensos.'], ['Volumen muscular', 'Favorece el volumen y la recuperación.'],
     ['Rinde un montón', '100 tomas: stock para varios meses.'], ['Micronizada', 'Se disuelve mejor.']],
    ['Tomá <b>3 a 5 g</b> por día, en cualquier momento.', 'En agua, jugo o tu batido.', 'La constancia diaria es lo que da resultados.'],
    ['Creatina monohidrato micronizada.', '5 g por toma.', '500 g · 100 tomas.'])
D['365361494'] = suelto('One Fit', 'Omega 3', '30 caps', 'Aceite de pescado con <b>EPA y DHA</b>, ácidos grasos esenciales que el cuerpo no produce y la dieta muchas veces no cubre.',
    [['30', 'Cápsulas'], ['EPA + DHA', 'Omega 3'], ['1 por día', 'Toma'], ['1 mes', 'Rinde']],
    [['Corazón', 'Acompaña la salud cardiovascular.'], ['Cerebro y vista', 'El DHA contribuye a la función cerebral y visual.'],
     ['Articulaciones', 'Para acompañar el bienestar articular.'], ['Esenciales', 'Grasas buenas que el cuerpo no fabrica.']],
    ['Tomá <b>1 cápsula por día</b>.', 'Con una comida principal.', 'Un frasco rinde 1 mes.'],
    ['Ácidos grasos Omega 3: EPA y DHA.', 'Aceite de pescado.', '30 cápsulas.'])
D['365958980'] = suelto('Star Nutrition', 'Creatine & Whey', 'Todo en uno', '<b>Proteína y creatina mezcladas en una sola bolsa</b>: una sola medida y ya tomaste las dos. Para simplificar tu suplementación.',
    [['910 g', 'Contenido'], ['25 g', 'Proteína / porción'], ['5 g', 'Creatina / porción'], ['26', 'Servicios']],
    [['Todo en uno', 'Una sola bolsa y una sola toma: proteína + creatina juntas.'], ['Recuperación', 'Proteína de suero microfiltrada para el músculo.'],
     ['Fuerza', 'Creatina monohidrato en cada porción.'], ['Post-entreno', 'Ideal para después de entrenar.']],
    ['Mezclá <b>1 medida</b> en agua o leche.', 'Agitá y tomá, ideal después de entrenar.', 'Tomalo todos los días para sumar la creatina diaria.'],
    ['25 g de proteína + 5 g de creatina por porción.', 'Una sola bolsa de 910 g (26 servicios).', 'No es un combo: es un solo producto con todo mezclado.'], 'Contiene derivados de leche.')
D['369192024'] = suelto('Body Advance', 'Whey Protein', '2 lb', 'Proteína de suero en <b>doypack</b> para tu recuperación diaria: proteína de calidad de forma práctica y económica.',
    [['910 g', 'Contenido'], ['Whey', 'Concentrado'], ['BCAA', '+ Glutamina'], ['Doypack', 'Formato']],
    [['Aporte proteico', 'Para completar tu proteína del día.'], ['Recuperación', 'Acompaña el desarrollo muscular.'],
     ['Práctica', 'Se prepara en segundos.'], ['Buen valor', 'Opción económica para el día a día.']],
    ['Disolvé <b>1 medida</b> en 200 ml de agua o leche descremada.', 'Agitá y tomá.', 'Ideal después de entrenar.'],
    ['Proteína de suero concentrada.', 'Con BCAA y glutamina.', '910 g, doypack.'], 'Contiene derivados de leche.')

out = os.path.join(os.path.dirname(__file__), 'tanda-2.json')
json.dump(D, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(D), 'productos')
