#!/usr/bin/env python3
"""Analiza mercado/datos/precios.csv.

Uso (desde la carpeta mercado/):
  python3 herramientas/analizar.py                 # comparación con la competencia (último precio de cada vendedor)
  python3 herramientas/analizar.py fluctuaciones   # cómo se movieron los precios entre fechas
  python3 herramientas/analizar.py --costos privado/costos.csv   # agrega margen (solo en pantalla, nunca al repo)

precios.csv: una fila por precio visto. Columnas clave: fecha, fuente, vendedor, zona, clave, precio.
'clave' une el mismo producto entre vendedores (ver seguimiento.json). Filas sin clave se ignoran.
"""
import csv
import sys
from collections import defaultdict
from pathlib import Path
from statistics import median

BASE = Path(__file__).resolve().parent.parent
PRECIOS = BASE / "datos" / "precios.csv"
YO = "drakofit"


def plata(x):
    return "$" + f"{x:,.0f}".replace(",", ".")


def leer():
    filas = []
    with open(PRECIOS, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            if not r.get("clave") or not r.get("precio"):
                continue
            try:
                r["precio"] = float(r["precio"])
            except ValueError:
                continue
            filas.append(r)
    return filas


def ultimo_por_vendedor(filas):
    """{clave: {vendedor: fila más reciente}}"""
    out = defaultdict(dict)
    for r in sorted(filas, key=lambda r: r["fecha"]):
        out[r["clave"]][r["fuente"] + "|" + r["vendedor"]] = r
    return out


def leer_costos(ruta):
    costos = {}
    if ruta and Path(ruta).exists():
        with open(ruta, newline="", encoding="utf-8") as f:
            for r in csv.DictReader(f):
                try:
                    costos[r["clave"]] = float(r["costo"])
                except (KeyError, ValueError):
                    pass
    return costos


def comparar(filas, costos):
    data = ultimo_por_vendedor(filas)
    print(f"{'PRODUCTO':24} {'MI PRECIO':>11} {'MÁS BARATO':>11} {'MEDIANA':>11} {'POSICIÓN':>9}  VENDEDORES  MÁS BARATO EN")
    for clave in sorted(data):
        vend = data[clave]
        mio = [r for k, r in vend.items() if r["vendedor"].lower() == YO]
        otros = [r for k, r in vend.items() if r["vendedor"].lower() != YO]
        mi = mio[0]["precio"] if mio else None
        linea = f"{clave:24} {plata(mi) if mi else '—':>11} "
        if otros:
            barato = min(otros, key=lambda r: r["precio"])
            med = median(r["precio"] for r in otros)
            pos = f"{(mi / med - 1) * 100:+.0f}%" if mi else "—"
            linea += f"{plata(barato['precio']):>11} {plata(med):>11} {pos:>9}  {len(otros):>10}  {barato['vendedor']} ({barato['fuente']}, {barato.get('zona') or '?'})"
        else:
            linea += f"{'—':>11} {'—':>11} {'—':>9}  {0:>10}  sin datos de competencia todavía"
        if mi and clave in costos:
            linea += f"  | margen {(mi - costos[clave]) / mi * 100:.0f}%"
        print(linea)
    print("\nPOSICIÓN = mi precio contra la mediana de la competencia (+ = estoy más caro).")


def fluctuaciones(filas):
    serie = defaultdict(list)
    for r in sorted(filas, key=lambda r: r["fecha"]):
        serie[(r["clave"], r["fuente"], r["vendedor"])].append((r["fecha"], r["precio"]))
    cambios = []
    for (clave, fuente, vend), pts in serie.items():
        for (f0, p0), (f1, p1) in zip(pts, pts[1:]):
            if p0 and abs(p1 / p0 - 1) >= 0.01:
                cambios.append((f1, clave, vend, fuente, p0, p1, (p1 / p0 - 1) * 100))
    if not cambios:
        print("Todavía no hay cambios de precio para mostrar (hace falta más de una fecha por vendedor).")
        return
    print(f"{'FECHA':10} {'PRODUCTO':24} {'VENDEDOR':22} {'ANTES':>11} {'AHORA':>11} {'CAMBIO':>7}")
    for f1, clave, vend, fuente, p0, p1, pct in sorted(cambios, reverse=True):
        print(f"{f1:10} {clave:24} {vend[:22]:22} {plata(p0):>11} {plata(p1):>11} {pct:+6.1f}%")


if __name__ == "__main__":
    args = sys.argv[1:]
    costos = {}
    if "--costos" in args:
        i = args.index("--costos")
        costos = leer_costos(args[i + 1] if i + 1 < len(args) else None)
        del args[i:i + 2]
    filas = leer()
    if args and args[0] == "fluctuaciones":
        fluctuaciones(filas)
    else:
        comparar(filas, costos)
