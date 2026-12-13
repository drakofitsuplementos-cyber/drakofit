import openpyxl,re
VMAP={ # producto tienda -> (hoja, regex producto, regex formato)
'ENA - 100% WHEY 2LBS':('ENA SPORT',r'^Proteina 100%',r'1kg'),
'ENA - WHEY PROTEIN TRUEMADE 2LB':('ENA SPORT',r'^Proteina Truemade',r'1kg'),
'ENA - CREATINA DOYPACK 300G':('ENA SPORT',r'^Creatina Monohidrato',r'300g'),
'ENA - ZMA 60CAPS':('ENA SPORT',r'^ZMA',r''),
'ENA - CITRATO MAGNESIO 60 CAPS':('ENA SPORT',r'^Citrato magnesio',r''),
'ENA - MULTIVITAMINICO 60COMPRIMIDOS':('ENA SPORT',r'^Multivitaminico',r''),
'STAR NUTRITION - JUST WHEY 2LB':('STAR NUTRITION',r'^Just Whey',r''),
'STAR NUTRITION - PLATINUM WHEY PROTEIN 1KG DOYPACK':('STAR NUTRITION',r'^Whey Protein Doypack',r''),
'STAR NUTRITION - WHEY PROTEIN PLATINUM 1KG POTE':('STAR NUTRITION',r'^Platinum Whey pote',r''),
'STAR NUTRITION - CREATINE & WHEY PROTEIN TODO EN UNO 910G':('STAR NUTRITION',r'^Creatina \+ Proteina',r''),
'STAR NUTRITION - CREATINA 150G':('STAR NUTRITION',r'^Creatina Monohidrato EEUU',r'150g'),
'STAR NUTRITION - CREATINA 1KG':('STAR NUTRITION',r'^Creatina Monohidrato EEUU',r'1k'),
'STAR NUTRITION - CREATINA 500GRS':('STAR NUTRITION',r'^Creatina Monohidrato EEUU',r'500'),
'STAR NUTRITION - CREATINA MONOHIDRATADA 300G DOYPACK':('STAR NUTRITION',r'^Creatina monohidratada Doypack',r''),
'STAR NUTRITION - PREWORK V8':('STAR NUTRITION',r'^Pre entreno Pump v8',r''),
'STAR NUTRITION - BCAA 2000 120CAPS':('STAR NUTRITION',r'^Bcaa 2000',r''),
'STAR NUTRITION - BETA ALANINA 300GRS':('STAR NUTRITION',r'^Beta Alanina',r''),
'STAR NUTRITION - COLLAGEN PLUS LIMON 360G':('STAR NUTRITION',r'^Colageno Plus',r''),
'STAR NUTRITION - COLLAGEN SPORT NARANJA 360G':('STAR NUTRITION',r'^Colageno Sport',r''),
'STAR NUTRITION - COLAGENO HIDROLIZADO LIMON 210G':('STAR NUTRITION',r'^Colageno con resveratrol',r''),
'STAR NUTRITION - CITRATO DE MAGNESIO 60 CAPS':('STAR NUTRITION',r'^Citrato Magnesio Capsulas',r''),
'STAR NUTRITION - MAGNESIO 500GRS':('STAR NUTRITION',r'^Citrato Magnesio Polvo',r'500'),
'STAR NUTRITION - CAFFEINE 200MG 30 CAPS':('STAR NUTRITION',r'^Cafeina',r''),
'STAR NUTRITION - K2+D3 60 CAPS':('STAR NUTRITION',r'^Vitamina K2',r''),
'STAR NUTRITION - MULTIVITAMINICO ALL IN ONE 60 COMPRIMIDOS':('STAR NUTRITION',r'^Multivitaminico',r''),
'STAR NUTRITION - VITAMINA C 60 CAPS':('STAR NUTRITION',r'^Vitamina C',r''),
'STAR NUTRITION - OMEGA 3 FISH OIL 60 CAPS':('STAR NUTRITION',r'^Omega 3',r''),
'STAR NUTRITION - HMB 180 CAPS':('STAR NUTRITION',r'^HMB',r''),
'STAR NUTRITION - RESVERATROL 60 CAPS':('STAR NUTRITION',r'^Resveratrol',r''),
'STAR NUTRITION - THERMO FUEL 120CAPS':('STAR NUTRITION',r'^Quemador Thermo',r''),
'STAR NUTRITION - ZMA 90 CAPS':('STAR NUTRITION',r'^ZMA',r''),
'STAR NUTRITION - JUST PLANT 2LB':('STAR NUTRITION',r'^Just Plant',r''),
'GOLD - 100% WHEY PROTEIN 2LBS':('GOLD NUTRITION',r'^100% Whey',r'2lb'),
'GOLD - 100% WHEY PROTEIN 5LBS':('GOLD NUTRITION',r'^100% Whey',r'5lb'),
'GOLD - VEGETAL PROTEIN ISOLATE 2LBS':('GOLD NUTRITION',r'^Vegetal Protein',r''),
'GOLD NUTRITION - CREATINA 300G DOYPACK':('GOLD NUTRITION',r'^Creatina Monohidrato',r'300g'),
'GOLD - COLLAGEN HIDROLIZED 200GRS':('GOLD NUTRITION',r'^Colageno Hidrolizado Pomelo',r''),
'GOLD - MAGNESIUM GLYCINATE 60 CAPS':('GOLD NUTRITION',r'^Magnesio Glycinate',r''),
'ONE FIT - CLASSIC WHEY PROTEIN 907G':('ONE FIT',r'^Whey Proteina',r''),
'ONE FIT - CREATINA 200G':('ONE FIT',r'^Creatina Monohidrato',r'200g'),
'ONE FIT - CREATINA 500G':('ONE FIT',r'^Creatina Monohidrato',r'500g'),
'ONE FIT - CITRATO DE MAGNESIO 150G':('ONE FIT',r'^Citrato Magnesio',r'150g'),
'BODY ADVANCE - WHEY PROTEIN 2LB':('BODY ADVANCE',r'^Whey Protein Pote',r'1kg'),
'BODY ADVANCE - WHEY PROTEIN 2LB DOYPACK':('BODY ADVANCE',r'^Whey Protein Doypack',r''),
'BODY ADVANCE - CREATINA DOYPACK 300G':('BODY ADVANCE',r'^Creatina Doypack',r''),
'GRANGER|PANCAKE':('GRANGER',r'^Pancake proteico (Vainilla|Chocolate)',r''),
}
def viking(path):
    wb=openpyxl.load_workbook(path,data_only=True)
    out={}
    for n,(sh,rp,rf) in VMAP.items():
        ws=wb[sh]; vals=[]
        for row in ws.iter_rows():
            if ws.row_dimensions[row[0].row].hidden: continue
            v=[c.value for c in row]
            if len(v)<4 or not isinstance(v[1],str) or not isinstance(v[3],(int,float)): continue
            if re.search(rp,v[1].strip(),re.I) and re.search(rf,str(v[2] or ''),re.I): vals.append(float(v[3]))
        out[n]=min(vals) if vals else None
        if not vals: print('VIKING SIN FILAS',n)
    return out
if __name__=='__main__':
    for k,v in viking().items(): print(k[:55],v)
