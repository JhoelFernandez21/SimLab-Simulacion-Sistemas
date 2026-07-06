let graficaProyecto3 = null;

document.addEventListener("DOMContentLoaded", () => {

    const formProyecto3 = document.getElementById("formProyecto3");

    if (!formProyecto3) {
        return;
    }

    formProyecto3.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        await ejecutarProyecto3();
    });

});


function valorNumerico(id, defecto) {
    const elemento = document.getElementById(id);

    if (!elemento || elemento.value === "") {
        return defecto;
    }

    return Number(elemento.value);
}


function formato(numero) {
    return Number(numero).toLocaleString("es-BO", {
        maximumFractionDigits: 2
    });
}


async function ejecutarProyecto3() {

    const estado = document.getElementById("estadoProyecto3");
    estado.textContent = "Simulando modelo Lotka-Volterra...";

    const datosEntrada = {
        stock_inicial: valorNumerico("stockInicial", 10000),
        procesamiento_inicial: valorNumerico("procesamientoInicial", 2000),
        alpha: valorNumerico("alpha", 0.12),
        beta: valorNumerico("beta", 0.00002),
        delta: valorNumerico("delta", 0.00001),
        gamma: valorNumerico("gamma", 0.08),
        tiempo_total: valorNumerico("tiempoTotal", 120),
        paso: valorNumerico("pasoTiempo", 0.1)
    };

    try {

        const respuesta = await fetch("/api/proyecto3/simular", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datosEntrada)
        });

        const datos = await respuesta.json();

        if (!datos.ok) {
            throw new Error(datos.error || "No se pudo ejecutar la simulación.");
        }

        const resultado = datos.resultado;

        pintarResumenProyecto3(resultado);
        construirGraficaProyecto3(resultado);
        construirTablaProyecto3(resultado);

        estado.textContent = "Simulación generada correctamente.";

    } catch (error) {
        estado.textContent = error.message;
    }
}


function pintarResumenProyecto3(resultado) {

    const resumen = resultado.resumen;

    document.getElementById("stockFinal").textContent = formato(resumen.stock_final);
    document.getElementById("procesamientoFinal").textContent = formato(resumen.procesamiento_final);
    document.getElementById("stockMaximo").textContent = formato(resumen.stock_maximo);
    document.getElementById("procesamientoMaximo").textContent = formato(resumen.procesamiento_maximo);

    document.getElementById("interpretacionProyecto3").textContent = resumen.interpretacion;
}


function construirGraficaProyecto3(resultado) {

    const canvas = document.getElementById("graficaProyecto3");

    if (!canvas || typeof Chart === "undefined") {
        return;
    }

    if (graficaProyecto3) {
        graficaProyecto3.destroy();
    }

    const historial = resultado.historial;

    graficaProyecto3 = new Chart(canvas, {
        type: "line",
        data: {
            labels: historial.map(dato => dato.tiempo),
            datasets: [
                {
                    label: "Stock de quinua (kg)",
                    data: historial.map(dato => dato.stock),
                    borderColor: "#57c7ff",
                    backgroundColor: "rgba(87,199,255,.15)",
                    yAxisID: "yStock",
                    tension: .35
                },
                {
                    label: "Procesamiento (kg/día)",
                    data: historial.map(dato => dato.procesamiento),
                    borderColor: "#7d7cff",
                    backgroundColor: "rgba(125,124,255,.15)",
                    yAxisID: "yProcesamiento",
                    tension: .35
                }
            ]
        },
        options: {
            responsive: true,
            interaction: {
                mode: "index",
                intersect: false
            },
            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: "Tiempo",
                        color: "#ffffff"
                    },
                    ticks: {
                        color: "#cfd8dc"
                    },
                    grid: {
                        color: "rgba(255,255,255,.08)"
                    }
                },
                yStock: {
                    type: "linear",
                    position: "left",
                    title: {
                        display: true,
                        text: "Stock de quinua",
                        color: "#57c7ff"
                    },
                    ticks: {
                        color: "#cfd8dc"
                    },
                    grid: {
                        color: "rgba(255,255,255,.08)"
                    }
                },
                yProcesamiento: {
                    type: "linear",
                    position: "right",
                    title: {
                        display: true,
                        text: "Procesamiento",
                        color: "#7d7cff"
                    },
                    ticks: {
                        color: "#cfd8dc"
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}


function construirTablaProyecto3(resultado) {

    const cuerpoTabla = document.getElementById("tablaProyecto3");

    if (!cuerpoTabla) {
        return;
    }

    cuerpoTabla.innerHTML = "";

    const historial = resultado.historial;
    const salto = Math.max(1, Math.ceil(historial.length / 150));

    historial.forEach((dato, indice) => {

        if (indice % salto !== 0 && indice !== historial.length - 1) {
            return;
        }

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${formato(dato.tiempo)}</td>
            <td>${formato(dato.stock)}</td>
            <td>${formato(dato.procesamiento)}</td>
            <td>${formato(dato.dxdt)}</td>
            <td>${formato(dato.dydt)}</td>
        `;

        cuerpoTabla.appendChild(fila);
    });
}