from flask import Flask, render_template, request, jsonify

from modulos.covid.simulacion import simular_covid
from modulos.proyecto3.proyecto3 import simular_lotka_quinua
from modulos.calculadora.calculadora import resolver_calculadora

app = Flask(__name__)


@app.route("/")
def inicio():
    return render_template("index.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/calculadora")
def calculadora():
    return render_template("calculadora.html")


@app.route("/covid")
def covid():
    return render_template("covid.html")


@app.route("/proyecto3")
def proyecto3():
    return render_template("proyecto3.html")


@app.route("/biblioteca")
def biblioteca():
    return render_template("biblioteca.html")


@app.route("/acerca")
def acerca():
    return render_template("acerca.html")


@app.route("/api/calculadora/resolver", methods=["POST"])
def api_calculadora_resolver():
    try:
        datos = request.get_json(silent=True) or {}
        metodo = datos.get("metodo")
        parametros = datos.get("parametros", {})

        resultado = resolver_calculadora(metodo, parametros)

        return jsonify({
            "ok": True,
            "resultado": resultado
        })

    except Exception as error:
        return jsonify({
            "ok": False,
            "error": str(error)
        }), 400


@app.route("/api/covid/simular", methods=["POST"])
def api_covid_simular():
    try:
        datos = request.get_json(silent=True) or {}

        resultado = simular_covid(
            tamano=datos.get("tamano", 25),
            infectados_iniciales=datos.get("infectados_iniciales", 5),
            prob_contagio=datos.get("prob_contagio", 25),
            dias_recuperacion=datos.get("dias_recuperacion", 8),
            prob_fallecimiento=datos.get("prob_fallecimiento", 2),
            prob_vacunacion=datos.get("prob_vacunacion", 1),
            dias=datos.get("dias", 40),
            semilla=datos.get("semilla", 123)
        )

        return jsonify({
            "ok": True,
            "resultado": resultado
        })

    except Exception as error:
        return jsonify({
            "ok": False,
            "error": str(error)
        }), 400


@app.route("/api/proyecto3/simular", methods=["POST"])
def api_proyecto3_simular():
    try:
        datos = request.get_json(silent=True) or {}

        resultado = simular_lotka_quinua(
            stock_inicial=datos.get("stock_inicial", 10000),
            procesamiento_inicial=datos.get("procesamiento_inicial", 2000),
            alpha=datos.get("alpha", 0.12),
            beta=datos.get("beta", 0.00002),
            delta=datos.get("delta", 0.00001),
            gamma=datos.get("gamma", 0.08),
            tiempo_total=datos.get("tiempo_total", 120),
            paso=datos.get("paso", 0.1)
        )

        return jsonify({
            "ok": True,
            "resultado": resultado
        })

    except Exception as error:
        return jsonify({
            "ok": False,
            "error": str(error)
        }), 400


if __name__ == "__main__":
    app.run(debug=True)