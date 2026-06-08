def analizar_notas(notas):
    suma_tot = sum(notas)
    promedio = suma_tot / len(notas)
    nota_max = max(notas)

    aprobados = []
    reprobados = []

    for n in notas:
        if n >= 6:
            aprobados.append(n)
        else:
            reprobados.append(n)
    
    return {
        "promedio": round(promedio, 2),
        "aprobados": aprobados,
        "reprobados": reprobados,
        "nota_max": nota_max,
        "promedio_aprobados": sum(aprobados) / len(aprobados) if aprobados else 0
    }



for clave, valor in resultados.items():
    print(f"{clave}: {valor}")
            