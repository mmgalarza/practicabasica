
# 🧭 Bootstrap 5 Smart Navbar - Remake 11

![Vista previa del Navbar Generado](lookme.png)

Este proyecto implementa un sistema de navegación dinámico utilizando **Bootstrap 5** y **Pug**. La principal innovación radica en el uso de un objeto de configuración centralizado que automatiza la generación de menús y submenús.

## 💡 Concepto: Abstracción de Datos

En lugar de escribir manualmente las complejas clases de Bootstrap para cada elemento del menú, este sistema utiliza una estructura de datos (`navbarConfig`). Esto garantiza una **exactitud del 100%** en la estructura del DOM y facilita enormemente el mantenimiento.



### Ventajas de este enfoque:
1. **Mantenimiento Centralizado:** Para añadir, quitar o renombrar una sección, solo se edita el objeto JS.
2. **Escalabilidad:** Soporta menús simples y menús desplegables (dropdowns) de forma nativa mediante lógica de iteración.
3. **Legibilidad:** El archivo `.pug` se reduce a la lógica estructural, mientras que el contenido vive en la configuración.

## 🚀 Lógica de Automatización

El sistema utiliza el mixin implícito `each` de Pug para recorrer el array de items. La lógica interna detecta automáticamente:
* Si el item es un **dropdown** (genera la estructura necesaria y las flechas).
* Si el item debe estar **activo** (añade la clase `.active`).
* Si se debe incluir el formulario de **búsqueda** y sus etiquetas personalizadas.


 
## 🛠️ Estructura del Objeto de Configuración

```javascript
const navbarConfig = {
    brand: 'Mi Tienda',
    search: true, // Interruptor para mostrar/ocultar el buscador
    menuItems: [
        { text: 'Ropa', dropdown: true, items: [...] },
        { text: 'Ofertas', href: '#ofertas', active: true }
    ]
}
```
## 🛠️ Acceso Directo y Prototipado

Puedes visualizar el resultado final o experimentar con el código fuente a través de estos enlaces:

* 💡 **[Ver fuente: BTNavbar.pug](BTNavbar.pug)** (Abre el archivo fuente)
* 🖥️ **[Ver resultado: NavBarBT.html](NavBarBT.html)** (Abre el archivo compilado)
* 🚀 **[Pug Playground (CodePen)](https://codepen.io/kilogic/pen/vzYmoL)** (Para pruebas rápidas en la nube)

---
**Nota de Remake:** Este ejercicio demuestra cómo aplicar principios de programación DRY (Don't Repeat Yourself) al diseño de interfaces, elevando la calidad del código HTML generado.