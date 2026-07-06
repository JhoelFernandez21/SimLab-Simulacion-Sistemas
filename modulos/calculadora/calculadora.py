import math
import random
import re
from statistics import NormalDist


DATOS_EJEMPLO_40 = """
0.0449 0.1733 0.5746 0.049 0.8406 0.8349 0.92 0.2564
0.6015 0.6694 0.3972 0.7025 0.1055 0.1247 0.1977 0.0125
0.63 0.2531 0.8297 0.6483 0.6972 0.9582 0.9085 0.8524
0.5514 0.0316 0.3587 0.7041 0.5915 0.2523 0.2545 0.3044
0.0207 0.1067 0.3857 0.1746 0.3362 0.1589 0.3727 0.4145
"""


def redondear(valor, decimales=8):
    if isinstance(valor, float):
        return round(valor, decimales)
    return valor


def parsear_numeros(texto):
    if not texto:
        raise ValueError("Debe ingresar una lista de números.")

    texto = str(texto).replace(";", " ").replace("\n", " ")
    partes = re.split(r"[\s,]+", texto.strip())

    numeros = []
    for parte in partes:
        if parte:
            parte = parte.replace("%", "")
            numeros.append(float(parte))

    if not numeros:
        raise ValueError("No se encontraron números válidos.")

    return numeros


def parsear_enteros(texto):
    return [int(x) for x in parsear_numeros(texto)]


def parsear_items(texto):
    if not texto:
        return []

    texto = str(texto).replace("\n", ",")
    return [x.strip() for x in texto.split(",") if x.strip()]


def parsear_matriz(texto):
    if not texto:
        raise ValueError("Debe ingresar una matriz.")

    filas = []

    for linea in str(texto).strip().splitlines():
        linea = linea.strip()

        if not linea:
            continue

        linea = linea.replace("[", "").replace("]", "").replace(";", " ")

        if re.fullmatch(r"[01]+", linea):
            fila = [int(x) for x in linea]
        else:
            fila = [int(float(x)) for x in re.split(r"[\s,]+", linea) if x != ""]

        filas.append(fila)

    if not filas:
        raise ValueError("La matriz no contiene datos.")

    ancho = len(filas[0])
    if any(len(fila) != ancho for fila in filas):
        raise ValueError("Todas las filas de la matriz deben tener la misma cantidad de columnas.")

    return filas


def normalizar_alpha(valor):
    alpha = float(valor)

    if alpha > 1:
        alpha = alpha / 100

    if alpha <= 0 or alpha >= 1:
        raise ValueError("Alpha debe estar entre 0 y 1. Ejemplo: 0.05")

    return alpha


def z_bilateral(alpha):
    return NormalDist().inv_cdf(1 - alpha / 2)


def z_unilateral(alpha):
    return NormalDist().inv_cdf(1 - alpha)


CHI2_EXACTO = {
    (39, 0.975): 58.1200541,
    (39, 0.025): 23.6543003,
    (9, 0.950): 16.9189776,
}


def chi2_cuantil(p, gl):
    gl = int(gl)
    p_red = round(float(p), 3)

    if (gl, p_red) in CHI2_EXACTO:
        return CHI2_EXACTO[(gl, p_red)]

    z = NormalDist().inv_cdf(p)
    valor = gl * (1 - 2 / (9 * gl) + z * math.sqrt(2 / (9 * gl))) ** 3

    return max(valor, 0.0000001)


def digitos_centrales(numero, d):
    texto = str(abs(int(numero))).zfill(2 * d)

    if len(texto) < d:
        texto = texto.zfill(d)

    inicio = (len(texto) - d) // 2
    return int(texto[inicio:inicio + d])


def cuadrados_medios(datos):
    x = int(datos.get("x0", 5735))
    d = int(datos.get("d", 4))
    n = int(datos.get("n", 10))

    tabla = []

    for i in range(1, n + 1):
        cuadrado = x * x
        centro = digitos_centrales(cuadrado, d)
        r = centro / (10 ** d)

        tabla.append({
            "i": i,
            "X_i": x,
            "X_i²": cuadrado,
            "Centro": centro,
            "r_i": redondear(r)
        })

        x = centro

    return {
        "titulo": "Método de Cuadrados Medios",
        "formula": "Xᵢ₊₁ = dígitos centrales de Xᵢ²",
        "procedimiento": [
            "Se eleva la semilla al cuadrado.",
            "Se extraen los dígitos centrales.",
            "El número obtenido se divide entre 10ᵈ para obtener rᵢ."
        ],
        "tabla": tabla,
        "interpretacion": "Generador no congruencial basado en extraer los dígitos centrales del cuadrado de la semilla."
    }


def productos_medios(datos):
    x0 = int(datos.get("x0", 5015))
    x1 = int(datos.get("x1", 5734))
    d = int(datos.get("d", 4))
    n = int(datos.get("n", 10))

    tabla = []

    for i in range(1, n + 1):
        producto = x0 * x1
        centro = digitos_centrales(producto, d)
        r = centro / (10 ** d)

        tabla.append({
            "i": i,
            "X_i": x0,
            "X_i+1": x1,
            "Producto": producto,
            "Centro": centro,
            "r_i": redondear(r)
        })

        x0, x1 = x1, centro

    return {
        "titulo": "Método de Productos Medios",
        "formula": "Xᵢ₊₂ = dígitos centrales de Xᵢ · Xᵢ₊₁",
        "procedimiento": [
            "Se multiplican dos semillas.",
            "Se extraen los dígitos centrales.",
            "El nuevo valor se usa para continuar la secuencia."
        ],
        "tabla": tabla,
        "interpretacion": "Generador no congruencial que utiliza el producto de dos semillas consecutivas."
    }


def multiplicador_constante(datos):
    a = int(datos.get("a", 1234))
    x = int(datos.get("x0", 5735))
    d = int(datos.get("d", 4))
    n = int(datos.get("n", 10))

    tabla = []

    for i in range(1, n + 1):
        producto = a * x
        centro = digitos_centrales(producto, d)
        r = centro / (10 ** d)

        tabla.append({
            "i": i,
            "a": a,
            "X_i": x,
            "a·X_i": producto,
            "Centro": centro,
            "r_i": redondear(r)
        })

        x = centro

    return {
        "titulo": "Método del Multiplicador Constante",
        "formula": "Xᵢ₊₁ = dígitos centrales de a · Xᵢ",
        "procedimiento": [
            "Se multiplica la semilla por una constante.",
            "Se extraen los dígitos centrales.",
            "Se normaliza dividiendo entre 10ᵈ."
        ],
        "tabla": tabla,
        "interpretacion": "Generador no congruencial útil para producir una secuencia pseudoaleatoria a partir de una constante."
    }


def congruencial_lineal(datos):
    a = int(datos.get("a", 5))
    c = int(datos.get("c", 3))
    m = int(datos.get("m", 16))
    x = int(datos.get("x0", 7))
    n = int(datos.get("n", 10))

    tabla = []

    for i in range(1, n + 1):
        nuevo = (a * x + c) % m
        r = nuevo / m

        tabla.append({
            "i": i,
            "X_i": x,
            "X_i+1": nuevo,
            "r_i": redondear(r)
        })

        x = nuevo

    return {
        "titulo": "Algoritmo Congruencial Lineal",
        "formula": "Xᵢ₊₁ = (aXᵢ + c) mod m",
        "procedimiento": [
            "Se aplica la fórmula congruencial.",
            "El residuo obtenido es el nuevo X.",
            "Se divide entre m para obtener rᵢ."
        ],
        "tabla": tabla,
        "interpretacion": "Generador congruencial mixto que utiliza multiplicador, incremento y módulo."
    }


def congruencial_multiplicativo(datos):
    datos = dict(datos)
    datos["c"] = 0
    resultado = congruencial_lineal(datos)
    resultado["titulo"] = "Algoritmo Congruencial Multiplicativo"
    resultado["formula"] = "Xᵢ₊₁ = (aXᵢ) mod m"
    resultado["interpretacion"] = "Caso especial del congruencial lineal donde c = 0."
    return resultado


def congruencial_aditivo(datos):
    semillas = parsear_enteros(datos.get("semillas", "65 89 98 3 69"))
    m = int(datos.get("m", 100))
    n = int(datos.get("n", 10))

    if len(semillas) < 2:
        raise ValueError("Debe ingresar al menos dos semillas.")

    valores = semillas[:]
    k = len(semillas)
    tabla = []

    for i in range(1, n + 1):
        nuevo = (valores[-1] + valores[-k]) % m
        r = nuevo / m

        tabla.append({
            "i": i,
            "X_i-k": valores[-k],
            "X_i-1": valores[-1],
            "X_nuevo": nuevo,
            "r_i": redondear(r)
        })

        valores.append(nuevo)

    return {
        "titulo": "Algoritmo Congruencial Aditivo",
        "formula": "Xᵢ = (Xᵢ₋₁ + Xᵢ₋ₖ) mod m",
        "procedimiento": [
            "Se toman semillas iniciales.",
            "Se suma el último valor con el valor retrasado k posiciones.",
            "Se aplica módulo m y se normaliza."
        ],
        "tabla": tabla,
        "interpretacion": "Generador que utiliza una suma de valores anteriores para producir nuevos pseudoaleatorios."
    }


def congruencial_no_lineal(datos):
    a = int(datos.get("a", 2))
    b = int(datos.get("b", 3))
    c = int(datos.get("c", 1))
    m = int(datos.get("m", 100))
    x = int(datos.get("x0", 7))
    n = int(datos.get("n", 10))

    tabla = []

    for i in range(1, n + 1):
        nuevo = (a * x * x + b * x + c) % m
        r = nuevo / m

        tabla.append({
            "i": i,
            "X_i": x,
            "X_i+1": nuevo,
            "r_i": redondear(r)
        })

        x = nuevo

    return {
        "titulo": "Algoritmo Congruencial No Lineal",
        "formula": "Xᵢ₊₁ = (aXᵢ² + bXᵢ + c) mod m",
        "procedimiento": [
            "Se utiliza una expresión cuadrática.",
            "Se aplica módulo m.",
            "Se normaliza el resultado."
        ],
        "tabla": tabla,
        "interpretacion": "Generador congruencial con término cuadrático."
    }


def prueba_promedio(datos):
    numeros = parsear_numeros(datos.get("numeros", DATOS_EJEMPLO_40))
    alpha = normalizar_alpha(datos.get("alpha", 0.05))

    n = len(numeros)
    media = sum(numeros) / n
    z = z_bilateral(alpha)

    li = 0.5 - z / math.sqrt(12 * n)
    ls = 0.5 + z / math.sqrt(12 * n)

    decision = "No se rechaza H₀" if li <= media <= ls else "Se rechaza H₀"

    return {
        "titulo": "Prueba de Promedio",
        "formula": "LI = 0.5 - Zα/2 / √(12n),  LS = 0.5 + Zα/2 / √(12n)",
        "resumen": {
            "n": n,
            "Media": redondear(media),
            "Límite inferior": redondear(li),
            "Límite superior": redondear(ls),
            "Decisión": decision
        },
        "procedimiento": [
            "Se calcula el promedio de los números pseudoaleatorios.",
            "Se construye el intervalo de aceptación alrededor de 0.5.",
            "Si la media queda dentro del intervalo, la secuencia pasa la prueba."
        ],
        "interpretacion": "La prueba verifica si el promedio de los números es compatible con una distribución uniforme en (0,1)."
    }


def prueba_varianza(datos):
    numeros = parsear_numeros(datos.get("numeros", DATOS_EJEMPLO_40))
    alpha = normalizar_alpha(datos.get("alpha", 0.05))

    n = len(numeros)
    media = sum(numeros) / n
    varianza = sum((x - media) ** 2 for x in numeros) / (n - 1)

    gl = n - 1
    chi_menor = chi2_cuantil(alpha / 2, gl)
    chi_mayor = chi2_cuantil(1 - alpha / 2, gl)

    li = chi_menor / (12 * gl)
    ls = chi_mayor / (12 * gl)

    decision = "No se rechaza H₀" if li <= varianza <= ls else "Se rechaza H₀"

    return {
        "titulo": "Prueba de Varianza",
        "formula": "V(r) = Σ(rᵢ − r̄)²/(n−1),  LI = χ²menor/[12(n−1)],  LS = χ²mayor/[12(n−1)]",
        "resumen": {
            "n": n,
            "Media": redondear(media),
            "Varianza": redondear(varianza),
            "gl": gl,
            "χ² menor": redondear(chi_menor),
            "χ² mayor": redondear(chi_mayor),
            "Límite inferior": redondear(li),
            "Límite superior": redondear(ls),
            "Decisión": decision
        },
        "procedimiento": [
            "Se calcula la varianza muestral.",
            "Se buscan los valores críticos de Chi-cuadrado.",
            "Se construyen los límites de aceptación.",
            "Se compara la varianza calculada con el intervalo."
        ],
        "interpretacion": "Esta prueba evalúa si la dispersión de los números es compatible con la varianza teórica 1/12."
    }


def prueba_chi_cuadrada(datos):
    numeros = parsear_numeros(datos.get("numeros", DATOS_EJEMPLO_40))
    alpha = normalizar_alpha(datos.get("alpha", 0.05))

    n = len(numeros)
    m = int(datos.get("m", round(math.sqrt(n))))

    if m < 2:
        raise ValueError("La cantidad de intervalos debe ser mayor a 1.")

    esperado = n / m
    observados = [0] * m

    for r in numeros:
        if r < 0 or r > 1:
            raise ValueError("Todos los números deben estar entre 0 y 1.")

        indice = min(int(r * m), m - 1)
        observados[indice] += 1

    tabla = []
    chi = 0

    for i, observado in enumerate(observados):
        li = i / m
        ls = (i + 1) / m
        aporte = ((esperado - observado) ** 2) / esperado
        chi += aporte

        tabla.append({
            "Intervalo": f"[{li:.2f}, {ls:.2f}{']' if i == m - 1 else ')'}",
            "O_i": observado,
            "E_i": redondear(esperado),
            "(E_i-O_i)²/E_i": redondear(aporte)
        })

    gl = m - 1
    critico = chi2_cuantil(1 - alpha, gl)
    decision = "No se rechaza H₀" if chi < critico else "Se rechaza H₀"

    return {
        "titulo": "Prueba Chi-cuadrada de Uniformidad",
        "formula": "χ²₀ = Σ[(Eᵢ − Oᵢ)² / Eᵢ]",
        "resumen": {
            "n": n,
            "m": m,
            "E_i": redondear(esperado),
            "gl": gl,
            "χ² calculado": redondear(chi),
            "χ² crítico": redondear(critico),
            "Decisión": decision
        },
        "tabla": tabla,
        "procedimiento": [
            "Se divide el intervalo (0,1) en m subintervalos.",
            "Se cuenta cuántos números caen en cada intervalo.",
            "Se calcula el estadístico χ².",
            "Se compara con el valor crítico."
        ],
        "interpretacion": "La prueba verifica si los números se distribuyen uniformemente en todo el intervalo (0,1)."
    }


def prueba_ks(datos):
    numeros = sorted(parsear_numeros(datos.get("numeros", DATOS_EJEMPLO_40)))
    alpha = normalizar_alpha(datos.get("alpha", 0.05))
    n = len(numeros)

    constantes = {
        0.10: 1.22,
        0.05: 1.36,
        0.01: 1.63
    }

    c = constantes.get(round(alpha, 2), 1.36)
    d_critico = c / math.sqrt(n)

    tabla = []
    d_mas = 0
    d_menos = 0

    for i, r in enumerate(numeros, start=1):
        d_plus = i / n - r
        d_minus = r - (i - 1) / n

        d_mas = max(d_mas, d_plus)
        d_menos = max(d_menos, d_minus)

        tabla.append({
            "i": i,
            "r_i ordenado": redondear(r),
            "i/n - r_i": redondear(d_plus),
            "r_i - (i-1)/n": redondear(d_minus)
        })

    d = max(d_mas, d_menos)
    decision = "No se rechaza H₀" if d < d_critico else "Se rechaza H₀"

    return {
        "titulo": "Prueba Kolmogorov-Smirnov",
        "formula": "D = max(D⁺, D⁻)",
        "resumen": {
            "n": n,
            "D+": redondear(d_mas),
            "D-": redondear(d_menos),
            "D": redondear(d),
            "D crítico": redondear(d_critico),
            "Decisión": decision
        },
        "tabla": tabla,
        "procedimiento": [
            "Se ordenan los números de menor a mayor.",
            "Se calculan D+ y D-.",
            "Se toma el mayor valor como D.",
            "Se compara con el valor crítico."
        ],
        "interpretacion": "Evalúa si la distribución acumulada de los datos se ajusta a una uniforme en (0,1)."
    }


def normalizar_probabilidades(probabilidades):
    total = sum(probabilidades)

    if total > 1.5:
        probabilidades = [p / 100 for p in probabilidades]
        total = sum(probabilidades)

    if total <= 0:
        raise ValueError("La suma de probabilidades debe ser mayor que cero.")

    if abs(total - 1) > 0.0001:
        probabilidades = [p / total for p in probabilidades]

    return probabilidades


def limites_discretos(datos):
    resultados = parsear_items(datos.get("resultados", "A,B,C"))
    probabilidades = parsear_numeros(datos.get("probabilidades", "0.2 0.5 0.3"))

    if len(resultados) != len(probabilidades):
        raise ValueError("La cantidad de resultados debe coincidir con la cantidad de probabilidades.")

    probabilidades = normalizar_probabilidades(probabilidades)

    acumulado = 0
    tabla = []

    for resultado, prob in zip(resultados, probabilidades):
        li = acumulado
        acumulado += prob
        ls = acumulado

        tabla.append({
            "Resultado": resultado,
            "Probabilidad": redondear(prob),
            "Límite menor": redondear(li),
            "Límite superior": redondear(ls)
        })

    return {
        "titulo": "Construcción de Límites",
        "formula": "Límite superior acumulado = suma acumulada de probabilidades",
        "tabla": tabla,
        "procedimiento": [
            "Se normalizan las probabilidades.",
            "Se calcula la probabilidad acumulada.",
            "Cada resultado queda asociado a un intervalo."
        ],
        "interpretacion": "Esta tabla permite convertir números aleatorios en resultados discretos."
    }


def montecarlo(datos):
    resultados = parsear_items(datos.get("resultados", "Bajo,Medio,Alto"))
    probabilidades = normalizar_probabilidades(parsear_numeros(datos.get("probabilidades", "0.3 0.5 0.2")))

    if len(resultados) != len(probabilidades):
        raise ValueError("La cantidad de resultados debe coincidir con las probabilidades.")

    aleatorios_texto = datos.get("aleatorios", "")
    repeticiones = int(datos.get("repeticiones", 10))
    semilla = int(datos.get("semilla", 123))

    if aleatorios_texto:
        aleatorios = parsear_numeros(aleatorios_texto)
    else:
        generador = random.Random(semilla)
        aleatorios = [generador.random() for _ in range(repeticiones)]

    acumulado = 0
    intervalos = []

    for resultado, prob in zip(resultados, probabilidades):
        li = acumulado
        acumulado += prob
        intervalos.append((li, acumulado, resultado))

    tabla_intervalos = [
        {
            "Resultado": resultado,
            "Límite menor": redondear(li),
            "Límite superior": redondear(ls)
        }
        for li, ls, resultado in intervalos
    ]

    simulacion = []

    for i, r in enumerate(aleatorios, start=1):
        elegido = intervalos[-1][2]

        for li, ls, resultado in intervalos:
            if li <= r < ls or (r == 1 and ls == 1):
                elegido = resultado
                break

        simulacion.append({
            "i": i,
            "r_i": redondear(r),
            "Resultado simulado": elegido
        })

    return {
        "titulo": "Simulación Monte Carlo",
        "formula": "rᵢ se compara con intervalos acumulados de probabilidad",
        "tablas": [
            {"titulo": "Tabla de límites", "filas": tabla_intervalos},
            {"titulo": "Simulación", "filas": simulacion}
        ],
        "procedimiento": [
            "Se construyen intervalos acumulados con las probabilidades.",
            "Se generan o ingresan números aleatorios.",
            "Cada número aleatorio se ubica en un intervalo.",
            "El intervalo determina el resultado simulado."
        ],
        "interpretacion": "Monte Carlo permite simular escenarios aleatorios usando probabilidades acumuladas."
    }


def ruleta_montecarlo(datos):
    aleatorios = parsear_numeros(datos.get("aleatorios", "0.01 0.20 0.50 0.90"))

    resultados = ["00"] + [str(i) for i in range(0, 37)]
    prob = 1 / 38

    tabla = []

    for i, r in enumerate(aleatorios, start=1):
        indice = min(int(r / prob), 37)
        resultado = resultados[indice]

        if resultado in ["00", "0"]:
            paridad = "Sin paridad"
            docena = "Especial"
        else:
            numero = int(resultado)
            paridad = "PAR" if numero % 2 == 0 else "IMPAR"

            if 1 <= numero <= 12:
                docena = "Primera docena"
            elif 13 <= numero <= 24:
                docena = "Segunda docena"
            else:
                docena = "Tercera docena"

        tabla.append({
            "i": i,
            "r_i": redondear(r),
            "Resultado": resultado,
            "Paridad": paridad,
            "Docena": docena
        })

    return {
        "titulo": "Ruleta Monte Carlo",
        "formula": "38 resultados equiprobables: 00, 0, 1, ..., 36",
        "tabla": tabla,
        "procedimiento": [
            "Se divide el intervalo (0,1) en 38 partes iguales.",
            "Cada número aleatorio se asigna a un resultado de ruleta.",
            "Luego se clasifica como par/impar y por docena."
        ],
        "interpretacion": "Reproduce el ejercicio de Excel donde se usan límites acumulados para simular resultados de ruleta."
    }


def automata_unidimensional(datos):
    estado = str(datos.get("estado", "10110011"))
    pasos = int(datos.get("pasos", 4))
    regla = str(datos.get("regla", "suma_mod2")).strip().lower()
    posicion = int(datos.get("posicion", 3))

    estado_actual = [int(x) for x in re.findall(r"[01]", estado)]

    if not estado_actual:
        raise ValueError("El estado inicial debe contener ceros y unos.")

    generaciones = [{"generacion": "A^0", "matriz": [estado_actual[:]]}]

    def siguiente_mod2(vector):
        nuevo = []

        for i in range(len(vector)):
            izquierda = vector[i - 1] if i > 0 else 0
            centro = vector[i]
            derecha = vector[i + 1] if i < len(vector) - 1 else 0
            nuevo.append((izquierda + centro + derecha) % 2)

        return nuevo

    def siguiente_regla_wolfram(vector, numero_regla):
        bits = format(numero_regla, "08b")
        orden = ["111", "110", "101", "100", "011", "010", "001", "000"]
        mapa = {patron: int(salida) for patron, salida in zip(orden, bits)}

        nuevo = []

        for i in range(len(vector)):
            izquierda = vector[i - 1] if i > 0 else 0
            centro = vector[i]
            derecha = vector[i + 1] if i < len(vector) - 1 else 0
            patron = f"{izquierda}{centro}{derecha}"
            nuevo.append(mapa[patron])

        return nuevo

    for t in range(1, pasos + 1):
        if regla in ["suma_mod2", "mod2", ""]:
            estado_actual = siguiente_mod2(estado_actual)
        else:
            estado_actual = siguiente_regla_wolfram(estado_actual, int(regla))

        generaciones.append({"generacion": f"A^{t}", "matriz": [estado_actual[:]]})

    valor_posicion = None
    if 1 <= posicion <= len(estado_actual):
        valor_posicion = estado_actual[posicion - 1]

    return {
        "titulo": "Autómata Celular Unidimensional",
        "formula": "aᵢᵗ⁺¹ = (aᵢ₋₁ᵗ + aᵢᵗ + aᵢ₊₁ᵗ) mod 2",
        "resumen": {
            "Pasos": pasos,
            "Posición solicitada": posicion,
            f"a_{posicion}^{pasos}": valor_posicion
        },
        "matrices": generaciones,
        "procedimiento": [
            "Se toma el estado inicial A⁰.",
            "Cada celda mira izquierda, centro y derecha.",
            "Se suma y se aplica módulo 2.",
            "Todas las celdas se actualizan simultáneamente."
        ],
        "interpretacion": "Permite resolver ejercicios como determinar aᵢᵗ a partir de una condición inicial."
    }


def contar_vecinos_moore(matriz, fila, columna):
    filas = len(matriz)
    columnas = len(matriz[0])
    suma = 0

    for df in [-1, 0, 1]:
        for dc in [-1, 0, 1]:
            if df == 0 and dc == 0:
                continue

            nf = fila + df
            nc = columna + dc

            if 0 <= nf < filas and 0 <= nc < columnas:
                suma += matriz[nf][nc]

    return suma


def automata_moore(datos):
    matriz = parsear_matriz(datos.get("matriz", "1 0 1\n1 1 0\n1 1 1"))
    pasos = int(datos.get("pasos", 4))

    generaciones = [{"generacion": "C^0", "matriz": [fila[:] for fila in matriz]}]

    for t in range(1, pasos + 1):
        nueva = []

        for i in range(len(matriz)):
            fila_nueva = []

            for j in range(len(matriz[0])):
                vecinos = contar_vecinos_moore(matriz, i, j)
                fila_nueva.append(1 if vecinos in [2, 3] else 0)

            nueva.append(fila_nueva)

        matriz = nueva
        generaciones.append({"generacion": f"C^{t}", "matriz": [fila[:] for fila in matriz]})

    return {
        "titulo": "Autómata Bidimensional con Vecindad de Moore",
        "formula": "aᵢⱼⁿ⁺¹ = 1 si la suma de sus 8 vecinas es 2 o 3; en otro caso 0",
        "matrices": generaciones,
        "procedimiento": [
            "Cada celda observa sus 8 vecinas.",
            "Si tiene 2 o 3 vecinas con valor 1, la nueva celda será 1.",
            "En caso contrario, será 0.",
            "Las celdas fuera del borde se consideran 0."
        ],
        "interpretacion": "Resuelve ejercicios de autómatas bidimensionales con vecindad de Moore."
    }


def automata_mod2(datos):
    matriz = parsear_matriz(datos.get("matriz", "1 0 1\n1 1 0\n1 1 1"))
    pasos = int(datos.get("pasos", 3))
    fila_objetivo = int(datos.get("fila", 2))
    columna_objetivo = int(datos.get("columna", 3))

    generaciones = [{"generacion": "A^0", "matriz": [fila[:] for fila in matriz]}]

    for t in range(1, pasos + 1):
        filas = len(matriz)
        columnas = len(matriz[0])
        nueva = []

        for i in range(filas):
            fila_nueva = []

            for j in range(columnas):
                izquierda = matriz[i][j - 1] if j > 0 else 0
                derecha = matriz[i][j + 1] if j < columnas - 1 else 0
                arriba = matriz[i - 1][j] if i > 0 else 0
                abajo = matriz[i + 1][j] if i < filas - 1 else 0

                valor = (izquierda + 2 * arriba + 2 * abajo + derecha) % 2
                fila_nueva.append(valor)

            nueva.append(fila_nueva)

        matriz = nueva
        generaciones.append({"generacion": f"A^{t}", "matriz": [fila[:] for fila in matriz]})

    valor = None
    if 1 <= fila_objetivo <= len(matriz) and 1 <= columna_objetivo <= len(matriz[0]):
        valor = matriz[fila_objetivo - 1][columna_objetivo - 1]

    return {
        "titulo": "Autómata Bidimensional Módulo 2",
        "formula": "aᵢⱼᵗ⁺¹ = (izquierda + 2·arriba + 2·abajo + derecha) mod 2",
        "resumen": {
            "Fila solicitada": fila_objetivo,
            "Columna solicitada": columna_objetivo,
            f"a_{fila_objetivo},{columna_objetivo}^{pasos}": valor
        },
        "matrices": generaciones,
        "procedimiento": [
            "Se toma la matriz inicial A⁰.",
            "Cada celda usa izquierda, arriba, abajo y derecha.",
            "Se aplican los pesos 1, 2, 2 y 1.",
            "Finalmente se aplica módulo 2."
        ],
        "interpretacion": "Resuelve ejercicios de autómatas con regla de correspondencia módulo 2."
    }


def juego_vida(datos):
    matriz = parsear_matriz(datos.get("matriz", "0 1 0\n1 1 0\n0 0 0"))
    pasos = int(datos.get("pasos", 3))

    generaciones = [{"generacion": "G^0", "matriz": [fila[:] for fila in matriz]}]

    for t in range(1, pasos + 1):
        nueva = []

        for i in range(len(matriz)):
            fila_nueva = []

            for j in range(len(matriz[0])):
                vecinos = contar_vecinos_moore(matriz, i, j)
                viva = matriz[i][j] == 1

                if not viva and vecinos == 3:
                    fila_nueva.append(1)
                elif viva and vecinos in [2, 3]:
                    fila_nueva.append(1)
                else:
                    fila_nueva.append(0)

            nueva.append(fila_nueva)

        matriz = nueva
        generaciones.append({"generacion": f"G^{t}", "matriz": [fila[:] for fila in matriz]})

    return {
        "titulo": "Juego de la Vida",
        "formula": "Nace con 3 vecinas vivas; sobrevive con 2 o 3; muere por soledad o sobrepoblación.",
        "matrices": generaciones,
        "procedimiento": [
            "Se cuenta la vecindad de Moore.",
            "Las células muertas nacen si tienen exactamente 3 vecinas vivas.",
            "Las células vivas sobreviven con 2 o 3 vecinas.",
            "Todas las celdas se actualizan al mismo tiempo."
        ],
        "interpretacion": "Autómata celular bidimensional clásico usado para observar comportamiento emergente."
    }


def pensiones(datos):
    estudiantes = int(float(datos.get("estudiantes", 1000)))
    pension = float(datos.get("pension", 700))
    mora = float(datos.get("mora", 5))

    if mora > 1:
        mora = mora / 100

    escenarios = [
        ("Escenario actual", 60, 25, 15),
        ("Recordatorios por WhatsApp", 70, 20, 10),
        ("Crisis económica", 45, 35, 20)
    ]

    tabla = []

    for nombre, p_puntual, p_retraso, p_no_paga in escenarios:
        puntual = estudiantes * (p_puntual / 100)
        retraso = estudiantes * (p_retraso / 100)
        no_paga = estudiantes * (p_no_paga / 100)

        rec_puntual = puntual * pension
        rec_retraso = retraso * pension * (1 + mora)
        deuda = no_paga * pension
        total = rec_puntual + rec_retraso

        tabla.append({
            "Escenario": nombre,
            "Pagan puntual": round(puntual),
            "Pagan con retraso": round(retraso),
            "No pagan": round(no_paga),
            "Recaudación puntual": round(rec_puntual, 2),
            "Recaudación con retraso": round(rec_retraso, 2),
            "Recaudación total": round(total, 2),
            "Deuda pendiente": round(deuda, 2)
        })

    return {
        "titulo": "Modelo de Cobro de Pensiones Universitarias",
        "formula": "Recaudación = pagos puntuales + pagos con mora; deuda = estudiantes que no pagan · pensión",
        "tabla": tabla,
        "procedimiento": [
            "Se divide la población estudiantil según comportamiento de pago.",
            "Se calcula la recaudación puntual.",
            "Se calcula la recaudación con mora.",
            "Se calcula la deuda pendiente.",
            "Se comparan escenarios administrativos."
        ],
        "interpretacion": "Permite analizar cómo cambia la recaudación bajo diferentes escenarios de pago."
    }


def resolver_calculadora(metodo, datos):
    metodos = {
        "cuadrados_medios": cuadrados_medios,
        "productos_medios": productos_medios,
        "multiplicador_constante": multiplicador_constante,
        "congruencial_lineal": congruencial_lineal,
        "congruencial_multiplicativo": congruencial_multiplicativo,
        "congruencial_aditivo": congruencial_aditivo,
        "congruencial_no_lineal": congruencial_no_lineal,
        "prueba_promedio": prueba_promedio,
        "prueba_varianza": prueba_varianza,
        "prueba_chi_cuadrada": prueba_chi_cuadrada,
        "prueba_ks": prueba_ks,
        "limites_discretos": limites_discretos,
        "montecarlo": montecarlo,
        "ruleta_montecarlo": ruleta_montecarlo,
        "automata_1d": automata_unidimensional,
        "automata_moore": automata_moore,
        "automata_mod2": automata_mod2,
        "juego_vida": juego_vida,
        "pensiones": pensiones
    }

    if metodo not in metodos:
        raise ValueError("Método no reconocido.")

    return metodos[metodo](datos)

    # ==========================================================
# PARCHE GLOBAL FINAL - CALCULADORA FUNCIONAL Y PARAMÉTRICA
# ==========================================================

def _porcentaje(valor):
    valor = float(valor)

    if valor > 1:
        valor = valor / 100

    return valor


def prueba_corridas(datos):
    numeros = parsear_numeros(datos.get("numeros", DATOS_EJEMPLO_40))
    alpha = normalizar_alpha(datos.get("alpha", 0.05))
    punto_corte = float(datos.get("punto_corte", 0.5))

    n = len(numeros)

    if n < 2:
        raise ValueError("La prueba necesita al menos dos números.")

    secuencia = [1 if x >= punto_corte else 0 for x in numeros]

    n1 = sum(secuencia)
    n0 = n - n1

    if n0 == 0 or n1 == 0:
        raise ValueError("La secuencia no tiene suficientes cambios para aplicar corridas.")

    corridas = 1

    for i in range(1, n):
        if secuencia[i] != secuencia[i - 1]:
            corridas += 1

    media = ((2 * n0 * n1) / n) + 1
    varianza = (2 * n0 * n1 * (2 * n0 * n1 - n)) / ((n ** 2) * (n - 1))
    z = (corridas - media) / math.sqrt(varianza)
    z_critico = z_bilateral(alpha)

    decision = "No se rechaza H₀" if abs(z) <= z_critico else "Se rechaza H₀"

    tabla = []

    for i, valor in enumerate(numeros, start=1):
        tabla.append({
            "i": i,
            "r_i": redondear(valor),
            "Clasificación": "Arriba" if valor >= punto_corte else "Abajo",
            "Binario": 1 if valor >= punto_corte else 0
        })

    return {
        "titulo": "Prueba de Corridas",
        "formula": "Z = (C − μC) / σC",
        "resumen": {
            "n": n,
            "Valores arriba": n1,
            "Valores abajo": n0,
            "Corridas": corridas,
            "Media esperada": redondear(media),
            "Varianza": redondear(varianza),
            "Z calculado": redondear(z),
            "Z crítico": redondear(z_critico),
            "Decisión": decision
        },
        "tabla": tabla,
        "procedimiento": [
            "Se clasifican los números respecto al punto de corte.",
            "Se cuenta cuántas veces cambia la secuencia entre arriba y abajo.",
            "Se calcula el número de corridas observadas.",
            "Se compara el estadístico Z con el valor crítico."
        ],
        "interpretacion": "Esta prueba ayuda a evaluar independencia. Una secuencia con muy pocas o demasiadas corridas puede indicar falta de aleatoriedad."
    }


def montecarlo(datos):
    resultados = parsear_items(datos.get("resultados", "Bajo,Medio,Alto"))
    probabilidades = normalizar_probabilidades(parsear_numeros(datos.get("probabilidades", "0.3 0.5 0.2")))

    if len(resultados) != len(probabilidades):
        raise ValueError("La cantidad de resultados debe coincidir con las probabilidades.")

    aleatorios_texto = str(datos.get("aleatorios", "")).strip()
    repeticiones = int(float(datos.get("repeticiones", 10)))
    semilla = int(float(datos.get("semilla", 123)))

    if aleatorios_texto:
        aleatorios = parsear_numeros(aleatorios_texto)
    else:
        generador = random.Random(semilla)
        aleatorios = [generador.random() for _ in range(repeticiones)]

    acumulado = 0
    intervalos = []

    for resultado, prob in zip(resultados, probabilidades):
        li = acumulado
        acumulado += prob
        intervalos.append((li, acumulado, resultado))

    tabla_intervalos = []

    for li, ls, resultado in intervalos:
        tabla_intervalos.append({
            "Resultado": resultado,
            "Límite menor": redondear(li),
            "Límite superior": redondear(ls)
        })

    simulacion = []
    conteo = {resultado: 0 for resultado in resultados}

    for i, r in enumerate(aleatorios, start=1):

        if r < 0 or r > 1:
            raise ValueError("Los números aleatorios deben estar entre 0 y 1.")

        elegido = intervalos[-1][2]

        for li, ls, resultado in intervalos:
            if li <= r < ls or (r == 1 and ls == 1):
                elegido = resultado
                break

        conteo[elegido] += 1

        simulacion.append({
            "i": i,
            "r_i": redondear(r),
            "Resultado simulado": elegido
        })

    resumen = {
        "Repeticiones": len(aleatorios),
        "Resultado más frecuente": max(conteo, key=conteo.get),
        "Frecuencia máxima": max(conteo.values())
    }

    return {
        "titulo": "Simulación Monte Carlo",
        "formula": "rᵢ se compara con intervalos acumulados de probabilidad",
        "resumen": resumen,
        "tablas": [
            {"titulo": "Tabla de límites", "filas": tabla_intervalos},
            {"titulo": "Simulación", "filas": simulacion},
            {"titulo": "Frecuencias obtenidas", "filas": [{"Resultado": k, "Frecuencia": v} for k, v in conteo.items()]}
        ],
        "procedimiento": [
            "Se construyen intervalos acumulados con las probabilidades.",
            "Se generan o ingresan números aleatorios.",
            "Cada número aleatorio se ubica en un intervalo.",
            "El intervalo determina el resultado simulado.",
            "Finalmente se cuentan las frecuencias obtenidas."
        ],
        "interpretacion": "Monte Carlo permite representar escenarios con incertidumbre. Al aumentar las repeticiones, las frecuencias simuladas tienden a aproximarse a las probabilidades ingresadas."
    }


def _parsear_escenarios(texto):
    if not texto or not str(texto).strip():
        texto = """
Escenario actual;60;25;15
Recordatorios por WhatsApp;70;20;10
Crisis económica;45;35;20
"""

    escenarios = []

    for linea in str(texto).strip().splitlines():
        partes = [p.strip() for p in linea.replace(",", ";").split(";") if p.strip()]

        if len(partes) != 4:
            raise ValueError("Cada escenario debe tener: Nombre;Puntual;Retraso;No paga")

        nombre = partes[0]
        puntual = _porcentaje(partes[1])
        retraso = _porcentaje(partes[2])
        no_paga = _porcentaje(partes[3])

        total = puntual + retraso + no_paga

        if total <= 0:
            raise ValueError("Los porcentajes de un escenario deben sumar un valor positivo.")

        puntual = puntual / total
        retraso = retraso / total
        no_paga = no_paga / total

        escenarios.append((nombre, puntual, retraso, no_paga))

    return escenarios


def pensiones(datos):
    estudiantes = int(float(datos.get("estudiantes", 1000)))
    pension = float(datos.get("pension", 700))
    mora = _porcentaje(datos.get("mora", 5))
    escenarios = _parsear_escenarios(datos.get("escenarios", ""))

    tabla = []

    for nombre, p_puntual, p_retraso, p_no_paga in escenarios:
        puntual = estudiantes * p_puntual
        retraso = estudiantes * p_retraso
        no_paga = estudiantes * p_no_paga

        rec_puntual = puntual * pension
        rec_retraso = retraso * pension * (1 + mora)
        deuda = no_paga * pension
        total = rec_puntual + rec_retraso

        tabla.append({
            "Escenario": nombre,
            "Pagan puntual": round(puntual),
            "Pagan con retraso": round(retraso),
            "No pagan": round(no_paga),
            "Recaudación puntual": round(rec_puntual, 2),
            "Recaudación con retraso": round(rec_retraso, 2),
            "Recaudación total": round(total, 2),
            "Deuda pendiente": round(deuda, 2)
        })

    mejor = max(tabla, key=lambda x: x["Recaudación total"])

    return {
        "titulo": "Modelo de Cobro de Pensiones Universitarias",
        "formula": "Recaudación total = pago puntual + pago con retraso; deuda = no pagan · pensión",
        "resumen": {
            "Estudiantes": estudiantes,
            "Pensión": pension,
            "Mora": f"{round(mora * 100, 2)}%",
            "Mejor escenario": mejor["Escenario"],
            "Mayor recaudación": mejor["Recaudación total"]
        },
        "tabla": tabla,
        "procedimiento": [
            "Se ingresan los estudiantes, pensión mensual y porcentaje de mora.",
            "Cada escenario se divide en pago puntual, pago con retraso y no pago.",
            "Se calcula la recaudación puntual.",
            "Se calcula la recaudación con mora.",
            "Se calcula la deuda pendiente.",
            "Se comparan los escenarios."
        ],
        "interpretacion": "El modelo permite cambiar cualquier porcentaje de comportamiento de pago y comparar cómo afecta a la recaudación mensual."
    }


def _valor_vector(vector, indice, frontera="cero"):
    n = len(vector)

    if 0 <= indice < n:
        return vector[indice]

    if str(frontera).lower() in ["periodica", "periódica", "circular"]:
        return vector[indice % n]

    return 0


def automata_unidimensional(datos):
    estado = str(datos.get("estado", "10110011"))
    pasos = int(float(datos.get("pasos", 4)))
    regla = str(datos.get("regla", "suma_mod2")).strip().lower()
    posicion = int(float(datos.get("posicion", 3)))
    frontera = str(datos.get("frontera", "cero")).strip().lower()

    estado_actual = [int(x) for x in re.findall(r"[01]", estado)]

    if not estado_actual:
        raise ValueError("El estado inicial debe contener ceros y unos.")

    generaciones = [{"generacion": "A^0", "matriz": [estado_actual[:]]}]
    detalles = []

    for t in range(1, pasos + 1):
        nuevo_vector = []

        if regla in ["suma_mod2", "mod2", "modulo2", "módulo2"]:
            for i in range(len(estado_actual)):
                izquierda = _valor_vector(estado_actual, i - 1, frontera)
                centro = estado_actual[i]
                derecha = _valor_vector(estado_actual, i + 1, frontera)

                suma = izquierda + centro + derecha
                nuevo = suma % 2

                detalles.append({
                    "Paso": f"A^{t-1} → A^{t}",
                    "Celda": i + 1,
                    "Izquierda": izquierda,
                    "Centro": centro,
                    "Derecha": derecha,
                    "Suma": suma,
                    "mod 2": nuevo
                })

                nuevo_vector.append(nuevo)

            formula = "aᵢᵗ⁺¹ = (aᵢ₋₁ᵗ + aᵢᵗ + aᵢ₊₁ᵗ) mod 2"

        else:
            numero_regla = int(regla)

            if numero_regla < 0 or numero_regla > 255:
                raise ValueError("La regla Wolfram debe estar entre 0 y 255.")

            bits = format(numero_regla, "08b")
            orden = ["111", "110", "101", "100", "011", "010", "001", "000"]
            mapa = {patron: int(salida) for patron, salida in zip(orden, bits)}

            for i in range(len(estado_actual)):
                izquierda = _valor_vector(estado_actual, i - 1, frontera)
                centro = estado_actual[i]
                derecha = _valor_vector(estado_actual, i + 1, frontera)

                patron = f"{izquierda}{centro}{derecha}"
                nuevo = mapa[patron]

                detalles.append({
                    "Paso": f"A^{t-1} → A^{t}",
                    "Celda": i + 1,
                    "Vecindad": patron,
                    "Salida regla": nuevo
                })

                nuevo_vector.append(nuevo)

            formula = "Regla Wolfram: se evalúa la vecindad 111,110,101,100,011,010,001,000."

        estado_actual = nuevo_vector
        generaciones.append({"generacion": f"A^{t}", "matriz": [estado_actual[:]]})

    valor_posicion = estado_actual[posicion - 1] if 1 <= posicion <= len(estado_actual) else None

    return {
        "titulo": "Autómata Celular Unidimensional",
        "formula": formula,
        "resumen": {
            "Estado inicial": "".join(str(x) for x in generaciones[0]["matriz"][0]),
            "Pasos calculados": pasos,
            "Frontera": frontera,
            "Posición solicitada": posicion,
            f"a_{posicion}^{pasos}": valor_posicion
        },
        "matrices": generaciones,
        "tablas": [{"titulo": "Cálculo celda por celda", "filas": detalles[:500]}],
        "procedimiento": [
            "Se toma el estado inicial.",
            "Cada celda observa izquierda, centro y derecha.",
            "Se aplica la regla elegida.",
            "Todos los valores se calculan usando la generación anterior.",
            "La nueva fila forma la siguiente generación."
        ],
        "interpretacion": "Este módulo resuelve autómatas de una fila con cualquier condición inicial, frontera, número de pasos y regla."
    }


def _valor_matriz(matriz, fila, columna, frontera="cero"):
    filas = len(matriz)
    columnas = len(matriz[0])

    if 0 <= fila < filas and 0 <= columna < columnas:
        return matriz[fila][columna]

    if str(frontera).lower() in ["periodica", "periódica", "circular"]:
        return matriz[fila % filas][columna % columnas]

    return 0


def contar_vecinos_moore(matriz, fila, columna, frontera="cero"):
    suma = 0

    for df in [-1, 0, 1]:
        for dc in [-1, 0, 1]:

            if df == 0 and dc == 0:
                continue

            suma += _valor_matriz(matriz, fila + df, columna + dc, frontera)

    return suma


def automata_moore(datos):
    matriz = parsear_matriz(datos.get("matriz", "1 0 1\n1 1 0\n1 1 1"))
    pasos = int(float(datos.get("pasos", 4)))
    frontera = str(datos.get("frontera", "cero")).strip().lower()

    generaciones = [{"generacion": "C^0", "matriz": [fila[:] for fila in matriz]}]
    detalles = []

    for t in range(1, pasos + 1):
        nueva = []

        for i in range(len(matriz)):
            fila_nueva = []

            for j in range(len(matriz[0])):
                vecinos = contar_vecinos_moore(matriz, i, j, frontera)
                nuevo = 1 if vecinos in [2, 3] else 0

                detalles.append({
                    "Paso": f"C^{t-1} → C^{t}",
                    "Celda": f"({i+1},{j+1})",
                    "Vecinos con 1": vecinos,
                    "Nuevo valor": nuevo
                })

                fila_nueva.append(nuevo)

            nueva.append(fila_nueva)

        matriz = nueva
        generaciones.append({"generacion": f"C^{t}", "matriz": [fila[:] for fila in matriz]})

    return {
        "titulo": "Autómata Bidimensional con Vecindad de Moore",
        "formula": "aᵢⱼⁿ⁺¹ = 1 si la suma de sus 8 vecinas es 2 o 3; en otro caso 0",
        "resumen": {
            "Pasos calculados": pasos,
            "Frontera": frontera,
            "Filas": len(matriz),
            "Columnas": len(matriz[0])
        },
        "matrices": generaciones,
        "tablas": [{"titulo": "Conteo de vecinos por celda", "filas": detalles[:500]}],
        "procedimiento": [
            "Cada celda observa sus 8 vecinas.",
            "La celda central no se cuenta como vecina.",
            "Si tiene 2 o 3 vecinas activas, el nuevo valor será 1.",
            "En otro caso, será 0.",
            "Toda la matriz se actualiza simultáneamente."
        ],
        "interpretacion": "Permite resolver matrices binarias con cualquier tamaño y cantidad de generaciones."
    }


def automata_mod2(datos):
    matriz = parsear_matriz(datos.get("matriz", "1 0 1\n1 1 0\n1 1 1"))
    pasos = int(float(datos.get("pasos", 3)))
    fila_objetivo = int(float(datos.get("fila", 2)))
    columna_objetivo = int(float(datos.get("columna", 3)))
    frontera = str(datos.get("frontera", "cero")).strip().lower()

    generaciones = [{"generacion": "A^0", "matriz": [fila[:] for fila in matriz]}]
    detalles = []

    for t in range(1, pasos + 1):
        nueva = []

        for i in range(len(matriz)):
            fila_nueva = []

            for j in range(len(matriz[0])):
                izquierda = _valor_matriz(matriz, i, j - 1, frontera)
                derecha = _valor_matriz(matriz, i, j + 1, frontera)
                arriba = _valor_matriz(matriz, i - 1, j, frontera)
                abajo = _valor_matriz(matriz, i + 1, j, frontera)

                suma = izquierda + 2 * arriba + 2 * abajo + derecha
                nuevo = suma % 2

                detalles.append({
                    "Paso": f"A^{t-1} → A^{t}",
                    "Celda": f"({i+1},{j+1})",
                    "Izquierda": izquierda,
                    "Arriba x2": 2 * arriba,
                    "Abajo x2": 2 * abajo,
                    "Derecha": derecha,
                    "Suma": suma,
                    "mod 2": nuevo
                })

                fila_nueva.append(nuevo)

            nueva.append(fila_nueva)

        matriz = nueva
        generaciones.append({"generacion": f"A^{t}", "matriz": [fila[:] for fila in matriz]})

    valor = None

    if 1 <= fila_objetivo <= len(matriz) and 1 <= columna_objetivo <= len(matriz[0]):
        valor = matriz[fila_objetivo - 1][columna_objetivo - 1]

    return {
        "titulo": "Autómata Bidimensional Módulo 2",
        "formula": "aᵢⱼᵗ⁺¹ = (izquierda + 2·arriba + 2·abajo + derecha) mod 2",
        "resumen": {
            "Pasos calculados": pasos,
            "Frontera": frontera,
            "Fila solicitada": fila_objetivo,
            "Columna solicitada": columna_objetivo,
            f"a_{fila_objetivo},{columna_objetivo}^{pasos}": valor
        },
        "matrices": generaciones,
        "tablas": [{"titulo": "Cálculo celda por celda", "filas": detalles[:500]}],
        "procedimiento": [
            "Se toma la matriz inicial.",
            "Cada celda usa izquierda, arriba, abajo y derecha.",
            "Arriba y abajo se multiplican por 2.",
            "Se suma y se aplica módulo 2.",
            "La matriz completa se actualiza simultáneamente."
        ],
        "interpretacion": "Permite resolver reglas módulo 2 para cualquier matriz inicial, frontera y posición solicitada."
    }


def juego_vida(datos):
    matriz = parsear_matriz(datos.get("matriz", "0 1 0\n1 1 0\n0 0 0"))
    pasos = int(float(datos.get("pasos", 3)))
    frontera = str(datos.get("frontera", "cero")).strip().lower()

    generaciones = [{"generacion": "G^0", "matriz": [fila[:] for fila in matriz]}]
    detalles = []

    for t in range(1, pasos + 1):
        nueva = []

        for i in range(len(matriz)):
            fila_nueva = []

            for j in range(len(matriz[0])):
                estado_actual = matriz[i][j]
                vecinos = contar_vecinos_moore(matriz, i, j, frontera)

                if estado_actual == 0 and vecinos == 3:
                    nuevo = 1
                    decision = "Nace"
                elif estado_actual == 1 and vecinos in [2, 3]:
                    nuevo = 1
                    decision = "Sobrevive"
                elif estado_actual == 1 and vecinos < 2:
                    nuevo = 0
                    decision = "Muere por soledad"
                elif estado_actual == 1 and vecinos > 3:
                    nuevo = 0
                    decision = "Muere por sobrepoblación"
                else:
                    nuevo = 0
                    decision = "Sigue muerta"

                detalles.append({
                    "Paso": f"G^{t-1} → G^{t}",
                    "Celda": f"({i+1},{j+1})",
                    "Estado actual": estado_actual,
                    "Vecinas vivas": vecinos,
                    "Decisión": decision,
                    "Nuevo valor": nuevo
                })

                fila_nueva.append(nuevo)

            nueva.append(fila_nueva)

        matriz = nueva
        generaciones.append({"generacion": f"G^{t}", "matriz": [fila[:] for fila in matriz]})

    vivas_finales = sum(sum(fila) for fila in matriz)

    return {
        "titulo": "Juego de la Vida",
        "formula": "Nace con 3 vecinas vivas; sobrevive con 2 o 3; muere por soledad o sobrepoblación.",
        "resumen": {
            "Generaciones calculadas": pasos,
            "Frontera": frontera,
            "Células vivas finales": vivas_finales,
            "Filas": len(matriz),
            "Columnas": len(matriz[0])
        },
        "matrices": generaciones,
        "tablas": [{"titulo": "Decisión por celda", "filas": detalles[:500]}],
        "procedimiento": [
            "Se parte de la matriz inicial.",
            "Para cada celda se cuentan las 8 vecinas de Moore.",
            "Una célula muerta nace si tiene exactamente 3 vecinas vivas.",
            "Una célula viva sobrevive si tiene 2 o 3 vecinas vivas.",
            "Las demás células mueren o permanecen muertas.",
            "Todas las celdas se actualizan al mismo tiempo."
        ],
        "interpretacion": "Este módulo funciona con cualquier matriz inicial, cantidad de generaciones y tipo de frontera."
    }


def _clasificar_ruleta(resultado):
    resultado = str(resultado)
    rojos = set(str(x) for x in [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36])

    if resultado in ["0", "00"]:
        return {
            "color": "verde",
            "paridad": "sin paridad",
            "docena": "especial",
            "mitad": "especial"
        }

    numero = int(resultado)

    return {
        "color": "rojo" if resultado in rojos else "negro",
        "paridad": "par" if numero % 2 == 0 else "impar",
        "docena": "primera docena" if numero <= 12 else "segunda docena" if numero <= 24 else "tercera docena",
        "mitad": "1-18" if numero <= 18 else "19-36"
    }


def _evaluar_apuesta_ruleta(resultado, tipo, valor):
    tipo = str(tipo).lower().strip()
    valor = str(valor).lower().strip()
    clasificacion = _clasificar_ruleta(resultado)

    if tipo in ["pleno", "numero", "número"]:
        return str(resultado).lower() == valor, 35

    if tipo in ["rojo", "negro"]:
        return clasificacion["color"] == tipo, 1

    if tipo in ["par", "impar"]:
        return clasificacion["paridad"] == tipo, 1

    if tipo in ["1-18", "menor"]:
        return clasificacion["mitad"] == "1-18", 1

    if tipo in ["19-36", "mayor"]:
        return clasificacion["mitad"] == "19-36", 1

    if tipo in ["primera", "primera docena", "docena1", "1ra docena"]:
        return clasificacion["docena"] == "primera docena", 2

    if tipo in ["segunda", "segunda docena", "docena2", "2da docena"]:
        return clasificacion["docena"] == "segunda docena", 2

    if tipo in ["tercera", "tercera docena", "docena3", "3ra docena"]:
        return clasificacion["docena"] == "tercera docena", 2

    raise ValueError("Tipo de apuesta no reconocido.")


def ruleta_montecarlo(datos):
    aleatorios_texto = str(datos.get("aleatorios", "")).strip()
    repeticiones = int(float(datos.get("repeticiones", 1)))
    semilla = int(float(datos.get("semilla", 123)))

    saldo = float(datos.get("saldo", 1000))
    apuesta = float(datos.get("apuesta", 10))
    tipo_apuesta = str(datos.get("tipo_apuesta", "rojo")).strip().lower()
    valor_apuesta = str(datos.get("valor_apuesta", "17")).strip().lower()

    if apuesta <= 0:
        raise ValueError("La apuesta debe ser mayor que cero.")

    if aleatorios_texto:
        aleatorios = parsear_numeros(aleatorios_texto)
    else:
        generador = random.Random(semilla)
        aleatorios = [generador.random() for _ in range(repeticiones)]

    resultados = ["00", "0"] + [str(i) for i in range(1, 37)]
    prob = 1 / 38

    tabla_limites = []
    acumulado = 0

    for resultado in resultados:
        li = acumulado
        ls = acumulado + prob
        acumulado = ls

        tabla_limites.append({
            "Resultado": resultado,
            "Límite menor": round(li, 6),
            "Límite superior": round(ls, 6)
        })

    tabla = []

    for i, r in enumerate(aleatorios, start=1):
        if r < 0 or r >= 1:
            raise ValueError("Los números aleatorios de ruleta deben estar en el intervalo [0,1).")

        indice = min(int(r / prob), 37)
        resultado = resultados[indice]
        clasificacion = _clasificar_ruleta(resultado)

        gana, multiplicador = _evaluar_apuesta_ruleta(resultado, tipo_apuesta, valor_apuesta)

        if gana:
            cambio = apuesta * multiplicador
            saldo += cambio
            estado_apuesta = "Gana"
        else:
            cambio = -apuesta
            saldo += cambio
            estado_apuesta = "Pierde"

        tabla.append({
            "Tiro": i,
            "r_i": round(r, 6),
            "Resultado": resultado,
            "Color": clasificacion["color"],
            "Paridad": clasificacion["paridad"],
            "Docena": clasificacion["docena"],
            "Apuesta": f"{tipo_apuesta} {valor_apuesta}",
            "Estado": estado_apuesta,
            "Cambio": round(cambio, 2),
            "Saldo": round(saldo, 2)
        })

    ultimo = tabla[-1]

    return {
        "titulo": "Ruleta Monte Carlo",
        "formula": "El intervalo (0,1) se divide en 38 partes iguales: 00, 0 y números del 1 al 36.",
        "resumen": {
            "Último resultado": ultimo["Resultado"],
            "Color": ultimo["Color"],
            "Paridad": ultimo["Paridad"],
            "Docena": ultimo["Docena"],
            "Estado de apuesta": ultimo["Estado"],
            "Saldo final": ultimo["Saldo"]
        },
        "tabla": tabla,
        "tablas": [{"titulo": "Límites acumulados de la ruleta", "filas": tabla_limites}],
        "procedimiento": [
            "Se divide el intervalo (0,1) en 38 intervalos iguales.",
            "Cada número aleatorio cae en uno de esos intervalos.",
            "El intervalo determina el resultado de la ruleta.",
            "El resultado se clasifica por color, paridad, docena y mitad.",
            "La apuesta modifica el saldo."
        ],
        "interpretacion": "La ruleta funciona como simulación Monte Carlo: cada giro usa un número pseudoaleatorio para producir un evento discreto."
    }


def resolver_calculadora(metodo, datos):
    metodos = {
        "cuadrados_medios": cuadrados_medios,
        "productos_medios": productos_medios,
        "multiplicador_constante": multiplicador_constante,
        "congruencial_lineal": congruencial_lineal,
        "congruencial_multiplicativo": congruencial_multiplicativo,
        "congruencial_aditivo": congruencial_aditivo,
        "congruencial_no_lineal": congruencial_no_lineal,
        "prueba_promedio": prueba_promedio,
        "prueba_varianza": prueba_varianza,
        "prueba_chi_cuadrada": prueba_chi_cuadrada,
        "prueba_ks": prueba_ks,
        "prueba_corridas": prueba_corridas,
        "limites_discretos": limites_discretos,
        "montecarlo": montecarlo,
        "ruleta_montecarlo": ruleta_montecarlo,
        "automata_1d": automata_unidimensional,
        "automata_moore": automata_moore,
        "automata_mod2": automata_mod2,
        "juego_vida": juego_vida,
        "pensiones": pensiones
    }

    if metodo not in metodos:
        raise ValueError("Método no reconocido.")

    return metodos[metodo](datos)