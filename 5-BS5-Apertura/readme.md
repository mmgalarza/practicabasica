# ⚡ BS5 - Mecanismos de aperturas

![Vista de Componentes Bootstrap](lookme.png)

Este repositorio es una sandbox técnica centrada en un patrón de diseño clave: la **Apertura e Integración de Formularios**. Aquí se demuestra cómo un mismo módulo funcional puede comportarse de dos formas distintas según el contexto de usuario.

---

## 💡 Concepto Técnico: Apertura Contextual vs. Independiente

La arquitectura de este ejercicio se basa en la flexibilidad de los componentes. Un módulo (como un formulario de registro o contacto) puede ser invocado de dos maneras:

### 1. Apertura Contextual (Componente Emergente)
* **Mecanismo:** Se utiliza la etiqueta `<dialog>` de HTML5 o Modales de Bootstrap 5.
* **Uso:** Cuando el usuario necesita completar una tarea rápida sin abandonar la página actual. El módulo se carga como una capa superior (overlay).
* **Archivo de ejemplo:** `Modal_bs5_Iframe.html`

### 2. Apertura Independiente (Página Completa)
* **Mecanismo:** Carga directa en el navegador o mediante navegación estándar.
* **Uso:** Cuando el módulo requiere toda la atención del usuario o se accede a través de un enlace directo/externo. El componente se comporta como una página web autónoma.
* **Archivo de ejemplo:** `DialogHTML5.html`



---

## 🚀 Vista Previa de Componentes

* 📂 [**Ver como Página** (DialogHTML5.html)](DialogHTML5.html) - El módulo toma el control total de la ventana.
* 📂 [**Ver como Modal** (Modal_bs5_Iframe.html)](Modal_bs5_Iframe.html) - El módulo se integra dentro de un contenedor `iframe` dinámico.

---

## 📁 Estructura de Componentes Atómicos

El proyecto se organiza en archivos independientes para facilitar el testeo de funcionalidades específicas:

* **Integración de Iframes:** `Modal_bs5_Iframe.html` demuestra cómo encapsular contextos de ejecución externos dentro de Bootstrap.
* **Formularios Dinámicos:** `Form_BS5.html` utiliza las clases de validación nativas para asegurar la integridad de los datos.
* **JavaScript de Apoyo (Micro-scripts):** Archivos como `c1.js`, `752.js` o `425.js` contienen lógica específica y aislada, evitando la contaminación del scope global.

## 🛠️ Tecnologías y Técnicas

1.  **Bootstrap 5 (jQuery-free):** Interacciones basadas al 100% en el sistema de datos nativo (`data-bs-*`) y Vanilla JS.
2.  **Arquitectura de Sandboxing:** Uso de `iframes` en modales para permitir que los formularios funcionen con sus propios estilos y scripts sin interferir con la página maestra.
3.  **CSS Modular:** Archivos como `c1.css` o `752.css` extienden la base de Bootstrap solo donde es estrictamente necesario.

---
**Nota:** Este directorio es una "sandbox" de componentes para el curso `IFCD0110`, orientada a dominar la interactividad y la arquitectura de modales avanzados.