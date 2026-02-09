# 🏎️ Proyecto 14: Simulación de Carrera (El más tonto posible)

![Vista previa del ejercicio](lookme.png)

Este proyecto representa, probablemente, el punto más bajo en cuanto a desafío intelectual del curso. Es un ejercicio **voluntariamente simple, plano y desmotivador**, incluido aquí únicamente por compromiso con el temario y por completismo en la serie de remakes.

## 💡 Concepto: "Animación por Decreto"

El objetivo es mover una imagen de un coche sobre un fondo fijo. No hay cálculos de física, no hay aceleración, ni siquiera hay una meta real. Es simplemente un ciclo de animación CSS disparado por un botón.



## 🛠️ El único detalle técnico de valor

Incluso en un ejercicio tan básico, se ha implementado una solución elegante para un problema común en el desarrollo web: **Reiniciar una animación de CSS**.

Para que el coche pueda volver a "correr" cada vez que pulsas el botón sin recargar la página, se utiliza el truco del **Reflow forzado**:

```javascript
coche.classList.remove('animar-coche');
void coche.offsetWidth; // Fuerza al navegador a recalcular el estilo
coche.classList.add('animar-coche');
``` 

## 🚀 Características (Mínimas)

* **Estructura:** Bootstrap 5 para centrar los elementos (un cañón para matar una mosca).
* **Animación:** Uso de `@keyframes` con interpolación lineal para el desplazamiento.
* **Gestión de Capas:** Uso de `z-index` para asegurar que el coche se mantenga sobre el fondo.

## 📂 Archivos del Despropósito

* **index.html**: Estructura básica del visor y contenedor de la escena.
* **style.css**: Definición de la escena, el fondo y los fotogramas clave.
* **controller.js**: La mínima expresión de un controlador de eventos para el botón Play.
* **images/**: El coche y el fondo que dan contexto visual a la escena.

## 🔗 Enlaces para valientes
* 🖥️ **Ver el resultado:** [index.html](index.html)

---
**Nota del Autor:** Si has llegado hasta aquí leyendo, tienes más paciencia que el programador que tuvo que picar este código. Pasemos a algo que de verdad valga la pena. 🤡