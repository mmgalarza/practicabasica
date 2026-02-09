# ⏱️ Cronómetro Pro - Orientado a Eventos

![Vista previa del Cronómetro](lookme.png)

Este proyecto implementa un cronómetro de alta precisión utilizando **JavaScript Vanilla**, destacando por su arquitectura desacoplada basada en el uso de **Eventos Personalizados (Custom Events)**.

## 💡 Concepto Técnico: EventTarget

A diferencia de los enfoques tradicionales donde el objeto manipula la interfaz directamente, esta clase hereda de `EventTarget`. Esto convierte al cronómetro en un "emisor de noticias" independiente de la interfaz visual.

### Ventajas de este enfoque:
1. **Desacoplamiento total:** El cronómetro emite eventos (`tick`, `stop`, `reset`) y no necesita saber quién los está escuchando.
2. **Multisuscripción:** Puedes tener varios oyentes al mismo tiempo. Por ejemplo, uno que actualice el texto en pantalla y otro que registre los tiempos en una base de datos.
3. **Estándar Nativo:** Utiliza el sistema de despacho de eventos oficial del navegador, lo que lo hace compatible y robusto.

## 🚀 Características de la Clase

* **Herencia de EventTarget:** Permite utilizar el método estándar `.addEventListener()`.
* **Formateo Inteligente:** Incluye un `get` que devuelve el tiempo en formato legible `HH:MM:SS` mediante el uso de `padStart`.
* **Cómputo Preciso:** Gestiona el tiempo basándose en segundos totales para evitar errores acumulativos, derivando horas y minutos mediante operadores matemáticos (`%` y `Math.floor`).

## 🚀 Vista Previa de Componentes

Haz clic en los enlaces a continuación para abrir los archivos principales:

* 📂 [Abrir Cronometro (index.html)](index.html)

## 🛠️ Ejemplo de Implementación (Controller)

Gracias a este diseño, el código en tu controlador (`c2.js`) queda extremadamente limpio y profesional:

```javascript
const miCrono = new Cronometro();

// Nos suscribimos al evento 'tick' que ocurre cada segundo
miCrono.addEventListener('tick', (e) => {
    // Los datos viajan dentro de e.detail
    document.getElementById('display').innerText = e.detail.formato;
    console.log(`Segundos totales: ${e.detail.segundos}`);
});

// Vinculación directa con los controles de la UI
btnStart.onclick = () => miCrono.iniciar();
btnStop.onclick = () => miCrono.detener();
btnReset.onclick = () => miCrono.reiniciar();