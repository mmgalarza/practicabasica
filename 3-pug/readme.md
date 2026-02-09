# 🚀 Mi Sitio Web - Recreación Profesional con Pug & Node.js

## 📝 Descripción
Este proyecto consiste en la recreación de un sitio web de noticias y blog (basado en el diseño de `practico1.PNG`), elevando el estándar técnico mediante el uso de un motor de plantillas. La transición de HTML puro a **Pug** permitió una estructura más limpia, lógica y fácil de mantener.

El objetivo principal fue alcanzar la fidelidad visual total ("Pixel Perfect") mientras se optimizaba el tiempo de desarrollo mediante la automatización con **Node.js**.

---

## 📂 Categoría del Proyecto
* **Tipo:** Maquetación de Interfaz de Blog / News Feed.
* **Estructura:** Motor de plantillas Pug (JS Mix).
* **Estilos:** CSS3 con layouts fijos y variables.
* **Entorno:** Node.js (Automatización de compilación).

---

## 🛠️ Tecnologías y Metodología

### 1. Preprocesamiento con Pug
En lugar de escribir HTML estático, se implementó una lógica de programación para el marcado:
* **Arrays y Bucles:** Uso de `each..in` para renderizar dinámicamente el menú de navegación, las categorías y los artículos del blog.
* **DRY (Don't Repeat Yourself):** Reducción drástica de código repetitivo, facilitando cambios globales en segundos.
* **Sintaxis Indentada:** Mayor legibilidad y eliminación de errores por etiquetas mal cerradas.

### 2. Estilos CSS3 Avanzados
* **Layout Híbrido:** Combinación de `position: fixed` para la cabecera y la barra lateral con márgenes calculados (`calc()`) para el área de contenido.
* **Componentización:** Estilos específicos para paneles (`.panel`), barras de edición (`.editbar`) y artículos, manteniendo una coherencia visual en todo el sitio.
* **Diseño Responsivo:** Estructura preparada para adaptarse a diferentes resoluciones mediante el uso de Flexbox.

### 3. Automatización (Workflow)
* **Node.js Watcher:** Implementación de un script observador que compila automáticamente los archivos `.pug` a `.html` ante cualquier cambio.
* **Productividad:** Este flujo permitió centrarse en la lógica y el diseño, delegando la generación del HTML final a la herramienta.

---

## 💡 Conceptos Clave Implementados
* **Separación de Datos y Estructura:** El contenido (títulos, fechas, enlaces) se gestiona como objetos de datos dentro del archivo Pug.
* **Interactividad CSS:** Estados de *hover* dinámicos en menús y listas para mejorar la experiencia de usuario (UX).
* **Fidelidad Visual:** Replicación exacta de la jerarquía visual del modelo original, incluyendo barras de herramientas de edición y sidebars informativos.

---
## 🔄 Aprendiendo a incluir subcomponentes .pug

Como parte de la evolución técnica en el manejo de motores de plantillas, también desarrollé **PugPower**, un enfoque avanzado que prioriza la modularización extrema y el rendimiento.

### 📸 Vista Previa
*Estructura de componentes y lógica de compilación:*
![Modularización con Includes](puginclude.png)

### 🚀 Diferenciales Técnicos
* **Modularización Extrema:** Uso intensivo de `include` para separar componentes como `navbar` y `sliders`.
* **Zero-Dependency:** Implementación de interactividad (como menús desplegables) mediante **CSS puro** (Checkbox Hack), eliminando la necesidad de JavaScript en el cliente.
* **Eficiencia de Código:** Reducción del 90% en el tamaño del archivo fuente comparado con el HTML final.
---
## 🚀 NodeJs - Scripting

Este es un truco de trabajo ultra ligero para trabajar con **Pug** de forma local sin configuraciones complejas. Utiliza un script de Node.js que vigila tus archivos y los compila instantáneamente.

![truco](lookme.png)

### 📋 Requisitos e Instalación

Para que este flujo funcione, necesitas preparar tu entorno:

1. **Instalar Node.js**: Descárgalo de nodejs.org.
2. **Extensión de VS Code**: Instala **Live Preview** (de Microsoft).
3. **Dependencia de Pug**: Ejecuta en tu terminal:
   npm install pug

---

### ⚙️ El Script de Compilación (watcher.js)

Crea un archivo llamado **watcher.js** y pega el siguiente código:
```javascript
const fs = require("fs");
const path = require("path");
const pug = require("pug");

const dir = "./"; 

fs.watch(dir, (eType, fname) => {
    if (!fname) return;
    if (!fname.endsWith(".pug")) return;

    const pugPath = path.join(dir, fname);
    const htmlName = fname.replace(".pug", ".html");
    const htmlPath = path.join(dir, htmlName);

    try {
        const compile = pug.compileFile(pugPath, { pretty: true });
        const html = compile();

        fs.writeFileSync(htmlPath, html, "utf8");
        console.log(`✔ Compilado: ${fname} → ${htmlName}`);
    } catch (err) {
        console.error("❌ Error compilando Pug:", err.message);
    }
});

console.log("👀 Vigilando archivos .pug...");
```
---

### 🛠️ Cómo usarlo (Paso a Paso)

Sigue este orden para tener una experiencia de desarrollo fluida:

1. **Ajustar la carpeta**: Si tus archivos no están en la raíz, cambia la variable **dir** en el script (ej: "./src").
2. **Ejecutar el script**: En la terminal ejecuta: **node watcher.js**
3. **Generar el primer archivo**: Crea **index.pug** y guárdalo. Se generará **index.html** automáticamente.
4. **Abrir la Vista Preliminar**:
   * Ve al archivo **index.html**.
   * Haz clic derecho y selecciona **Live Preview: Show Preview**.
5. **Desarrollo en tiempo real**: 
   * Modifica tu archivo **.pug**.
   * Al guardar (**Ctrl + S**), el HTML se actualiza y la vista previa se refresca sola.

---

### 🎯 Conclusión
Es la forma más cómoda de trabajar localmente. Es rápido, ligero y permite ver el resultado final mientras maquetas sin salir del editor.
> [!TIP]
> Puedes ver el detalle completo de este enfoque en el repositorio de [PugPower - Remake 5](./ruta-a-tu-carpeta-o-link).
## 👨‍💻 Autor
* **Desarrollador:** Martin M Galarza
* **Stack:** Pug, CSS3, Node.js