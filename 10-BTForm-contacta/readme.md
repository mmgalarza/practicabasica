# 📨 Formulario de Contacto Premium - Tematizable

![Vista previa del Formulario](lookme.png)

Este proyecto implementa un sistema de contacto robusto utilizando **Bootstrap 5**, destacando por su capacidad de personalización visual dinámica y una arquitectura de servicios para la gestión de datos.

## 💡 Arquitectura del Proyecto

El desarrollo sigue un patrón de separación de responsabilidades para asegurar que el código sea testeable y mantenible:

1.  **Capa de Servicio (`ContactService`):** Gestiona la lógica de datos, validaciones internas, simulación de persistencia (LocalStorage) y la integración con el cliente de correo.
2.  **Capa de Controlador (`controller.js`):** Actúa como puente entre el DOM y el servicio. Maneja los eventos de clic, el cambio de temas y la validación nativa de Bootstrap.
3.  **Capa de Estilos (`style.css`):** Define la identidad visual y las variantes de color mediante clases de "Theme".



## 🎨 Personalización Dinámica (Theming)

El formulario incluye un selector de temas basado en "Color Dots". Al hacer clic, el controlador detecta el `dataset` del elemento y actualiza la clase principal de la tarjeta, permitiendo cambios de branding instantáneos.

* **Temas incluidos:** Purple, Green, Black y Default.
* **Persistencia de metadatos:** El tema seleccionado se guarda junto con el mensaje en el `payload` del servicio.

## 🚀 Funcionalidades Técnicas

* **Validación Avanzada:** Utiliza el sistema `needs-validation` de Bootstrap 5 combinado con expresiones regulares para el correo electrónico.
* **Asincronía (Async/Await):** El servicio simula una latencia de red de 1 segundo mediante una `Promise`, permitiendo gestionar estados de carga (`loading`).
* **Persistencia Local:** Antes de enviar el correo, los datos se respaldan en `LocalStorage` para evitar pérdida de información.
* **Integración Mailto:** Genera automáticamente el asunto y cuerpo del mensaje codificado para disparar el cliente de correo local.



## 📂 Estructura de Archivos

* `index.html`: Estructura semántica con Floating Labels de Bootstrap.
* `style.css`: Definición de temas y efectos de transición para los `.color-dot`.
* `service.js`: Clase `ContactService` que encapsula la lógica de negocio.
* `controller.js`: Orquestador de la interactividad.
* `lookme.png`: Captura de la interfaz en funcionamiento.

## 🛠️ Acceso Directo

* 🖥️ **Abrir Formulario Local:** [index.html](index.html)
* 📜 **Manual de Estilos:** [style.css](style.css)

---
**Nota de Remake:** Este ejercicio demuestra cómo transformar un simple formulario en una aplicación profesional mediante el uso de clases, servicios asíncronos y una gestión de temas limpia.