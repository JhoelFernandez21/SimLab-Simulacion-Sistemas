# SimLab

## Laboratorio Virtual de Simulación de Sistemas

**Autor:** Jhoel Fernandez  
**Materia:** Simulación de Sistemas  
**Lenguaje principal:** Python  
**Framework:** Flask  
**Versión:** 1.0  

---

## Descripción general

SimLab es una aplicación web desarrollada en Python con Flask que integra tres proyectos de simulación en un solo sistema:

1. Calculadora de Simulación.
2. Simulación de COVID mediante autómatas celulares.
3. Simulación Lotka-Volterra aplicada a una planta procesadora de quinua.

El objetivo del sistema es que el usuario pueda ingresar datos, ejecutar simulaciones, observar resultados, revisar tablas, interpretar gráficos y comprender el procedimiento utilizado en cada módulo.

---

## Vista general del sistema

SimLab cuenta con una interfaz gráfica moderna, navegación lateral, explicaciones didácticas, música ambiental, gráficos interactivos y módulos completamente editables.

### Portada

![Portada](docs/capturas/01_portada.png)

### Panel principal

![Panel principal](docs/capturas/02_panel_principal.png)

---

# Proyecto 1: Calculadora de Simulación

La calculadora permite resolver ejercicios desarrollados en clases, usando métodos de generación de números pseudoaleatorios, pruebas estadísticas, Monte Carlo y autómatas celulares.

## Métodos incluidos

### Generadores pseudoaleatorios

- Cuadrados medios.
- Productos medios.
- Multiplicador constante.
- Congruencial lineal.
- Congruencial multiplicativo.
- Congruencial aditivo.
- Congruencial no lineal.

### Pruebas estadísticas

- Prueba de promedio.
- Prueba de varianza.
- Prueba Chi-cuadrada.
- Prueba Kolmogorov-Smirnov.
- Prueba de corridas.

### Monte Carlo

- Construcción de límites.
- Simulación Monte Carlo.
- Ruleta Monte Carlo funcional.

### Autómatas celulares

- Autómata unidimensional.
- Autómata bidimensional con vecindad de Moore.
- Autómata bidimensional módulo 2.
- Juego de la Vida.

### Modelo aplicado

- Cobro de pensiones universitarias.

## Características

- Todos los datos son editables.
- Permite modificar semillas, parámetros, matrices, probabilidades y escenarios.
- Presenta fórmula utilizada.
- Presenta procedimiento paso a paso.
- Muestra resultados numéricos, tablas y visualizaciones.
- Incluye explicación didáctica para interpretar resultados.

![Calculadora](docs/capturas/03_calculadora.png)

---

# Proyecto 2: Simulación COVID con Autómatas Celulares

Este módulo representa una población mediante una cuadrícula. Cada celda representa una persona y puede cambiar de estado durante la simulación.

## Estados del modelo

- Sano.
- Infectado.
- Recuperado.
- Fallecido.
- Vacunado.

## Parámetros configurables

- Tamaño de la cuadrícula.
- Infectados iniciales.
- Probabilidad de contagio.
- Días para recuperación.
- Probabilidad de fallecimiento.
- Probabilidad de vacunación.
- Número de días simulados.
- Semilla aleatoria.

## Reglas principales

- Una persona sana puede infectarse si tiene vecinos infectados.
- Se utiliza vecindad de Moore, considerando hasta ocho vecinos alrededor.
- Una persona infectada puede recuperarse después del tiempo definido.
- Una persona infectada puede fallecer según la probabilidad ingresada.
- Una persona sana puede vacunarse y pasar al estado inmune.
- Las personas recuperadas y vacunadas permanecen inmunes durante la simulación.

## Resultados mostrados

- Cantidad de sanos.
- Cantidad de infectados.
- Cantidad de recuperados.
- Cantidad de fallecidos.
- Cantidad de vacunados.
- Pico de infectados.
- Día del pico.
- Tasa de ataque.
- Tasa de letalidad.
- Evolución temporal mediante gráfica.
- Tabla de resultados por día.

![COVID](docs/capturas/04_covid.png)

---

# Proyecto 3: Lotka-Volterra aplicado a una Planta Procesadora de Quinua

Este módulo adapta el modelo Lotka-Volterra a un sistema industrial donde se analiza la relación entre el stock de quinua disponible y el nivel de procesamiento de una planta.

## Variables principales

- `x(t)`: stock de quinua disponible.
- `y(t)`: nivel de procesamiento de la planta.

## Ecuaciones utilizadas

```text
dx/dt = αx - βxy
dy/dt = δxy - γy