import math


def convertir_numero(valor, nombre, minimo=None, maximo=None):
    try:
        numero = float(valor)
    except:
        raise ValueError(f"{nombre} debe ser un número válido.")

    if minimo is not None and numero < minimo:
        raise ValueError(f"{nombre} debe ser mayor o igual a {minimo}.")

    if maximo is not None and numero > maximo:
        raise ValueError(f"{nombre} debe ser menor o igual a {maximo}.")

    return numero


def interpretar_resultado(stock_inicial, procesamiento_inicial, stock_final, procesamiento_final):
    if stock_final < stock_inicial and procesamiento_final > procesamiento_inicial:
        return "La planta incrementó su nivel de procesamiento, pero consumió una parte importante del stock disponible. Esto muestra un escenario de alta producción con riesgo de reducción de inventario."

    if stock_final > stock_inicial and procesamiento_final < procesamiento_inicial:
        return "El stock de quinua aumentó mientras el procesamiento disminuyó. Esto puede representar acumulación de inventario por baja capacidad operativa o menor demanda."

    if stock_final > stock_inicial and procesamiento_final > procesamiento_inicial:
        return "Tanto el stock como el procesamiento aumentaron. El sistema muestra una condición favorable, donde la llegada de quinua sostiene el crecimiento de la producción."

    if stock_final < stock_inicial and procesamiento_final < procesamiento_inicial:
        return "El stock y el procesamiento disminuyeron. Esto puede indicar un escenario desfavorable, con menor disponibilidad de materia prima y reducción de actividad productiva."

    return "El sistema muestra un comportamiento relativamente estable entre el stock disponible y el nivel de procesamiento."


def simular_lotka_quinua(
    stock_inicial=10000,
    procesamiento_inicial=2000,
    alpha=0.12,
    beta=0.00002,
    delta=0.00001,
    gamma=0.08,
    tiempo_total=120,
    paso=0.1
):
    stock_inicial = convertir_numero(stock_inicial, "Stock inicial", 1)
    procesamiento_inicial = convertir_numero(procesamiento_inicial, "Procesamiento inicial", 1)

    alpha = convertir_numero(alpha, "Tasa de llegada de quinua", 0)
    beta = convertir_numero(beta, "Tasa de consumo por procesamiento", 0)
    delta = convertir_numero(delta, "Tasa de conversión en producción", 0)
    gamma = convertir_numero(gamma, "Tasa de reducción por mantenimiento o fallas", 0)

    tiempo_total = convertir_numero(tiempo_total, "Tiempo total", 1, 1000)
    paso = convertir_numero(paso, "Paso de tiempo", 0.01, 10)

    iteraciones = int(tiempo_total / paso)

    if iteraciones > 10000:
        raise ValueError("Demasiadas iteraciones. Aumenta el paso de tiempo o reduce el tiempo total.")

    x = stock_inicial
    y = procesamiento_inicial

    historial = []

    for i in range(iteraciones + 1):
        tiempo = i * paso

        dxdt = alpha * x - beta * x * y
        dydt = delta * x * y - gamma * y

        historial.append({
            "tiempo": round(tiempo, 4),
            "stock": round(x, 4),
            "procesamiento": round(y, 4),
            "dxdt": round(dxdt, 4),
            "dydt": round(dydt, 4)
        })

        x = x + dxdt * paso
        y = y + dydt * paso

        x = max(x, 0)
        y = max(y, 0)

        if not math.isfinite(x) or not math.isfinite(y) or x > 1_000_000_000 or y > 1_000_000_000:
            raise ValueError("Los parámetros generan valores demasiado altos. Reduce las tasas o el tiempo total.")

    stocks = [dato["stock"] for dato in historial]
    procesamientos = [dato["procesamiento"] for dato in historial]

    stock_final = stocks[-1]
    procesamiento_final = procesamientos[-1]

    equilibrio_stock = gamma / delta if delta > 0 else None
    equilibrio_procesamiento = alpha / beta if beta > 0 else None

    resumen = {
        "stock_final": round(stock_final, 2),
        "procesamiento_final": round(procesamiento_final, 2),
        "stock_maximo": round(max(stocks), 2),
        "stock_minimo": round(min(stocks), 2),
        "procesamiento_maximo": round(max(procesamientos), 2),
        "procesamiento_minimo": round(min(procesamientos), 2),
        "stock_promedio": round(sum(stocks) / len(stocks), 2),
        "procesamiento_promedio": round(sum(procesamientos) / len(procesamientos), 2),
        "equilibrio_stock": round(equilibrio_stock, 2) if equilibrio_stock else "No definido",
        "equilibrio_procesamiento": round(equilibrio_procesamiento, 2) if equilibrio_procesamiento else "No definido",
        "interpretacion": interpretar_resultado(
            stock_inicial,
            procesamiento_inicial,
            stock_final,
            procesamiento_final
        )
    }

    return {
        "parametros": {
            "stock_inicial": stock_inicial,
            "procesamiento_inicial": procesamiento_inicial,
            "alpha": alpha,
            "beta": beta,
            "delta": delta,
            "gamma": gamma,
            "tiempo_total": tiempo_total,
            "paso": paso,
            "iteraciones": iteraciones
        },
        "historial": historial,
        "resumen": resumen,
        "ecuaciones": {
            "dxdt": "dx/dt = αx - βxy",
            "dydt": "dy/dt = δxy - γy"
        }
    }