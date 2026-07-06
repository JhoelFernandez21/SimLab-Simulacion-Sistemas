import random

SANO = "S"
INFECTADO = "I"
RECUPERADO = "R"
FALLECIDO = "F"
VACUNADO = "V"


def normalizar_probabilidad(valor, nombre):
    try:
        probabilidad = float(valor)
    except:
        raise ValueError(f"{nombre} debe ser un número.")

    if probabilidad > 1:
        probabilidad = probabilidad / 100

    if probabilidad < 0 or probabilidad > 1:
        raise ValueError(f"{nombre} debe estar entre 0 y 100.")

    return probabilidad


def contar_vecinos_infectados(matriz, fila, columna):
    n = len(matriz)
    infectados = 0

    for df in [-1, 0, 1]:
        for dc in [-1, 0, 1]:

            if df == 0 and dc == 0:
                continue

            nf = fila + df
            nc = columna + dc

            if 0 <= nf < n and 0 <= nc < n:
                if matriz[nf][nc] == INFECTADO:
                    infectados += 1

    return infectados


def obtener_estadisticas(matriz):
    sanos = 0
    infectados = 0
    recuperados = 0
    fallecidos = 0
    vacunados = 0

    for fila in matriz:
        for estado in fila:
            if estado == SANO:
                sanos += 1
            elif estado == INFECTADO:
                infectados += 1
            elif estado == RECUPERADO:
                recuperados += 1
            elif estado == FALLECIDO:
                fallecidos += 1
            elif estado == VACUNADO:
                vacunados += 1

    return {
        "sanos": sanos,
        "infectados": infectados,
        "recuperados": recuperados,
        "fallecidos": fallecidos,
        "vacunados": vacunados
    }


def simular_covid(
    tamano=25,
    infectados_iniciales=5,
    prob_contagio=25,
    dias_recuperacion=8,
    prob_fallecimiento=2,
    prob_vacunacion=1,
    dias=40,
    semilla=123
):
    tamano = int(tamano)
    infectados_iniciales = int(infectados_iniciales)
    dias_recuperacion = int(dias_recuperacion)
    dias = int(dias)

    if tamano < 5 or tamano > 60:
        raise ValueError("El tamaño de la cuadrícula debe estar entre 5 y 60.")

    poblacion = tamano * tamano

    if infectados_iniciales < 1:
        raise ValueError("Debe existir al menos una persona infectada inicialmente.")

    if infectados_iniciales > poblacion:
        infectados_iniciales = poblacion

    if dias_recuperacion < 1:
        raise ValueError("Los días para recuperación deben ser mayor o igual a 1.")

    if dias < 1 or dias > 365:
        raise ValueError("Los días simulados deben estar entre 1 y 365.")

    prob_contagio = normalizar_probabilidad(prob_contagio, "La probabilidad de contagio")
    prob_fallecimiento = normalizar_probabilidad(prob_fallecimiento, "La probabilidad de fallecimiento")
    prob_vacunacion = normalizar_probabilidad(prob_vacunacion, "La probabilidad de vacunación")

    generador = random.Random(semilla)

    matriz = [[SANO for _ in range(tamano)] for _ in range(tamano)]
    dias_infectado = [[0 for _ in range(tamano)] for _ in range(tamano)]

    posiciones = [(f, c) for f in range(tamano) for c in range(tamano)]
    generador.shuffle(posiciones)

    for fila, columna in posiciones[:infectados_iniciales]:
        matriz[fila][columna] = INFECTADO

    historial = []

    def registrar_dia(dia_actual):
        historial.append({
            "dia": dia_actual,
            "matriz": [fila[:] for fila in matriz],
            "estadisticas": obtener_estadisticas(matriz)
        })

    registrar_dia(0)

    for dia_actual in range(1, dias + 1):

        nueva_matriz = [fila[:] for fila in matriz]
        nuevos_dias_infectado = [fila[:] for fila in dias_infectado]

        for fila in range(tamano):
            for columna in range(tamano):

                estado = matriz[fila][columna]

                if estado == SANO:
                    vecinos = contar_vecinos_infectados(matriz, fila, columna)

                    if vecinos > 0:
                        probabilidad_total = 1 - ((1 - prob_contagio) ** vecinos)

                        if generador.random() < probabilidad_total:
                            nueva_matriz[fila][columna] = INFECTADO
                            nuevos_dias_infectado[fila][columna] = 0
                            continue

                    if generador.random() < prob_vacunacion:
                        nueva_matriz[fila][columna] = VACUNADO

                elif estado == INFECTADO:
                    nuevos_dias_infectado[fila][columna] += 1

                    if nuevos_dias_infectado[fila][columna] >= dias_recuperacion:

                        if generador.random() < prob_fallecimiento:
                            nueva_matriz[fila][columna] = FALLECIDO
                        else:
                            nueva_matriz[fila][columna] = RECUPERADO

                        nuevos_dias_infectado[fila][columna] = 0

        matriz = nueva_matriz
        dias_infectado = nuevos_dias_infectado

        registrar_dia(dia_actual)

    return {
        "parametros": {
            "tamano": tamano,
            "poblacion": poblacion,
            "infectados_iniciales": infectados_iniciales,
            "prob_contagio": prob_contagio,
            "dias_recuperacion": dias_recuperacion,
            "prob_fallecimiento": prob_fallecimiento,
            "prob_vacunacion": prob_vacunacion,
            "dias": dias,
            "semilla": semilla
        },
        "historial": historial,
        "resumen_final": historial[-1]["estadisticas"],
        "reglas": [
            "Una persona sana puede infectarse si tiene vecinos infectados.",
            "Se consideran los 8 vecinos alrededor de cada celda.",
            "Mientras más vecinos infectados existan, mayor es el riesgo de contagio.",
            "Una persona infectada puede recuperarse después del tiempo definido.",
            "Una persona infectada puede fallecer según la probabilidad ingresada.",
            "Una persona sana también puede vacunarse y pasar al estado inmune.",
            "Las personas recuperadas y vacunadas permanecen inmunes durante la simulación.",
            "Las personas fallecidas ya no cambian de estado."
        ]
    }