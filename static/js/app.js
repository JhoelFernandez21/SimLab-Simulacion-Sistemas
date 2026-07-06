/* ========= SONIDOS SUAVES DE INTERACCIÓN ========= */

let simlabAudioContext = null;

function sonidoSimLab() {

    try {

        if (!simlabAudioContext) {
            simlabAudioContext = new (window.AudioContext || window.webkitAudioContext)();
        }

        const oscilador = simlabAudioContext.createOscillator();
        const ganancia = simlabAudioContext.createGain();

        oscilador.type = "sine";
        oscilador.frequency.value = 520;

        ganancia.gain.setValueAtTime(0.035, simlabAudioContext.currentTime);
        ganancia.gain.exponentialRampToValueAtTime(0.001, simlabAudioContext.currentTime + 0.08);

        oscilador.connect(ganancia);
        ganancia.connect(simlabAudioContext.destination);

        oscilador.start();
        oscilador.stop(simlabAudioContext.currentTime + 0.08);

    } catch (error) {
        console.log("Sonido no disponible en este navegador.");
    }
}


document.addEventListener("click", (evento) => {

    const interactivo = evento.target.closest("button, a, .metodo-card");

    if (interactivo) {
        sonidoSimLab();
    }

});

/* ==========================================================
   GUÍAS DIDÁCTICAS PARA COVID Y PLANTA DE QUINUA
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    insertarGuiaCovid();
    insertarGuiaQuinua();
});


function insertarGuiaCovid() {

    if (!window.location.pathname.includes("/covid")) {
        return;
    }

    if (document.getElementById("guiaCovid")) {
        return;
    }

    const encabezado = document.querySelector("main.contenido .encabezado");

    if (!encabezado) {
        return;
    }

    const html = `
        <section id="guiaCovid" class="guia-simlab sim-card p-4 mb-4">

            <div class="guia-header">
                <div>
                    <span class="guia-etiqueta">Guía de lectura</span>
                    <h3>¿Qué está simulando este modelo?</h3>
                    <p>
                        Esta simulación representa una población como una cuadrícula.
                        Cada celda es una persona y su color indica su estado de salud.
                        En cada día simulado, las personas cambian de estado según reglas locales.
                    </p>
                </div>

                <div class="guia-mini-formula">
                    Autómata celular = estados + vecindad + reglas + tiempo
                </div>
            </div>

            <div class="guia-grid">

                <div class="guia-card">
                    <h4><i class="bi bi-grid-3x3-gap-fill"></i> Cuadrícula</h4>
                    <p>
                        Cada casilla representa una persona. El tablero completo representa
                        la población simulada.
                    </p>
                </div>

                <div class="guia-card">
                    <h4><i class="bi bi-people-fill"></i> Estados</h4>
                    <p>
                        Una persona puede estar sana, infectada, recuperada, fallecida o vacunada.
                        Cada estado se muestra con un color diferente.
                    </p>
                </div>

                <div class="guia-card">
                    <h4><i class="bi bi-diagram-3-fill"></i> Vecindad</h4>
                    <p>
                        Se usa vecindad de Moore: cada persona observa hasta 8 vecinos alrededor.
                        Si tiene vecinos infectados, aumenta su riesgo de contagio.
                    </p>
                </div>

                <div class="guia-card">
                    <h4><i class="bi bi-clock-history"></i> Evolución</h4>
                    <p>
                        Cada iteración representa un día. Primero se revisan todas las celdas
                        y luego se actualiza el tablero completo.
                    </p>
                </div>

            </div>

            <div class="mini-flow mt-4">
                <div>Sano</div>
                <i class="bi bi-arrow-right"></i>
                <div>Infectado</div>
                <i class="bi bi-arrow-right"></i>
                <div>Recuperado / Fallecido</div>
                <i class="bi bi-arrow-right"></i>
                <div>Análisis de resultados</div>
            </div>

            <div class="guia-alerta mt-4">
                <strong>Cómo interpretarlo:</strong>
                si aumenta la probabilidad de contagio, normalmente sube el pico de infectados.
                Si aumenta la vacunación, más personas quedan protegidas y el contagio tiende a reducirse.
                Si aumenta la probabilidad de fallecimiento, la curva de fallecidos crece más rápido.
            </div>

        </section>
    `;

    encabezado.insertAdjacentHTML("afterend", html);
}


function insertarGuiaQuinua() {

    if (!window.location.pathname.includes("/proyecto3")) {
        return;
    }

    if (document.getElementById("guiaQuinua")) {
        return;
    }

    const encabezado = document.querySelector("main.contenido .encabezado");

    if (!encabezado) {
        return;
    }

    const html = `
        <section id="guiaQuinua" class="guia-simlab sim-card p-4 mb-4">

            <div class="guia-header">
                <div>
                    <span class="guia-etiqueta">Guía de lectura</span>
                    <h3>¿Qué representa esta simulación?</h3>
                    <p>
                        Este modelo usa Lotka-Volterra como una analogía industrial.
                        En lugar de presas y depredadores, se analiza la relación entre
                        el stock de quinua disponible y la capacidad de procesamiento de la planta.
                    </p>
                </div>

                <div class="guia-mini-formula">
                    dx/dt = αx − βxy<br>
                    dy/dt = δxy − γy
                </div>
            </div>

            <div class="guia-grid">

                <div class="guia-card">
                    <h4><i class="bi bi-box-seam-fill"></i> Stock de quinua</h4>
                    <p>
                        Es la cantidad de materia prima disponible en almacén.
                        En el modelo se representa como x(t).
                    </p>
                </div>

                <div class="guia-card">
                    <h4><i class="bi bi-gear-fill"></i> Procesamiento</h4>
                    <p>
                        Es el nivel de producción o capacidad activa de la planta.
                        En el modelo se representa como y(t).
                    </p>
                </div>

                <div class="guia-card">
                    <h4><i class="bi bi-arrow-up-right-circle-fill"></i> Crecimiento</h4>
                    <p>
                        Cuando llega más quinua, el stock puede aumentar.
                        Esto se controla con el parámetro α.
                    </p>
                </div>

                <div class="guia-card">
                    <h4><i class="bi bi-arrow-down-right-circle-fill"></i> Consumo</h4>
                    <p>
                        Cuando la planta procesa demasiado, el stock disminuye.
                        Esto se representa mediante βxy.
                    </p>
                </div>

            </div>

            <div class="parametros-guia mt-4">

                <div class="param-pill">
                    <strong>α</strong>
                    <span>Llegada o reposición de quinua</span>
                </div>

                <div class="param-pill">
                    <strong>β</strong>
                    <span>Consumo de quinua por procesamiento</span>
                </div>

                <div class="param-pill">
                    <strong>δ</strong>
                    <span>Conversión de stock en producción</span>
                </div>

                <div class="param-pill">
                    <strong>γ</strong>
                    <span>Reducción por fallas, costos o mantenimiento</span>
                </div>

            </div>

            <div class="guia-alerta mt-4">
                <strong>Cómo interpretarlo:</strong>
                si el stock sube, la planta puede procesar más. Pero si el procesamiento
                crece demasiado, consume más quinua y el inventario puede bajar.
                La gráfica permite observar si el sistema tiende al equilibrio, a oscilaciones
                o a una condición inestable.
            </div>

        </section>
    `;

    encabezado.insertAdjacentHTML("afterend", html);
}

/* ==========================================================
   MÚSICA AMBIENTAL SIMLAB
   Música generada en el navegador, sin archivos externos.
========================================================== */

let simlabMusicContext = null;
let simlabMusicGain = null;
let simlabMusicOscillators = [];
let simlabMusicInterval = null;
let simlabMusicaActiva = false;

function frecuenciasPorModulo() {

    const ruta = window.location.pathname;

    if (ruta.includes("calculadora")) {
        return [220, 277.18, 329.63, 440];
    }

    if (ruta.includes("covid")) {
        return [174.61, 220, 261.63, 329.63];
    }

    if (ruta.includes("proyecto3")) {
        return [196, 246.94, 293.66, 392];
    }

    return [196, 261.63, 329.63, 392];
}


async function iniciarMusicaSimLab() {

    try {

        if (simlabMusicaActiva) {
            return;
        }

        const AudioContext = window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) {
            return;
        }

        simlabMusicContext = new AudioContext();

        if (simlabMusicContext.state === "suspended") {
            await simlabMusicContext.resume();
        }

        simlabMusicGain = simlabMusicContext.createGain();
        simlabMusicGain.gain.value = 0.055;
        simlabMusicGain.connect(simlabMusicContext.destination);

        const frecuencias = frecuenciasPorModulo();

        frecuencias.slice(0, 3).forEach((frecuencia, indice) => {

            const oscilador = simlabMusicContext.createOscillator();
            const ganancia = simlabMusicContext.createGain();

            oscilador.type = indice === 0 ? "sine" : "triangle";
            oscilador.frequency.value = frecuencia;

            ganancia.gain.value = 0.018;

            oscilador.connect(ganancia);
            ganancia.connect(simlabMusicGain);

            oscilador.start();

            simlabMusicOscillators.push(oscilador);
        });

        simlabMusicInterval = setInterval(() => {
            pulsoAmbientalSimLab();
        }, 2200);

        simlabMusicaActiva = true;
        localStorage.setItem("simlabMusicaActiva", "1");
        actualizarBotonMusica();

    } catch (error) {
        console.log("La música fue bloqueada por el navegador hasta una interacción del usuario.");
    }
}


function pulsoAmbientalSimLab() {

    if (!simlabMusicContext || !simlabMusicGain) {
        return;
    }

    const notas = frecuenciasPorModulo();
    const frecuencia = notas[Math.floor(Math.random() * notas.length)];

    const oscilador = simlabMusicContext.createOscillator();
    const ganancia = simlabMusicContext.createGain();

    oscilador.type = "sine";
    oscilador.frequency.value = frecuencia * 2;

    ganancia.gain.setValueAtTime(0.0001, simlabMusicContext.currentTime);
    ganancia.gain.linearRampToValueAtTime(0.045, simlabMusicContext.currentTime + 0.08);
    ganancia.gain.exponentialRampToValueAtTime(0.0001, simlabMusicContext.currentTime + 0.8);

    oscilador.connect(ganancia);
    ganancia.connect(simlabMusicGain);

    oscilador.start();
    oscilador.stop(simlabMusicContext.currentTime + 0.85);
}


function detenerMusicaSimLab() {

    simlabMusicOscillators.forEach(oscilador => {
        try {
            oscilador.stop();
        } catch (error) {}
    });

    simlabMusicOscillators = [];

    if (simlabMusicInterval) {
        clearInterval(simlabMusicInterval);
        simlabMusicInterval = null;
    }

    if (simlabMusicContext) {
        simlabMusicContext.close();
        simlabMusicContext = null;
    }

    simlabMusicaActiva = false;
    localStorage.setItem("simlabMusicaActiva", "0");
    actualizarBotonMusica();
}


function crearBotonMusica() {

    if (document.getElementById("simlabMusicToggle")) {
        return;
    }

    const boton = document.createElement("button");
    boton.id = "simlabMusicToggle";
    boton.className = "simlab-music-toggle";
    boton.type = "button";

    boton.addEventListener("click", async () => {
        if (simlabMusicaActiva) {
            detenerMusicaSimLab();
        } else {
            await iniciarMusicaSimLab();
        }
    });

    document.body.appendChild(boton);
    actualizarBotonMusica();
}


function actualizarBotonMusica() {

    const boton = document.getElementById("simlabMusicToggle");

    if (!boton) {
        return;
    }

    if (simlabMusicaActiva) {
        boton.innerHTML = `<i class="bi bi-volume-mute-fill"></i> Silenciar música`;
    } else {
        boton.innerHTML = `<i class="bi bi-music-note-beamed"></i> Activar música`;
    }
}


document.addEventListener("DOMContentLoaded", () => {

    crearBotonMusica();

    const botonEntrar = document.querySelector('a[href="/dashboard"]');

    if (botonEntrar) {
        botonEntrar.addEventListener("click", () => {
            localStorage.setItem("simlabMusicaActiva", "1");
            iniciarMusicaSimLab();
        });
    }

    if (localStorage.getItem("simlabMusicaActiva") === "1") {
        setTimeout(() => {
            iniciarMusicaSimLab();
        }, 500);
    }

});

/* ==========================================================
   PARCHE FINAL - MÚSICA AMBIENTAL TIPO ESTUDIO / TECNOLOGÍA
========================================================== */

window.simlabAmbientState = window.simlabAmbientState || {
    ctx: null,
    master: null,
    timer: null,
    oscillators: [],
    active: false,
    step: 0
};


function obtenerEscalaSimLab() {

    const ruta = window.location.pathname;

    if (ruta.includes("calculadora")) {
        return {
            bass: 110,
            notes: [220, 246.94, 277.18, 329.63, 369.99, 440, 493.88, 554.36]
        };
    }

    if (ruta.includes("covid")) {
        return {
            bass: 98,
            notes: [196, 220, 261.63, 293.66, 329.63, 392, 440, 523.25]
        };
    }

    if (ruta.includes("proyecto3")) {
        return {
            bass: 123.47,
            notes: [246.94, 277.18, 329.63, 369.99, 415.30, 493.88, 554.36, 659.25]
        };
    }

    return {
        bass: 98,
        notes: [196, 246.94, 293.66, 329.63, 392, 493.88, 587.33, 659.25]
    };
}


function crearNotaSimLab(frecuencia, duracion, volumen, tipo = "sine") {

    const estado = window.simlabAmbientState;

    if (!estado.ctx || !estado.master) {
        return;
    }

    const ahora = estado.ctx.currentTime;

    const osc = estado.ctx.createOscillator();
    const gain = estado.ctx.createGain();

    osc.type = tipo;
    osc.frequency.value = frecuencia;

    gain.gain.setValueAtTime(0.0001, ahora);
    gain.gain.linearRampToValueAtTime(volumen, ahora + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, ahora + duracion);

    osc.connect(gain);
    gain.connect(estado.master);

    osc.start(ahora);
    osc.stop(ahora + duracion + 0.05);
}


function crearPadSimLab(frecuencias) {

    const estado = window.simlabAmbientState;

    frecuencias.forEach((freq, index) => {

        const osc = estado.ctx.createOscillator();
        const gain = estado.ctx.createGain();

        osc.type = index === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;

        gain.gain.value = 0.010;

        osc.connect(gain);
        gain.connect(estado.master);

        osc.start();

        estado.oscillators.push(osc);
    });
}


function pasoMusicalSimLab() {

    const estado = window.simlabAmbientState;
    const escala = obtenerEscalaSimLab();

    const secuencia = [
        0, 2, 4, 5,
        7, 5, 4, 2,
        1, 3, 5, 7,
        6, 4, 2, 0
    ];

    const indice = secuencia[estado.step % secuencia.length];
    const nota = escala.notes[indice];

    crearNotaSimLab(nota, 1.15, 0.040, "sine");

    if (estado.step % 4 === 0) {
        crearNotaSimLab(escala.bass, 1.8, 0.035, "triangle");
    }

    if (estado.step % 8 === 0) {
        crearNotaSimLab(nota / 2, 2.4, 0.025, "sine");
    }

    estado.step++;
}


async function iniciarMusicaSimLab() {

    try {

        const estado = window.simlabAmbientState;

        if (estado.active) {
            return;
        }

        const AudioContext = window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) {
            return;
        }

        estado.ctx = new AudioContext();

        if (estado.ctx.state === "suspended") {
            await estado.ctx.resume();
        }

        estado.master = estado.ctx.createGain();
        estado.master.gain.value = 0.085;
        estado.master.connect(estado.ctx.destination);

        const escala = obtenerEscalaSimLab();

        crearPadSimLab([
            escala.bass,
            escala.notes[2],
            escala.notes[4]
        ]);

        estado.step = 0;

        pasoMusicalSimLab();

        estado.timer = setInterval(() => {
            pasoMusicalSimLab();
        }, 650);

        estado.active = true;

        try {
            simlabMusicaActiva = true;
        } catch (e) {}

        localStorage.setItem("simlabMusicaActiva", "1");

        if (typeof actualizarBotonMusica === "function") {
            actualizarBotonMusica();
        }

    } catch (error) {
        console.log("No se pudo iniciar la música ambiental.");
    }
}


function detenerMusicaSimLab() {

    const estado = window.simlabAmbientState;

    estado.oscillators.forEach(osc => {
        try {
            osc.stop();
        } catch (e) {}
    });

    estado.oscillators = [];

    if (estado.timer) {
        clearInterval(estado.timer);
        estado.timer = null;
    }

    if (estado.ctx) {
        estado.ctx.close();
        estado.ctx = null;
    }

    estado.master = null;
    estado.active = false;

    try {
        simlabMusicaActiva = false;
    } catch (e) {}

    localStorage.setItem("simlabMusicaActiva", "0");

    if (typeof actualizarBotonMusica === "function") {
        actualizarBotonMusica();
    }
}