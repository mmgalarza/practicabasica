# 🚀 Pug to HTML Watcher - Local Workflow

Este es un truco de trabajo ultra ligero para trabajar con **Pug** de forma local sin configuraciones complejas. Utiliza un script de Node.js que vigila tus archivos y los compila instantáneamente.

![truco](lookme.png)

## 📋 Requisitos e Instalación

Para que este flujo funcione, necesitas preparar tu entorno:

1. **Instalar Node.js**: Descárgalo de nodejs.org.
2. **Extensión de VS Code**: Instala **Live Preview** (de Microsoft).
3. **Dependencia de Pug**: Ejecuta en tu terminal:
   npm install pug

---

## ⚙️ El Script de Compilación (watcher.js)

Crea un archivo llamado **watcher.js** y pega el siguiente código:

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

---

## 🛠️ Cómo usarlo (Paso a Paso)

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

## 🎯 Conclusión
Es la forma más cómoda de trabajar localmente. Es rápido, ligero y permite ver el resultado final mientras maquetas sin salir del editor.