# 🛠️ MyFramework - Sistema de Diseño Modular

![Vista previa](lookme.png)

## 📝 Descripción
Este proyecto representa la evolución de un desarrollo estático a un **Framework UI personalizado**. Utilizando **Pug** como motor de plantillas y **CSS3** modular, se ha construido una biblioteca de componentes reutilizables que permiten ensamblar interfaces complejas de forma rápida, coherente y escalable.

El framework está diseñado bajo la filosofía de **componentización**, donde cada elemento (botones, formularios, navbars, sidebars) tiene su propia lógica y estilos independientes.

---

## 🏗️ Arquitectura del Proyecto

### ⚙️ Core Tecnológico
* **Pug (Jade):** Utilizado para la generación de HTML dinámico mediante `includes` y `extends`, permitiendo una estructura DRY (Don't Repeat Yourself).
* **CSS3 Modular:** Una robusta librería de hojas de estilo organizada por componentes (más de 30 archivos CSS específicos).
* **JavaScript Vanilla:** Scripts ligeros para control de componentes interactivos como carruseles, modales y validación de formularios.

### 🧩 Biblioteca de Componentes
El framework incluye una amplia gama de elementos listos para usar:
* **Navegación:** `navbar.html`, `menu.html`, `sidebar.pug`.
* **Formularios Avanzados:** Módulos especializados para inputs de avatar, carga de documentos e imágenes con validación (`formreg.js`).
* **Layouts de Contenido:** `card.css`, `hero.css`, `beneficios.css`, `carrusel.js`.
* **Elementos UI:** `botones.css`, `dialog.css`, `panel.css`, `fx.css` (efectos visuales).

---

## 🚀 Características Principales

### 1. Sistema de Layout Adaptable
El archivo `layout.pug` actúa como el esqueleto maestro. Gracias al uso de bloques y herencia, se pueden crear nuevas secciones o páginas manteniendo la integridad de la cabecera, el sidebar plegable y el pie de página.

### 2. Gestión de Formularios y Media
Se ha puesto especial énfasis en la experiencia de usuario (UX) en formularios:
* Componentes específicos para **Foto de Perfil** y **Avatares SVG**.
* Scripts de previsualización de imágenes y gestión de documentos.

### 3. Sidebar Inteligente
Implementación de un sidebar colapsable mediante el "checkbox hack" en CSS y estados de paneles (`panel-info`, `panel-warning`) controlados por etiquetas `<details>` y `<summary>` para un marcado semántico y accesible.

![Vista previa 2](lookme_1.png)
![Vista previa 3](lookme_2.png)
![Vista previa 4](lookme_3.png)
![Vista previa 5](lookme_4.png)

---
## 🚀 Vista Previa de Componentes desacoplados.

Haz clic en los enlaces a continuación para abrir los archivos principales:

* 📂 [Layout (index.html)](index.html)
* 📂 [Sidebar (sidebar.html)](sidebar.html)
* 📂 [Panel (panel.html)](panel.html)
* 📂 [Panel FX (panel-fx.html)](panel-fx.html)
* 📂 [Navbar (navbar.html)](navbar.html)
* 📂 [Botones (botones.html)](botones.html)
* 📂 [Menu (menu.html)](menu.html)
* 📂 [FX (fx.html)](fx.html)
* 📂 [Dialog (dialog.html)](dialog.html)
* 📂 [Card (card.html)](card.html)
* 📂 [Form con Validación Nativa (form.html)](form.html)
* 📂 [Form con Input Avatar (form2.html)](form2.html)
* 📂 [Form con Input Imagenes (form3.html)](form3.html)
* 📂 [Form con Input Foto perfil (form4.html)](form4.html)
* 📂 [Form con Input Docs (form5.html)](form5.html)
* 📂 [Form con Submit estricto (formreg.html)](formreg.html)

SECCIONES Prediseñadas:

* 📂 [Carrusel (carrusel.html)](carrusel.html)
* 📂 [Catalogo (catalogo.html)](catalogo.html)
* 📂 [Contacta (contacta.html)](contacta.html)
* 📂 [About (about.html)](about.html)


---
## 📂 Estructura de Directorios
* `/css`: Librería completa de estilos atómicos y de componentes.
* `/js`: Lógica específica para interactividad de componentes.
* `/images`: Recursos visuales, incluyendo una colección de avatares en formato vectorial (SVG).
* `mi-diseno.pug`: Archivo principal donde se ensambla el framework para demostrar su potencial.

---

## 👨‍💻 Autor
**Martin M Galarza** *Enfoque: Arquitectura Frontend y Reutilización de Código.*