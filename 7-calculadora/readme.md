# 🧮 Smart Calculator Engine (Logic & History)

![Vista previa de la Calculadora](lookme.png)

Este proyecto implementa el núcleo lógico de una calculadora avanzada utilizando **JavaScript Vanilla (ES6+)** con un enfoque orientado a objetos y gestión de estado mediante callbacks.

## 💡 Arquitectura del Modelo

La clase `Calculadora` está diseñada para ser totalmente independiente de la interfaz de usuario. Su arquitectura se basa en un flujo de datos unidireccional:

1. **Input:** Recibe valores y operaciones.
2. **Procesamiento:** Gestiona acumuladores, buffers y errores (división por cero, formatos inválidos).
3. **Notificación:** Emite un objeto de estado completo a la Vista cada vez que ocurre un cambio.



## 🚀 Características Destacadas

* **Gestión de Historial:** A diferencia de calculadoras simples, esta mantiene un `historyList` que registra cada paso de la operación, permitiendo reconstruir la traza de cálculos.
* **Reactividad por Callback:** Al instanciar la clase, se pasa una función que recibe automáticamente el `valor`, si hay `isError` y el `history`.
* **Tratamiento de Errores Robusto:** Implementa excepciones personalizadas (`E_DIV_ZERO`, `E_FORMATO`) que bloquean el estado de la máquina hasta que se realice un `clear()`.
* **Protección de Datos:** El historial se envía a la interfaz como una copia (`[...this.historyList]`), evitando que la vista pueda corromper el estado interno del modelo.

## 📁 Estructura del Módulo

* `calcu.js`: Contiene la clase `Calculadora` (El Modelo).
* `controller.js`: Gestiona la interacción entre el DOM y la lógica de la clase.
* `calculator.html`: Estructura semántica de la calculadora.
* `calculator.css`: Diseño visual (probablemente siguiendo la estética limpia de tus otros proyectos).
* `lookme.png`: Captura de pantalla del resultado visual.

## 🚀 Vista Previa de Componentes

Haz clic en los enlaces a continuación para abrir los archivos principales:

* 📂 [Abrir Calculadora (index.html)](index.html)

## 🛠️ Ejemplo de Implementación

El desacoplamiento es tal, que puedes usar la lógica sin siquiera tener un archivo HTML:

```javascript
const motor = new Calculadora((estado) => {
    if (estado.isError) {
        console.log("⚠️ Error:", estado.error);
    } else {
        console.log("📟 Display:", estado.valor);
        console.log("📜 Historial:", estado.history);
    }
});

motor.input(10);
motor.setOperation('+');
motor.input(5);
motor.execute(); // Salida: 15

