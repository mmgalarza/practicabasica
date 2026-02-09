# 🛠️ Stack Tecnológico y Estándares de Desarrollo

![Vista previa del Cronómetro](lookme.png)

Este documento detalla las especificaciones técnicas y la arquitectura detrás del componente de registro avanzado.

## 📐 Arquitectura de Estilos (CSS3 Moderno)
El proyecto utiliza una metodología modular para la gestión de hojas de estilo, facilitando el mantenimiento y la escalabilidad.

### Selectores de Nueva Generación
* **Lógica con `:has()`**: Se ha implementado una arquitectura de "estilo reactivo" donde el contenedor padre reacciona al estado de los hijos. Por ejemplo, los asteriscos de obligatoriedad se generan automáticamente si el input contiene el atributo `required`.
* **Validación Nativa**: El feedback visual (colores de error/éxito) no depende de clases manuales de JS, sino de las pseudoclases nativas `:valid` e `:invalid` del navegador.
* **Modularidad con `@import`**: El archivo `formreg.css` actúa como un orquestador, importando archivos específicos para efectos (`fx.css`), visualización (`display.css`) y componentes (`panel.css`).

## 🧠 Lógica de Programación (ES6+)
La interactividad se basa en JavaScript moderno, priorizando la experiencia de usuario (UX) y la integridad de los datos.

### Gestión de Diálogos y Promesas
* **Confirmación Asíncrona**: La función `confirma(msg)` encapsula un elemento `<dialog>` dentro de una **Promise**, permitiendo detener el flujo del programa hasta que el usuario tome una decisión.
* **Generación Dinámica**: Los modales de alerta y confirmación se inyectan en el DOM solo cuando son necesarios, optimizando el rendimiento inicial de la página.

### Procesamiento de Datos
* **API Fetch**: El envío de datos se realiza de forma asíncrona mediante peticiones `POST` con encabezados `application/json`.
* **FileReader**: Integración con la API de archivos para la previsualización de imágenes (`Base64`) en tiempo real antes del envío al servidor.

## ♿ Accesibilidad y Semántica (WCAG 2.1)
El formulario ha sido auditado para cumplir con estándares de accesibilidad:

| Elemento | Técnica Aplicada |
| :--- | :--- |
| **Agrupación** | Uso de `fieldset` para separar Datos Personales de Clases Académicas. |
| **Lectores de pantalla** | Implementación de `aria-labelledby` para dar contexto a grupos de Radio y Checkbox. |
| **Navegación** | Control de foco y uso de la etiqueta `sr-only` para descripciones no visuales. |
| **Validación** | Uso de `setCustomValidity` y `reportValidity` para mensajes de error accesibles. |

## 🚀 Vista Previa de Componentes

Haz clic en los enlaces a continuación para abrir los archivos principales:

* 📂 [Abrir Form (index.html)](index.html)

## 📁 Estructura de Archivos
* `/css`: Hojas de estilo modulares (Variables, efectos, componentes).
* `/js`: Scripts especializados (Lógica principal, previsualización de imagen).
* `/images`: Recursos vectoriales (SVG) para iconos e interfaz.