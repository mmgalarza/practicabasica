# ⌨️ Teclado Alfanumérico Virtual & Visor Dinámico

![Vista previa del Teclado](lookme.png)

Este proyecto implementa un sistema de teclado híbrido (físico y virtual) con un visor de estados, diseñado bajo una arquitectura de servicios para gestionar la entrada de datos y comandos complejos.

## 💡 Concepto Técnico: Procesamiento de Intenciones

El núcleo del proyecto es la clase `TecladoService`. Su función no es solo "escribir", sino interpretar qué quiere hacer el usuario. El servicio clasifica las entradas en tres categorías:
1.  **INPUT_CHAR:** Caracteres alfanuméricos simples.
2.  **COMMAND:** Combinaciones de teclas modificadoras (ej: `CTRL_C`, `SHIFT_A`).
3.  **ACTION:** Teclas funcionales mapeadas (ej: `ENTER` -> `SUBMIT`).



## 🚀 Características Destacadas

* **Sincronización Híbrida:** El sistema escucha simultáneamente el teclado físico (`keydown`) y el teclado virtual (UI), unificando el estado de las teclas modificadoras.
* **Comportamiento Sticky:** En el teclado virtual, las teclas `CTRL`, `ALT` y `SHIFT` actúan como interruptores (quedan activas hasta que se pulsa una tecla de carácter), facilitando el uso con ratón o pantallas táctiles.
* **Mapeo de Acciones:** Incluye un traductor interno que convierte teclas como `Backspace` en acciones semánticas como `DELETE` o `Escape` en `CLEAR_ALL`.
* **Visor Tematizable:** Un componente de salida que soporta diferentes temas visuales (Purple, Green, Black) y feedback de error en tiempo real.

## 🛠️ Arquitectura de Archivos

El código está estrictamente modularizado para facilitar su escalabilidad:

* **`teclado.js` (Modelo):** Contiene el `TecladoService`, encargado de la lógica pura y el estado de los modificadores.
* **`utilidad.js` (Helper):** Pequeño motor de renderizado que genera etiquetas HTML decoradas para el visor.
* **`controller.js` (Controlador):** Gestiona las suscripciones de eventos y comunica el servicio con la vista (`render`).
* **`index.html`:** Estructura de rejilla (Grid) de Bootstrap para el layout del teclado.



## ⌨️ Combinaciones Soportadas

El servicio detecta automáticamente modificadores activos. Si pulsas **CTRL + ALT + K**, el sistema no escribe "K", sino que notifica un comando:
`{ type: "COMMAND", valor: "CTRL_ALT_K" }`

## 🔗 Acceso Directo
* 🖥️ **Ejecutar Aplicación:** [index.html](index.html)
* 📜 **Lógica del Servicio:** [teclado.js](teclado.js)

---
**Nota de Remake:** Este componente es ideal para terminales de punto de venta (POS), kioscos interactivos o interfaces de accesibilidad donde se requiere un control total sobre la entrada de datos.
