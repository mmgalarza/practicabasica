# 🌦️ Simulador Climático Pro - Arquitectura de Sistemas Dinámicos

![Vista previa del Simulador](lookme.png)

Este proyecto es un simulador atmosférico interactivo de alto rendimiento que recrea diversos estados meteorológicos mediante una **arquitectura de capas desacoplada**, separando estrictamente la lógica de negocio de la infraestructura visual.

## 🔗 Acceso a la Aplicación
🚀 **Ejecutar Simulador:** [index.html](index.html)

---

## 🏗️ Arquitectura del Sistema: Desacoplamiento de Responsabilidades

El diseño se basa en principios de **Domain-Driven Design (DDD)** para garantizar un código mantenible y escalable, donde la lógica física es independiente de su representación.

### 1. Capa de Dominio (`clima.js`)
Es la **"Fuente de Verdad"** del sistema.
* **Clase `ClimaService`**: Centraliza el estado interno y los factores físicos (temperatura, humedad, presión y viento).
* **Encapsulamiento**: Utiliza prefijos para propiedades protegidas como `_estado` y `_factores`.
* **Lógica de Negocio**: Al cambiar un estado, el servicio ajusta automáticamente los valores físicos para mantener el realismo (ej. bajar la presión en tormentas o subir la humedad en neblina).
* **Eventos**: Hereda de `EventTarget` para notificar cambios a otras capas mediante eventos personalizados (`CustomEvent`).



### 2. Capa de Aplicación (`controlador.js`)
Actúa como el orquestador del sistema.
* **Suscripción**: Escucha los eventos del `ClimaService` para disparar actualizaciones visuales coordinadas.
* **Interacción**: Captura los clics del usuario en la interfaz y los traduce en comandos para el dominio.

### 3. Capa de Infraestructura (`render.js` & `estilo.css`)
El motor encargado de la representación reactiva.
* **Renderizado Optimista**: Implementa un sistema que permite que si un componente (ej. el termómetro) falla, el resto de la interfaz (ej. la lluvia) siga funcionando sin interrumpir el flujo.
* **Caché de Nodos**: Utiliza un "get" inteligente para evitar consultas constantes al DOM, optimizando el rendimiento.

---

## 🚀 Ingeniería Visual y Efectos Especiales

El simulador utiliza técnicas avanzadas de CSS y JS para maximizar el realismo:

* **Sistema de Partículas**: Generación dinámica de gotas de lluvia, copos de nieve y ráfagas de viento con propiedades aleatorias (velocidad, delay, posición) para evitar patrones artificiales.
* **Atmósfera Adaptativa**: El fondo (gradientes) y los elementos maestros (Sol/Nubes) transicionan suavemente mediante CSS Transitions.
* **Termómetro Dinámico**: Escala visual de temperatura que cambia de color según el calor (rojo) o frío (azul).
* **UX Glassmorphism**: Uso de desenfoque de fondo (`backdrop-filter`) y transparencia en la barra de factores para un acabado moderno.
* **Log de Sistema**: Visor en tiempo real que registra cada cambio de estado atmosférico en el visor inferior.



---

## 🛠️ Tecnologías Utilizadas

| Componente | Tecnología |
| :--- | :--- |
| **Lógica** | JavaScript ES6+ (OOP, Event-Driven & DDD) |
| **Interfaz** | HTML5 / Bootstrap 5 / Bootstrap Icons |
| **Estilos** | CSS3 (Glassmorphism, Keyframe Animations & Flexbox) |

---

## 📂 Estructura del Proyecto

* **`index.html`**: Contenedor principal del escenario y panel de control.
* **`js/clima.js`**: Lógica de negocio, estados del sistema y factores físicos.
* **`js/render.js`**: Motor de dibujo, generador de partículas y caché de nodos.
* **`js/controlador.js`**: Orquestador que conecta el Dominio con la Infraestructura.
* **`css/estilo.css`**: Definición de atmósferas, gradientes y animaciones físicas.

---
**Nota del Remake:** A diferencia de sistemas monolíticos, esta arquitectura permite escalar el proyecto fácilmente. Se podría sustituir la entrada manual por una conexión a una API meteorológica real y el motor de renderizado reflejaría el clima exterior sin necesidad de modificar el código visual.