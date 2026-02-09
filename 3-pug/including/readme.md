# 🚀 Proyecto PugPower - Remake 5

![Vista previa](lookme.png)

![Incluyendo otros Pugs](puginclude.png)

Este proyecto es una demostración técnica de cómo optimizar el desarrollo web utilizando **Pug** como motor de plantillas, priorizando la modularización y eliminando dependencias innecesarias de librerías externas.

## 💡 Filosofía de Desarrollo

* **Zero-Dependency (jQuery-free):** Se prescinde totalmente de jQuery. La interactividad se gestiona con CSS moderno (Checkbox Hack) y elementos HTML5 nativos.
* **Modularización Pug:** El proyecto se divide en componentes reutilizables (`navbar.pug`, `sliders.pug`) para mantener un código limpio y escalable.
* **JS en Tiempo de Diseño:** Uso de lógica JavaScript durante la compilación para generar estructuras repetitivas (como el contenido del Main o menús) sin engrosar el archivo fuente.
* **Diseño Ligero:** El archivo fuente `.pug` es aproximadamente un 90% más pequeño que el HTML resultante, facilitando la mantenibilidad.



## 📂 Estructura del Proyecto

La organización de archivos sigue un patrón de segmentación por componentes:

```text
5-pugpower/
├── layoutGrid2.pug       # Archivo maestro (Layout principal)
├── navbar.pug            # Componente de navegación modular
├── css/                  # Estilos segmentados por responsabilidad
│   ├── layoutGrid2.css   # Core del Grid Layout
│   ├── navbar.css        # Estilos específicos de la barra de navegación
│   ├── panel.css         # Estilos para contenedores de la sidebar
│   └── ... (otros 14 archivos CSS específicos)
├── images/
│   ├── icon/             # Librería local de 55 iconos SVG
│   └── vectores/         # Gráficos vectoriales complementarios
└── layoutGrid2.html      # Resultado compilado (Producción)
```
