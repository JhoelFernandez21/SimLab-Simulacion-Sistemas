const DATOS_EJEMPLO_40 = `0.0449 0.1733 0.5746 0.049 0.8406 0.8349 0.92 0.2564
0.6015 0.6694 0.3972 0.7025 0.1055 0.1247 0.1977 0.0125
0.63 0.2531 0.8297 0.6483 0.6972 0.9582 0.9085 0.8524
0.5514 0.0316 0.3587 0.7041 0.5915 0.2523 0.2545 0.3044
0.0207 0.1067 0.3857 0.1746 0.3362 0.1589 0.3727 0.4145`;


const METODOS = {
    cuadrados_medios: {
        titulo: "Cuadrados medios",
        campos: [
            { id: "x0", label: "Semilla X0", valor: "5735" },
            { id: "d", label: "Cantidad de dígitos", valor: "4" },
            { id: "n", label: "Iteraciones", valor: "10" }
        ]
    },
    productos_medios: {
        titulo: "Productos medios",
        campos: [
            { id: "x0", label: "Primera semilla", valor: "5015" },
            { id: "x1", label: "Segunda semilla", valor: "5734" },
            { id: "d", label: "Cantidad de dígitos", valor: "4" },
            { id: "n", label: "Iteraciones", valor: "10" }
        ]
    },
    multiplicador_constante: {
        titulo: "Multiplicador constante",
        campos: [
            { id: "a", label: "Constante a", valor: "1234" },
            { id: "x0", label: "Semilla X0", valor: "5735" },
            { id: "d", label: "Cantidad de dígitos", valor: "4" },
            { id: "n", label: "Iteraciones", valor: "10" }
        ]
    },
    congruencial_lineal: {
        titulo: "Congruencial lineal",
        campos: [
            { id: "a", label: "Multiplicador a", valor: "5" },
            { id: "c", label: "Incremento c", valor: "3" },
            { id: "m", label: "Módulo m", valor: "16" },
            { id: "x0", label: "Semilla X0", valor: "7" },
            { id: "n", label: "Iteraciones", valor: "10" }
        ]
    },
    congruencial_multiplicativo: {
        titulo: "Congruencial multiplicativo",
        campos: [
            { id: "a", label: "Multiplicador a", valor: "5" },
            { id: "m", label: "Módulo m", valor: "16" },
            { id: "x0", label: "Semilla X0", valor: "7" },
            { id: "n", label: "Iteraciones", valor: "10" }
        ]
    },
    congruencial_aditivo: {
        titulo: "Congruencial aditivo",
        campos: [
            { id: "semillas", label: "Semillas iniciales", valor: "65 89 98 3 69", tipo: "textarea" },
            { id: "m", label: "Módulo m", valor: "100" },
            { id: "n", label: "Iteraciones", valor: "10" }
        ]
    },
    congruencial_no_lineal: {
        titulo: "Congruencial no lineal",
        campos: [
            { id: "a", label: "Coeficiente a", valor: "2" },
            { id: "b", label: "Coeficiente b", valor: "3" },
            { id: "c", label: "Coeficiente c", valor: "1" },
            { id: "m", label: "Módulo m", valor: "100" },
            { id: "x0", label: "Semilla X0", valor: "7" },
            { id: "n", label: "Iteraciones", valor: "10" }
        ]
    },
    prueba_promedio: {
        titulo: "Prueba de promedio",
        campos: [
            { id: "numeros", label: "Números pseudoaleatorios", valor: DATOS_EJEMPLO_40, tipo: "textarea" },
            { id: "alpha", label: "Alpha", valor: "0.05" }
        ]
    },
    prueba_varianza: {
        titulo: "Prueba de varianza",
        campos: [
            { id: "numeros", label: "Números pseudoaleatorios", valor: DATOS_EJEMPLO_40, tipo: "textarea" },
            { id: "alpha", label: "Alpha", valor: "0.05" }
        ]
    },
    prueba_chi_cuadrada: {
        titulo: "Prueba Chi-cuadrada",
        campos: [
            { id: "numeros", label: "Números pseudoaleatorios", valor: DATOS_EJEMPLO_40, tipo: "textarea" },
            { id: "m", label: "Cantidad de intervalos", valor: "10" },
            { id: "alpha", label: "Alpha", valor: "0.05" }
        ]
    },
    prueba_ks: {
        titulo: "Prueba Kolmogorov-Smirnov",
        campos: [
            { id: "numeros", label: "Números pseudoaleatorios", valor: DATOS_EJEMPLO_40, tipo: "textarea" },
            { id: "alpha", label: "Alpha", valor: "0.05" }
        ]
    },
    limites_discretos: {
        titulo: "Construcción de límites",
        campos: [
            { id: "resultados", label: "Resultados", valor: "A,B,C", tipo: "textarea" },
            { id: "probabilidades", label: "Probabilidades", valor: "0.2 0.5 0.3", tipo: "textarea" }
        ]
    },
    montecarlo: {
        titulo: "Monte Carlo",
        campos: [
            { id: "resultados", label: "Resultados", valor: "Bajo,Medio,Alto", tipo: "textarea" },
            { id: "probabilidades", label: "Probabilidades", valor: "0.3 0.5 0.2", tipo: "textarea" },
            { id: "aleatorios", label: "Números aleatorios opcionales", valor: "", tipo: "textarea" },
            { id: "repeticiones", label: "Repeticiones", valor: "10" },
            { id: "semilla", label: "Semilla", valor: "123" }
        ]
    },
    ruleta_montecarlo: {
        titulo: "Ruleta Monte Carlo",
        campos: [
            { id: "aleatorios", label: "Números aleatorios", valor: "0.01 0.20 0.50 0.90", tipo: "textarea" }
        ]
    },
    automata_1d: {
        titulo: "Autómata unidimensional",
        campos: [
            { id: "estado", label: "Estado inicial", valor: "10110011" },
            { id: "pasos", label: "Pasos", valor: "4" },
            { id: "regla", label: "Regla: suma_mod2 o número 0-255", valor: "suma_mod2" },
            { id: "posicion", label: "Posición solicitada", valor: "3" }
        ]
    },
    automata_moore: {
        titulo: "Autómata bidimensional Moore",
        campos: [
            { id: "matriz", label: "Matriz inicial", valor: "1 0 1\n1 1 0\n1 1 1", tipo: "textarea" },
            { id: "pasos", label: "Pasos", valor: "4" }
        ]
    },
    automata_mod2: {
        titulo: "Autómata bidimensional módulo 2",
        campos: [
            { id: "matriz", label: "Matriz inicial", valor: "1 0 1\n1 1 0\n1 1 1", tipo: "textarea" },
            { id: "pasos", label: "Pasos", valor: "3" },
            { id: "fila", label: "Fila solicitada", valor: "2" },
            { id: "columna", label: "Columna solicitada", valor: "3" }
        ]
    },
    juego_vida: {
        titulo: "Juego de la Vida",
        campos: [
            { id: "matriz", label: "Matriz inicial", valor: "0 1 0\n1 1 0\n0 0 0", tipo: "textarea" },
            { id: "pasos", label: "Generaciones", valor: "3" }
        ]
    },
    pensiones: {
        titulo: "Cobro de pensiones universitarias",
        campos: [
            { id: "estudiantes", label: "Cantidad de estudiantes", valor: "1000" },
            { id: "pension", label: "Pensión mensual", valor: "700" },
            { id: "mora", label: "Mora (%)", valor: "5" }
        ]
    }
};


const INFO_METODOS = {
    cuadrados_medios: {
        categoria: "Generador",
        descripcion: "Genera números pseudoaleatorios elevando la semilla al cuadrado y tomando los dígitos centrales.",
        uso: "Permite comprender cómo se producen secuencias pseudoaleatorias mediante un método no congruencial.",
        interpretacion: "Cada nuevo valor se obtiene del cuadrado del número anterior. Si aparecen muchos ceros o se repite un valor, la secuencia pierde calidad."
    },
    productos_medios: {
        categoria: "Generador",
        descripcion: "Genera números pseudoaleatorios multiplicando dos semillas y tomando los dígitos centrales del producto.",
        uso: "Sirve para comparar generadores no congruenciales que dependen de más de un valor inicial.",
        interpretacion: "El resultado depende de dos semillas consecutivas. La tabla permite observar cómo evoluciona la secuencia paso a paso."
    },
    multiplicador_constante: {
        categoria: "Generador",
        descripcion: "Multiplica una semilla por una constante y toma los dígitos centrales del producto.",
        uso: "Ayuda a estudiar cómo una constante afecta la generación de números pseudoaleatorios.",
        interpretacion: "El multiplicador controla la evolución de la secuencia. Una mala elección puede provocar repeticiones tempranas."
    },
    congruencial_lineal: {
        categoria: "Generador",
        descripcion: "Genera números usando multiplicador, incremento, semilla y módulo.",
        uso: "Es uno de los métodos clásicos para generar números pseudoaleatorios en simulación.",
        interpretacion: "La fórmula Xᵢ₊₁ = (aXᵢ + c) mod m produce una secuencia. El módulo limita el rango de valores posibles."
    },
    congruencial_multiplicativo: {
        categoria: "Generador",
        descripcion: "Es un caso del congruencial lineal donde el incremento es cero.",
        uso: "Permite estudiar secuencias que dependen únicamente del multiplicador, la semilla y el módulo.",
        interpretacion: "Al no tener incremento, la calidad de la secuencia depende mucho de la semilla, el multiplicador y el módulo."
    },
    congruencial_aditivo: {
        categoria: "Generador",
        descripcion: "Genera números sumando valores anteriores de la secuencia y aplicando módulo.",
        uso: "Sirve para analizar generadores con memoria, porque usan varios valores iniciales.",
        interpretacion: "La secuencia se construye a partir de semillas anteriores. El método combina valores pasados para obtener nuevos valores."
    },
    congruencial_no_lineal: {
        categoria: "Generador",
        descripcion: "Utiliza una expresión cuadrática antes de aplicar el módulo.",
        uso: "Permite observar un comportamiento distinto al de los generadores lineales.",
        interpretacion: "El término X² introduce una relación no lineal. Esto puede cambiar la forma en que evoluciona la secuencia."
    },
    prueba_promedio: {
        categoria: "Prueba estadística",
        descripcion: "Verifica si el promedio de los números pseudoaleatorios se aproxima al valor esperado 0.5.",
        uso: "Evalúa una propiedad básica de los números uniformes en el intervalo (0,1).",
        interpretacion: "Si la media cae dentro del intervalo de aceptación, la secuencia puede considerarse adecuada respecto al promedio."
    },
    prueba_varianza: {
        categoria: "Prueba estadística",
        descripcion: "Verifica si la dispersión de los números se aproxima a la varianza teórica 1/12.",
        uso: "Sirve para comprobar si los números están suficientemente dispersos en el intervalo (0,1).",
        interpretacion: "La varianza calculada se compara con límites de aceptación basados en Chi-cuadrado."
    },
    prueba_chi_cuadrada: {
        categoria: "Prueba estadística",
        descripcion: "Comprueba si los datos se distribuyen uniformemente dentro de varios intervalos.",
        uso: "Permite validar la forma de la distribución de los números pseudoaleatorios.",
        interpretacion: "Se comparan frecuencias observadas contra frecuencias esperadas. Un valor pequeño de χ² indica mejor uniformidad."
    },
    prueba_ks: {
        categoria: "Prueba estadística",
        descripcion: "Compara la distribución acumulada observada con la distribución uniforme teórica.",
        uso: "Es útil para analizar la uniformidad de una muestra ordenada.",
        interpretacion: "Se calcula el valor D y se compara con un valor crítico. Si D es menor, no se rechaza la uniformidad."
    },
    limites_discretos: {
        categoria: "Monte Carlo",
        descripcion: "Construye intervalos acumulados para convertir números aleatorios en resultados discretos.",
        uso: "Es la base para simular eventos con probabilidades diferentes.",
        interpretacion: "Cada evento ocupa una parte del intervalo (0,1) proporcional a su probabilidad."
    },
    montecarlo: {
        categoria: "Monte Carlo",
        descripcion: "Simula resultados aleatorios usando probabilidades acumuladas y números pseudoaleatorios.",
        uso: "Permite analizar escenarios con incertidumbre mediante repetición de experimentos.",
        interpretacion: "Cada número aleatorio cae dentro de un intervalo y produce un resultado simulado."
    },
    ruleta_montecarlo: {
        categoria: "Monte Carlo",
        descripcion: "Simula una ruleta con 38 resultados equiprobables: 00, 0 y los números del 1 al 36.",
        uso: "Muestra de forma visual cómo se asignan números aleatorios a eventos discretos.",
        interpretacion: "El intervalo donde cae cada rᵢ determina el número de ruleta y su clasificación por paridad y docena."
    },
    automata_1d: {
        categoria: "Autómata celular",
        descripcion: "Evoluciona una fila de ceros y unos aplicando una regla local.",
        uso: "Sirve para estudiar sistemas discretos donde cada celda depende de sus vecinas.",
        interpretacion: "Cada celda mira izquierda, centro y derecha. Luego se aplica la regla para formar la siguiente generación."
    },
    automata_moore: {
        categoria: "Autómata celular",
        descripcion: "Evoluciona una matriz usando las 8 celdas vecinas alrededor de cada posición.",
        uso: "Permite representar fenómenos espaciales simples mediante reglas locales.",
        interpretacion: "Cada celda cambia según la cantidad de vecinos activos. El resultado global aparece al repetir la regla."
    },
    automata_mod2: {
        categoria: "Autómata celular",
        descripcion: "Aplica una regla de vecindad con operación módulo 2 sobre una matriz binaria.",
        uso: "Resuelve ejercicios de matrices binarias con reglas de correspondencia.",
        interpretacion: "Después de sumar vecinos ponderados, se aplica módulo 2. Si la suma es par queda 0, si es impar queda 1."
    },
    juego_vida: {
        categoria: "Autómata celular",
        descripcion: "Simula nacimiento, supervivencia y muerte de células en una matriz.",
        uso: "Demuestra cómo reglas simples pueden producir patrones complejos.",
        interpretacion: "Una célula muerta nace con 3 vecinas vivas. Una célula viva sobrevive con 2 o 3 vecinas."
    },
    pensiones: {
        categoria: "Modelo aplicado",
        descripcion: "Calcula recaudación, mora y deuda en distintos escenarios universitarios.",
        uso: "Permite comparar decisiones administrativas y analizar cambios en el comportamiento de pago.",
        interpretacion: "El modelo muestra cómo cambia la recaudación total cuando varían los porcentajes de pago puntual, retraso y deuda."
    }
};


document.addEventListener("DOMContentLoaded", () => {

    const selector = document.getElementById("selectorMetodo");

    if (!selector) {
        return;
    }

    cargarSelectorMetodos();
    crearCatalogoMetodos();
    renderizarFormulario();

    const form = document.getElementById("formCalculadora");
    if (form) {
        form.addEventListener("submit", async (evento) => {
            evento.preventDefault();
            await resolverCalculadora();
        });
    }

    selector.addEventListener("change", () => {
        renderizarFormulario();
        actualizarFichaMetodo();
        marcarMetodoActivo();
    });

    const filtro = document.getElementById("filtroMetodos");
    if (filtro) {
        filtro.addEventListener("input", crearCatalogoMetodos);
    }

    const botonEjemplo = document.getElementById("btnCargarEjemplo");
    if (botonEjemplo) {
        botonEjemplo.addEventListener("click", cargarDatosEjemplo);
    }
});


function cargarSelectorMetodos() {

    const selector = document.getElementById("selectorMetodo");

    selector.innerHTML = "";

    Object.entries(METODOS).forEach(([clave, metodo]) => {
        const opcion = document.createElement("option");
        opcion.value = clave;
        opcion.textContent = metodo.titulo;
        selector.appendChild(opcion);
    });
}


function cargarDatosEjemplo() {

    renderizarFormulario();

    const estado = document.getElementById("estadoCalculadora");

    if (estado) {
        estado.textContent = "Datos de ejemplo cargados correctamente.";
    }
}


function crearCatalogoMetodos() {

    const contenedor = document.getElementById("catalogoMetodos");

    if (!contenedor) {
        return;
    }

    const filtro = (document.getElementById("filtroMetodos")?.value || "").toLowerCase();

    contenedor.innerHTML = "";

    Object.entries(METODOS).forEach(([clave, metodo]) => {

        const info = INFO_METODOS[clave] || {};
        const textoBusqueda = `${metodo.titulo} ${info.categoria} ${info.descripcion} ${info.uso}`.toLowerCase();

        if (filtro && !textoBusqueda.includes(filtro)) {
            return;
        }

        const tarjeta = document.createElement("div");
        tarjeta.className = "metodo-card";
        tarjeta.dataset.metodo = clave;

        tarjeta.innerHTML = `
            <div class="metodo-icono">
                ${iconoMetodo(info.categoria)}
            </div>

            <div class="metodo-contenido">
                <span>${info.categoria || "Método"}</span>
                <h4>${metodo.titulo}</h4>
                <p>${info.descripcion || "Ejercicio de simulación."}</p>
            </div>

            <button type="button" class="btn btn-sm btn-outline-info">
                Abrir
            </button>
        `;

        tarjeta.addEventListener("click", () => seleccionarMetodo(clave));

        contenedor.appendChild(tarjeta);
    });

    marcarMetodoActivo();
}


function iconoMetodo(categoria) {

    if (categoria === "Generador") {
        return `<i class="bi bi-shuffle"></i>`;
    }

    if (categoria === "Prueba estadística") {
        return `<i class="bi bi-clipboard-data-fill"></i>`;
    }

    if (categoria === "Monte Carlo") {
        return `<i class="bi bi-dice-5-fill"></i>`;
    }

    if (categoria === "Autómata celular") {
        return `<i class="bi bi-grid-3x3-gap-fill"></i>`;
    }

    return `<i class="bi bi-lightbulb-fill"></i>`;
}


function seleccionarMetodo(clave) {

    const selector = document.getElementById("selectorMetodo");

    if (!selector) {
        return;
    }

    selector.value = clave;

    renderizarFormulario();
    actualizarFichaMetodo();
    marcarMetodoActivo();

    document.getElementById("formCalculadora")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


function marcarMetodoActivo() {

    const actual = document.getElementById("selectorMetodo")?.value;

    document.querySelectorAll(".metodo-card").forEach(card => {
        card.classList.toggle("activo", card.dataset.metodo === actual);
    });
}


function actualizarFichaMetodo() {

    const metodo = document.getElementById("selectorMetodo")?.value;
    const ficha = document.getElementById("fichaMetodo");

    if (!metodo || !ficha) {
        return;
    }

    const info = INFO_METODOS[metodo] || {};

    ficha.innerHTML = `
        <div class="ficha-grid">

            <div>
                <h4><i class="bi bi-bookmark-check-fill"></i> ¿Qué resuelve?</h4>
                <p>${info.descripcion || "Resuelve un ejercicio de simulación."}</p>
            </div>

            <div>
                <h4><i class="bi bi-lightbulb-fill"></i> ¿Para qué sirve?</h4>
                <p>${info.uso || "Permite analizar un procedimiento de simulación."}</p>
            </div>

            <div>
                <h4><i class="bi bi-journal-check"></i> ¿Cómo interpretarlo?</h4>
                <p>${info.interpretacion || "Se revisan los datos de entrada, la fórmula aplicada, el procedimiento y el resultado obtenido."}</p>
            </div>

        </div>
    `;
}


function renderizarFormulario() {

    const selector = document.getElementById("selectorMetodo");
    const contenedor = document.getElementById("camposCalculadora");

    if (!selector || !contenedor) {
        return;
    }

    const metodo = selector.value;
    const config = METODOS[metodo];

    document.getElementById("tituloFormulario").textContent = config.titulo;

    contenedor.innerHTML = "";

    config.campos.forEach(campo => {

        const columna = document.createElement("div");
        columna.className = campo.tipo === "textarea" ? "col-md-12" : "col-md-4";

        let control = "";

        if (campo.tipo === "textarea") {
            control = `
                <textarea id="${campo.id}" class="form-control campo-calc" rows="5">${campo.valor}</textarea>
            `;
        } else {
            control = `
                <input type="text" id="${campo.id}" class="form-control campo-calc" value="${campo.valor}">
            `;
        }

        columna.innerHTML = `
            <label class="form-label">${campo.label}</label>
            ${control}
        `;

        contenedor.appendChild(columna);
    });

    actualizarFichaMetodo();
    marcarMetodoActivo();
}


async function resolverCalculadora() {

    const metodo = document.getElementById("selectorMetodo").value;
    const config = METODOS[metodo];

    const parametros = {};

    config.campos.forEach(campo => {
        parametros[campo.id] = document.getElementById(campo.id).value;
    });

    const estado = document.getElementById("estadoCalculadora");

    if (estado) {
        estado.textContent = "Resolviendo ejercicio...";
    }

    try {

        const respuesta = await fetch("/api/calculadora/resolver", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                metodo,
                parametros
            })
        });

        const datos = await respuesta.json();

        if (!datos.ok) {
            throw new Error(datos.error || "No se pudo resolver el ejercicio.");
        }

        renderizarResultado(datos.resultado);

        if (estado) {
            estado.textContent = "Ejercicio resuelto correctamente.";
        }

    } catch (error) {

        if (estado) {
            estado.textContent = error.message;
        }
    }
}


function renderizarResultado(resultado) {

    const contenedor = document.getElementById("resultadoCalculadora");

    if (!contenedor) {
        return;
    }

    const titulo = (resultado.titulo || "Resultado").toLowerCase();

    let html = `
        <div class="resultado-header">
            <div>
                <span class="resultado-badge">Resultado generado</span>
                <h3>${resultado.titulo || "Resultado"}</h3>
            </div>

            <button class="btn btn-outline-info btn-sm" onclick="copiarExplicacionResultado()">
                <i class="bi bi-copy"></i> Copiar explicación
            </button>
        </div>
    `;

    html += renderizarExplicacionResultado(resultado);

    if (titulo.includes("ruleta")) {
        html += renderizarRuletaVisual(resultado);
    }

    if (titulo.includes("monte carlo") && !titulo.includes("ruleta")) {
        html += renderizarFlujoMonteCarlo();
    }

    if (resultado.formula) {
        html += `
            <div class="formula-box mt-4">
                <h4><i class="bi bi-braces"></i> Fórmula utilizada</h4>
                <p>${resultado.formula}</p>
            </div>
        `;
    }

    if (resultado.resumen) {
        html += renderizarResumen(resultado.resumen);
    }

    if (resultado.procedimiento) {
        html += `
            <div class="mt-4">
                <h4><i class="bi bi-list-check"></i> Procedimiento paso a paso</h4>
                <ul class="reglas-covid">
                    ${resultado.procedimiento.map(paso => `<li>${paso}</li>`).join("")}
                </ul>
            </div>
        `;
    }

    if (resultado.interpretacion) {
        html += `
            <div class="interpretacion-box mt-4">
                <h4><i class="bi bi-chat-square-text-fill"></i> Interpretación</h4>
                <p>${resultado.interpretacion}</p>
            </div>
        `;
    }

    if (resultado.tabla) {
        html += renderizarTabla("Tabla de resultados", resultado.tabla);
    }

    if (resultado.tablas) {
        resultado.tablas.forEach(tabla => {
            html += renderizarTabla(tabla.titulo, tabla.filas);
        });
    }

    if (resultado.matrices) {
        html += `<div class="mt-4"><h4><i class="bi bi-grid-3x3-gap-fill"></i> Evolución por generaciones</h4>`;

        resultado.matrices.forEach(item => {
            html += `
                <div class="matriz-bloque">
                    <h5>${item.generacion}</h5>
                    ${renderizarMatriz(item.matriz)}
                </div>
            `;
        });

        html += `</div>`;
    }

    contenedor.innerHTML = html;
}


function renderizarExplicacionResultado(resultado) {

    return `
        <div id="textoExplicacionResultado" class="explicacion-box mt-3">
            <h4><i class="bi bi-journal-text"></i> Explicación del resultado</h4>
            <p>
                Este módulo permite ingresar los datos del ejercicio, aplicar la fórmula correspondiente
                y observar el desarrollo en forma numérica, tabular o visual. La lectura recomendada es:
                identificar primero el objetivo del método, revisar la fórmula, observar los datos ingresados
                y finalmente interpretar el resultado obtenido.
            </p>
        </div>
    `;
}


function renderizarResumen(resumen) {

    let html = `<div class="calc-resumen mt-4">`;

    Object.entries(resumen).forEach(([clave, valor]) => {
        html += `
            <div class="calc-stat">
                <span>${valor}</span>
                <small>${clave}</small>
            </div>
        `;
    });

    html += `</div>`;

    return html;
}


function renderizarFlujoMonteCarlo() {

    return `
        <div class="flujo-didactico mt-4">
            <div>Número aleatorio</div>
            <i class="bi bi-arrow-right"></i>
            <div>Intervalo acumulado</div>
            <i class="bi bi-arrow-right"></i>
            <div>Resultado simulado</div>
        </div>
    `;
}


function renderizarRuletaVisual(resultado) {

    const filas = resultado.tabla || [];

    if (filas.length === 0) {
        return "";
    }

    const ultimo = filas[filas.length - 1];

    return `
        <div class="ruleta-didactica mt-4">

            <div class="ruleta-wheel">
                <div class="ruleta-centro">
                    ${ultimo.Resultado}
                </div>
            </div>

            <div class="ruleta-info">

                <h4><i class="bi bi-dice-5-fill"></i> Simulación visual de ruleta</h4>

                <p>
                    La ruleta se representa como un experimento Monte Carlo. El intervalo (0,1)
                    se divide en 38 partes iguales: 00, 0 y los números del 1 al 36. Cada número
                    aleatorio se ubica en un intervalo y genera un resultado.
                </p>

                <div class="chips-ruleta">
                    <span>Último resultado: <strong>${ultimo.Resultado}</strong></span>
                    <span>Paridad: <strong>${ultimo.Paridad}</strong></span>
                    <span>Docena: <strong>${ultimo.Docena}</strong></span>
                </div>

                ${renderizarMesaRuleta(ultimo.Resultado)}

            </div>

        </div>
    `;
}


function renderizarMesaRuleta(resultadoSeleccionado) {

    const filas = [
        [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36],
        [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35],
        [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34]
    ];

    let html = `
        <div style="margin-top:22px; padding:18px; border-radius:18px; background:rgba(0,0,0,.22); border:1px solid rgba(87,199,255,.18);">
            <h5 style="color:#57c7ff; margin-bottom:12px;">Mesa de resultados</h5>

            <div style="display:grid; grid-template-columns:60px 1fr; gap:8px;">
                <div style="display:grid; grid-template-rows:repeat(3,42px); gap:6px;">
                    <div style="${estiloNumeroRuleta("00", resultadoSeleccionado)}">00</div>
                    <div style="${estiloNumeroRuleta("0", resultadoSeleccionado)}">0</div>
                    <div style="${estiloEtiquetaRuleta()}">Especial</div>
                </div>

                <div style="display:grid; grid-template-rows:repeat(3,42px); gap:6px;">
    `;

    filas.forEach(fila => {
        html += `<div style="display:grid; grid-template-columns:repeat(12,1fr); gap:6px;">`;

        fila.forEach(numero => {
            html += `<div style="${estiloNumeroRuleta(String(numero), resultadoSeleccionado)}">${numero}</div>`;
        });

        html += `</div>`;
    });

    html += `
                </div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:10px;">
                <div style="${estiloEtiquetaRuleta()}">1ra docena</div>
                <div style="${estiloEtiquetaRuleta()}">2da docena</div>
                <div style="${estiloEtiquetaRuleta()}">3ra docena</div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(6,1fr); gap:8px; margin-top:10px;">
                <div style="${estiloEtiquetaRuleta()}">1-18</div>
                <div style="${estiloEtiquetaRuleta()}">PAR</div>
                <div style="${estiloEtiquetaRojo()}">ROJO</div>
                <div style="${estiloEtiquetaNegro()}">NEGRO</div>
                <div style="${estiloEtiquetaRuleta()}">IMPAR</div>
                <div style="${estiloEtiquetaRuleta()}">19-36</div>
            </div>
        </div>
    `;

    return html;
}


function estiloNumeroRuleta(numero, seleccionado) {

    const esSeleccionado = String(numero) === String(seleccionado);
    const verdes = ["0", "00"];
    const rojos = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].map(String);

    let fondo = "#111827";

    if (verdes.includes(String(numero))) {
        fondo = "#15803d";
    } else if (rojos.includes(String(numero))) {
        fondo = "#dc2626";
    }

    return `
        height:42px;
        display:flex;
        align-items:center;
        justify-content:center;
        border-radius:10px;
        color:white;
        font-weight:800;
        background:${fondo};
        border:${esSeleccionado ? "3px solid #57c7ff" : "1px solid rgba(255,255,255,.18)"};
        box-shadow:${esSeleccionado ? "0 0 18px rgba(87,199,255,.55)" : "none"};
    `;
}


function estiloEtiquetaRuleta() {

    return `
        min-height:36px;
        display:flex;
        align-items:center;
        justify-content:center;
        border-radius:10px;
        color:#dbeafe;
        font-size:13px;
        font-weight:700;
        background:rgba(255,255,255,.07);
        border:1px solid rgba(255,255,255,.14);
        text-align:center;
    `;
}


function estiloEtiquetaRojo() {
    return estiloEtiquetaRuleta() + "background:#dc2626;color:white;";
}


function estiloEtiquetaNegro() {
    return estiloEtiquetaRuleta() + "background:#111827;color:white;";
}


function renderizarTabla(titulo, filas) {

    if (!filas || filas.length === 0) {
        return "";
    }

    const columnas = Object.keys(filas[0]);

    let html = `
        <div class="mt-4">
            <h4>${titulo}</h4>
            <div class="table-responsive">
                <table class="table table-dark table-hover align-middle">
                    <thead>
                        <tr>
                            ${columnas.map(col => `<th>${col}</th>`).join("")}
                        </tr>
                    </thead>
                    <tbody>
    `;

    filas.forEach(fila => {
        html += `
            <tr>
                ${columnas.map(col => `<td>${fila[col]}</td>`).join("")}
            </tr>
        `;
    });

    html += `
                    </tbody>
                </table>
            </div>
        </div>
    `;

    return html;
}


function renderizarMatriz(matriz) {

    let html = `<div class="matriz-calc">`;

    matriz.forEach(fila => {
        html += `<div class="fila-matriz">`;

        fila.forEach(valor => {
            html += `<span class="celda-matriz">${valor}</span>`;
        });

        html += `</div>`;
    });

    html += `</div>`;

    return html;
}


function copiarExplicacionResultado() {

    const titulo = document.querySelector("#resultadoCalculadora h3")?.innerText || "Resultado SimLab";
    const texto = document.getElementById("textoExplicacionResultado")?.innerText || "";

    navigator.clipboard.writeText(`${titulo}\n\n${texto}`);
}

/* ==========================================================
   PARCHE GLOBAL FINAL - TODOS LOS MÉTODOS PARAMÉTRICOS
========================================================== */

if (typeof METODOS !== "undefined") {

    METODOS.prueba_corridas = {
        titulo: "Prueba de corridas",
        campos: [
            { id: "numeros", label: "Números pseudoaleatorios", valor: DATOS_EJEMPLO_40, tipo: "textarea" },
            { id: "alpha", label: "Alpha", valor: "0.05" },
            { id: "punto_corte", label: "Punto de corte", valor: "0.5" }
        ]
    };

    METODOS.ruleta_montecarlo.campos = [
        { id: "aleatorios", label: "Números aleatorios usados en la ruleta", valor: "", tipo: "textarea" },
        { id: "repeticiones", label: "Tiros automáticos si no ingresas números", valor: "1" },
        { id: "semilla", label: "Semilla aleatoria", valor: "123" },
        { id: "saldo", label: "Saldo inicial", valor: "1000" },
        { id: "apuesta", label: "Monto de apuesta", valor: "10" },
        { id: "tipo_apuesta", label: "Tipo de apuesta", valor: "rojo" },
        { id: "valor_apuesta", label: "Valor de apuesta", valor: "17" }
    ];

    METODOS.montecarlo.campos = [
        { id: "resultados", label: "Resultados posibles", valor: "Bajo,Medio,Alto", tipo: "textarea" },
        { id: "probabilidades", label: "Probabilidades", valor: "0.3 0.5 0.2", tipo: "textarea" },
        { id: "aleatorios", label: "Números aleatorios opcionales", valor: "", tipo: "textarea" },
        { id: "repeticiones", label: "Repeticiones si no ingresas aleatorios", valor: "10" },
        { id: "semilla", label: "Semilla", valor: "123" }
    ];

    METODOS.automata_1d.campos = [
        { id: "estado", label: "Estado inicial A⁰", valor: "10110011" },
        { id: "pasos", label: "Cantidad de pasos", valor: "4" },
        { id: "regla", label: "Regla: suma_mod2 o número 0-255", valor: "suma_mod2" },
        { id: "posicion", label: "Posición solicitada", valor: "3" },
        { id: "frontera", label: "Frontera: cero o periodica", valor: "cero" }
    ];

    METODOS.automata_moore.campos = [
        { id: "matriz", label: "Matriz inicial C⁰", valor: "1 0 1\n1 1 0\n1 1 1", tipo: "textarea" },
        { id: "pasos", label: "Cantidad de pasos", valor: "4" },
        { id: "frontera", label: "Frontera: cero o periodica", valor: "cero" }
    ];

    METODOS.automata_mod2.campos = [
        { id: "matriz", label: "Matriz inicial A⁰", valor: "1 0 1\n1 1 0\n1 1 1", tipo: "textarea" },
        { id: "pasos", label: "Cantidad de pasos", valor: "3" },
        { id: "fila", label: "Fila solicitada", valor: "2" },
        { id: "columna", label: "Columna solicitada", valor: "3" },
        { id: "frontera", label: "Frontera: cero o periodica", valor: "cero" }
    ];

    METODOS.juego_vida.campos = [
        { id: "matriz", label: "Matriz inicial G⁰", valor: "0 1 0\n1 1 0\n0 0 0", tipo: "textarea" },
        { id: "pasos", label: "Generaciones", valor: "3" },
        { id: "frontera", label: "Frontera: cero o periodica", valor: "cero" }
    ];

    METODOS.pensiones.campos = [
        { id: "estudiantes", label: "Cantidad de estudiantes", valor: "1000" },
        { id: "pension", label: "Pensión mensual", valor: "700" },
        { id: "mora", label: "Mora (%)", valor: "5" },
        { id: "escenarios", label: "Escenarios: Nombre;Puntual;Retraso;No paga", valor: "Escenario actual;60;25;15\nRecordatorios por WhatsApp;70;20;10\nCrisis económica;45;35;20", tipo: "textarea" }
    ];
}


if (typeof INFO_METODOS !== "undefined") {

    Object.assign(INFO_METODOS, {
        cuadrados_medios: {
            categoria: "Generador",
            ecuacion: "Xᵢ₊₁ = dígitos centrales de Xᵢ²",
            descripcion: "Genera números pseudoaleatorios usando una semilla, cantidad de dígitos e iteraciones.",
            uso: "Permite resolver cualquier ejercicio de cuadrados medios cambiando la semilla y los dígitos.",
            interpretacion: "La calidad se observa revisando si la secuencia se repite o cae rápidamente en cero."
        },
        productos_medios: {
            categoria: "Generador",
            ecuacion: "Xᵢ₊₂ = dígitos centrales de Xᵢ · Xᵢ₊₁",
            descripcion: "Genera números a partir del producto de dos semillas.",
            uso: "Permite modificar ambas semillas, dígitos e iteraciones.",
            interpretacion: "El nuevo valor depende de dos valores previos, por eso la secuencia puede cambiar mucho al modificar las semillas."
        },
        multiplicador_constante: {
            categoria: "Generador",
            ecuacion: "Xᵢ₊₁ = dígitos centrales de a · Xᵢ",
            descripcion: "Usa una constante multiplicadora y una semilla inicial.",
            uso: "Permite probar cualquier constante, semilla y número de iteraciones.",
            interpretacion: "La constante influye directamente en la forma de la secuencia."
        },
        congruencial_lineal: {
            categoria: "Generador",
            ecuacion: "Xᵢ₊₁ = (aXᵢ + c) mod m",
            descripcion: "Genera números usando multiplicador, incremento, módulo y semilla.",
            uso: "Resuelve cualquier ejercicio congruencial lineal cambiando a, c, m y X0.",
            interpretacion: "El módulo define el rango y los parámetros determinan el periodo de la secuencia."
        },
        congruencial_multiplicativo: {
            categoria: "Generador",
            ecuacion: "Xᵢ₊₁ = (aXᵢ) mod m",
            descripcion: "Caso particular del congruencial lineal con incremento cero.",
            uso: "Permite variar multiplicador, módulo y semilla.",
            interpretacion: "La secuencia depende fuertemente de la elección de a, m y X0."
        },
        congruencial_aditivo: {
            categoria: "Generador",
            ecuacion: "Xᵢ = (Xᵢ₋₁ + Xᵢ₋ₖ) mod m",
            descripcion: "Genera nuevos valores sumando valores anteriores.",
            uso: "Permite ingresar cualquier conjunto de semillas iniciales.",
            interpretacion: "Es un generador con memoria, porque usa valores anteriores para producir nuevos resultados."
        },
        congruencial_no_lineal: {
            categoria: "Generador",
            ecuacion: "Xᵢ₊₁ = (aXᵢ² + bXᵢ + c) mod m",
            descripcion: "Usa una ecuación cuadrática antes de aplicar módulo.",
            uso: "Permite modificar todos los coeficientes del modelo.",
            interpretacion: "El término cuadrático genera una evolución diferente a los métodos lineales."
        },
        prueba_promedio: {
            categoria: "Prueba estadística",
            ecuacion: "LI = 0.5 − Zα/2 / √(12n), LS = 0.5 + Zα/2 / √(12n)",
            descripcion: "Evalúa si el promedio de los números se aproxima a 0.5.",
            uso: "Funciona con cualquier lista de números pseudoaleatorios y cualquier alpha válido.",
            interpretacion: "Si la media cae dentro del intervalo, no se rechaza la hipótesis de media adecuada."
        },
        prueba_varianza: {
            categoria: "Prueba estadística",
            ecuacion: "V(r) = Σ(rᵢ − r̄)² / (n − 1)",
            descripcion: "Evalúa si la dispersión de los números se aproxima a 1/12.",
            uso: "Funciona con cualquier lista de números pseudoaleatorios.",
            interpretacion: "La varianza se compara con límites calculados mediante Chi-cuadrado."
        },
        prueba_chi_cuadrada: {
            categoria: "Prueba estadística",
            ecuacion: "χ²₀ = Σ[(Eᵢ − Oᵢ)² / Eᵢ]",
            descripcion: "Evalúa si los datos se distribuyen uniformemente en intervalos.",
            uso: "Permite cambiar la cantidad de intervalos y alpha.",
            interpretacion: "Compara frecuencias observadas contra frecuencias esperadas."
        },
        prueba_ks: {
            categoria: "Prueba estadística",
            ecuacion: "D = max(D⁺, D⁻)",
            descripcion: "Compara la distribución acumulada observada con la uniforme.",
            uso: "Funciona con cualquier lista de números entre 0 y 1.",
            interpretacion: "Si D es menor que el crítico, no se rechaza la uniformidad."
        },
        prueba_corridas: {
            categoria: "Prueba estadística",
            ecuacion: "Z = (C − μC) / σC",
            descripcion: "Evalúa independencia mediante cambios entre valores arriba y abajo de un punto de corte.",
            uso: "Permite usar cualquier lista de números y cualquier punto de corte.",
            interpretacion: "Muy pocas o demasiadas corridas pueden indicar falta de independencia."
        },
        limites_discretos: {
            categoria: "Monte Carlo",
            ecuacion: "Límite superior = suma acumulada de probabilidades",
            descripcion: "Convierte probabilidades en intervalos acumulados.",
            uso: "Funciona con cualquier conjunto de resultados y probabilidades.",
            interpretacion: "Cada resultado ocupa un intervalo proporcional a su probabilidad."
        },
        montecarlo: {
            categoria: "Monte Carlo",
            ecuacion: "rᵢ → intervalo acumulado → resultado",
            descripcion: "Simula escenarios aleatorios mediante probabilidades acumuladas.",
            uso: "Permite ingresar resultados, probabilidades, números aleatorios o generar por semilla.",
            interpretacion: "Mientras más repeticiones se ejecutan, más se observa el comportamiento probabilístico."
        },
        ruleta_montecarlo: {
            categoria: "Monte Carlo",
            ecuacion: "38 resultados equiprobables en el intervalo (0,1)",
            descripcion: "Simula una ruleta funcional con giros, apuesta, saldo y clasificación.",
            uso: "Permite cambiar saldo, apuesta, tipo de apuesta, semilla y tiros.",
            interpretacion: "Cada giro usa un número pseudoaleatorio para seleccionar un resultado de ruleta."
        },
        automata_1d: {
            categoria: "Autómata celular",
            ecuacion: "aᵢᵗ⁺¹ = (aᵢ₋₁ᵗ + aᵢᵗ + aᵢ₊₁ᵗ) mod 2",
            descripcion: "Evoluciona una fila binaria mediante vecindad izquierda-centro-derecha.",
            uso: "Funciona con cualquier fila inicial, pasos, frontera y regla.",
            interpretacion: "Toda la fila se actualiza simultáneamente usando la generación anterior."
        },
        automata_moore: {
            categoria: "Autómata celular",
            ecuacion: "aᵢⱼⁿ⁺¹ = 1 si sus 8 vecinas suman 2 o 3",
            descripcion: "Evoluciona una matriz usando vecindad de Moore.",
            uso: "Funciona con cualquier matriz binaria.",
            interpretacion: "La celda central no se cuenta; solo se cuentan sus 8 vecinas."
        },
        automata_mod2: {
            categoria: "Autómata celular",
            ecuacion: "aᵢⱼᵗ⁺¹ = (izquierda + 2·arriba + 2·abajo + derecha) mod 2",
            descripcion: "Evoluciona una matriz binaria usando una regla de correspondencia módulo 2.",
            uso: "Permite cambiar matriz, pasos, frontera y celda solicitada.",
            interpretacion: "Si la suma es par queda 0; si es impar queda 1."
        },
        juego_vida: {
            categoria: "Autómata celular",
            ecuacion: "Nace con 3 vecinas; sobrevive con 2 o 3",
            descripcion: "Simula nacimiento, supervivencia y muerte de células.",
            uso: "Funciona con cualquier matriz inicial y cantidad de generaciones.",
            interpretacion: "La nueva generación se calcula completa antes de reemplazar la anterior."
        },
        pensiones: {
            categoria: "Modelo aplicado",
            ecuacion: "Recaudación = puntual + retraso con mora",
            descripcion: "Simula recaudación universitaria con diferentes escenarios.",
            uso: "Permite cambiar estudiantes, pensión, mora y escenarios.",
            interpretacion: "Ayuda a comparar cómo cambia la recaudación al modificar el comportamiento de pago."
        }
    });
}


function actualizarFichaMetodo() {

    const metodo = document.getElementById("selectorMetodo")?.value;
    const ficha = document.getElementById("fichaMetodo");

    if (!metodo || !ficha) {
        return;
    }

    const info = INFO_METODOS[metodo] || {};

    ficha.innerHTML = `
        <div class="ficha-grid ficha-grid-4">

            <div>
                <h4><i class="bi bi-bookmark-check-fill"></i> ¿Qué resuelve?</h4>
                <p>${info.descripcion || "Resuelve un ejercicio de simulación."}</p>
            </div>

            <div>
                <h4><i class="bi bi-braces"></i> Ecuación del método</h4>
                <p class="ecuacion-metodo">${info.ecuacion || "Depende del método seleccionado."}</p>
            </div>

            <div>
                <h4><i class="bi bi-sliders"></i> Parámetros editables</h4>
                <p>${info.uso || "Permite modificar los datos de entrada."}</p>
            </div>

            <div>
                <h4><i class="bi bi-journal-check"></i> Lectura del resultado</h4>
                <p>${info.interpretacion || "Se revisan los datos, la fórmula y el resultado obtenido."}</p>
            </div>

        </div>
    `;
}


function renderizarExplicacionResultado(resultado) {

    const metodo = document.getElementById("selectorMetodo")?.value;
    const info = INFO_METODOS[metodo] || {};

    return `
        <div id="textoExplicacionResultado" class="explicacion-box mt-3">
            <h4><i class="bi bi-journal-text"></i> Explicación del resultado</h4>

            <p>
                Este módulo trabaja con datos editables. El usuario puede cambiar semillas,
                parámetros, listas de números, matrices o escenarios, y el sistema vuelve a resolver
                el ejercicio aplicando la misma regla matemática.
            </p>

            <div class="flujo-didactico mt-3">
                <div>Datos de entrada</div>
                <i class="bi bi-arrow-right"></i>
                <div>${info.ecuacion || "Fórmula del método"}</div>
                <i class="bi bi-arrow-right"></i>
                <div>Resultado e interpretación</div>
            </div>
        </div>
    `;
}