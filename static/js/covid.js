let covidDatos = null;
let covidDiaActual = 0;
let covidTimer = null;
let covidGrafica = null;

document.addEventListener("DOMContentLoaded", () => {

    const formCovid = document.getElementById("formCovid");

    if (!formCovid) {
        return;
    }

    formCovid.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        await ejecutarSimulacionCovid();
    });

    document.getElementById("btnPlayCovid").addEventListener("click", reproducirCovid);
    document.getElementById("btnPausarCovid").addEventListener("click", pausarCovid);
    document.getElementById("btnReiniciarCovid").addEventListener("click", reiniciarCovid);

    document.getElementById("btnDiaAnterior").addEventListener("click", () => cambiarDiaCovid(-1));
    document.getElementById("btnDiaSiguiente").addEventListener("click", () => cambiarDiaCovid(1));

    document.getElementById("sliderDiaCovid").addEventListener("input", (evento) => {
        pintarDiaCovid(Number(evento.target.value));
    });

});


function obtenerValorNumerico(id, valorDefecto) {
    const elemento = document.getElementById(id);

    if (!elemento || elemento.value === "") {
        return valorDefecto;
    }

    return Number(elemento.value);
}


async function ejecutarSimulacionCovid() {

    pausarCovid();

    const estado = document.getElementById("estadoSimulacion");

    estado.textContent = "Simulando...";

    const datosEntrada = {
        tamano: obtenerValorNumerico("tamanoCovid", 25),
        infectados_iniciales: obtenerValorNumerico("infectadosCovid", 5),
        prob_contagio: obtenerValorNumerico("contagioCovid", 25),
        dias_recuperacion: obtenerValorNumerico("recuperacionCovid", 8),
        prob_fallecimiento: obtenerValorNumerico("fallecimientoCovid", 2),
        prob_vacunacion: obtenerValorNumerico("vacunacionCovid", 1),
        dias: obtenerValorNumerico("diasCovid", 40),
        semilla: obtenerValorNumerico("semillaCovid", 123)
    };

    try {

        const respuesta = await fetch("/api/covid/simular", {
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

        covidDatos = datos.resultado;
        covidDiaActual = 0;

        const slider = document.getElementById("sliderDiaCovid");
        slider.max = covidDatos.historial.length - 1;
        slider.value = 0;

        document.getElementById("totalDiasCovid").textContent = covidDatos.historial.length - 1;

        pintarDiaCovid(0);
        construirGraficaCovid();
        construirTablaCovid();
        pintarResumenGeneralCovid();

        estado.textContent = "Simulación generada correctamente.";

    } catch (error) {
        estado.textContent = error.message;
    }
}


function pintarDiaCovid(indice) {

    if (!covidDatos) {
        return;
    }

    indice = Math.max(0, Math.min(indice, covidDatos.historial.length - 1));
    covidDiaActual = indice;

    const paso = covidDatos.historial[indice];
    const matriz = paso.matriz;
    const estadisticas = paso.estadisticas;
    const tamano = covidDatos.parametros.tamano;

    document.getElementById("diaActualCovid").textContent = paso.dia;
    document.getElementById("sliderDiaCovid").value = indice;

    document.getElementById("statSanos").textContent = estadisticas.sanos;
    document.getElementById("statInfectados").textContent = estadisticas.infectados;
    document.getElementById("statRecuperados").textContent = estadisticas.recuperados;
    document.getElementById("statFallecidos").textContent = estadisticas.fallecidos;
    document.getElementById("statVacunados").textContent = estadisticas.vacunados || 0;

    const tablero = document.getElementById("tableroCovid");

    tablero.innerHTML = "";
    tablero.style.gridTemplateColumns = `repeat(${tamano}, minmax(0, 1fr))`;

    const fragmento = document.createDocumentFragment();

    matriz.forEach(fila => {
        fila.forEach(estado => {
            const celda = document.createElement("div");
            celda.className = `celda-covid ${claseEstadoCovid(estado)}`;
            fragmento.appendChild(celda);
        });
    });

    tablero.appendChild(fragmento);
}


function claseEstadoCovid(estado) {
    if (estado === "S") return "celda-sano";
    if (estado === "I") return "celda-infectado";
    if (estado === "R") return "celda-recuperado";
    if (estado === "F") return "celda-fallecido";
    if (estado === "V") return "celda-vacunado";
    return "";
}


function cambiarDiaCovid(cambio) {
    if (!covidDatos) return;
    pintarDiaCovid(covidDiaActual + cambio);
}


function reproducirCovid() {
    if (!covidDatos) return;

    pausarCovid();

    covidTimer = setInterval(() => {

        if (covidDiaActual >= covidDatos.historial.length - 1) {
            pausarCovid();
            return;
        }

        pintarDiaCovid(covidDiaActual + 1);

    }, 320);
}


function pausarCovid() {
    if (covidTimer) {
        clearInterval(covidTimer);
        covidTimer = null;
    }
}


function reiniciarCovid() {
    pausarCovid();

    if (!covidDatos) return;

    pintarDiaCovid(0);
}


function construirGraficaCovid() {

    const canvas = document.getElementById("graficaCovid");

    if (!canvas || !covidDatos) {
        return;
    }

    if (covidGrafica) {
        covidGrafica.destroy();
    }

    const historial = covidDatos.historial;

    covidGrafica = new Chart(canvas, {
        type: "line",
        data: {
            labels: historial.map(paso => `Día ${paso.dia}`),
            datasets: [
                {
                    label: "Sanos",
                    data: historial.map(paso => paso.estadisticas.sanos),
                    borderColor: "#22c55e",
                    backgroundColor: "rgba(34,197,94,.15)",
                    tension: .35
                },
                {
                    label: "Infectados",
                    data: historial.map(paso => paso.estadisticas.infectados),
                    borderColor: "#ef4444",
                    backgroundColor: "rgba(239,68,68,.15)",
                    tension: .35
                },
                {
                    label: "Recuperados",
                    data: historial.map(paso => paso.estadisticas.recuperados),
                    borderColor: "#38bdf8",
                    backgroundColor: "rgba(56,189,248,.15)",
                    tension: .35
                },
                {
                    label: "Fallecidos",
                    data: historial.map(paso => paso.estadisticas.fallecidos),
                    borderColor: "#94a3b8",
                    backgroundColor: "rgba(148,163,184,.15)",
                    tension: .35
                },
                {
                    label: "Vacunados",
                    data: historial.map(paso => paso.estadisticas.vacunados || 0),
                    borderColor: "#f59e0b",
                    backgroundColor: "rgba(245,158,11,.15)",
                    tension: .35
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "#cfd8dc"
                    },
                    grid: {
                        color: "rgba(255,255,255,.08)"
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#cfd8dc"
                    },
                    grid: {
                        color: "rgba(255,255,255,.08)"
                    }
                }
            }
        }
    });
}


function construirTablaCovid() {

    const cuerpoTabla = document.getElementById("tablaResumenCovid");

    if (!cuerpoTabla || !covidDatos) {
        return;
    }

    cuerpoTabla.innerHTML = "";

    covidDatos.historial.forEach(paso => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${paso.dia}</td>
            <td>${paso.estadisticas.sanos}</td>
            <td>${paso.estadisticas.infectados}</td>
            <td>${paso.estadisticas.recuperados}</td>
            <td>${paso.estadisticas.fallecidos}</td>
            <td>${paso.estadisticas.vacunados || 0}</td>
        `;

        cuerpoTabla.appendChild(fila);
    });
}


function pintarResumenGeneralCovid() {

    if (!covidDatos) {
        return;
    }

    const historial = covidDatos.historial;
    const poblacion = covidDatos.parametros.poblacion;

    let pico = -1;
    let diaPico = 0;

    historial.forEach(paso => {
        if (paso.estadisticas.infectados > pico) {
            pico = paso.estadisticas.infectados;
            diaPico = paso.dia;
        }
    });

    const final = covidDatos.resumen_final;
    const casosFinales = (final.infectados || 0) + (final.recuperados || 0) + (final.fallecidos || 0);
    const tasaAtaque = ((casosFinales / poblacion) * 100).toFixed(2);
    const tasaLetalidad = casosFinales > 0 ? (((final.fallecidos || 0) / casosFinales) * 100).toFixed(2) : "0.00";

    document.getElementById("covidPoblacionTotal").textContent = poblacion;
    document.getElementById("covidPicoInfectados").textContent = pico;
    document.getElementById("covidDiaPico").textContent = diaPico;
    document.getElementById("covidTasaAtaque").textContent = `${tasaAtaque}%`;
    document.getElementById("covidTasaLetalidad").textContent = `${tasaLetalidad}%`;
}