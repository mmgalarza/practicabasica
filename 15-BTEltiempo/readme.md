# 🌦️ El Tiempo Remake - Enterprise Weather System

![Vista previa del Simulador](lookme.png)

Este proyecto representa la evolución final de un simulador climático hacia una **aplicación de grado profesional**. Desarrollado íntegramente con **TypeScript** y bajo una **Arquitectura de Capas Desacoplada**, el sistema no solo simula, sino que integra servicios reales y motores de renderizado avanzado.

## 🔗 Acceso Rápido
🚀 **Ejecutar Aplicación:** [index.html](index.html)  
📖 **Documentación Técnica:** [readme.html](readme.html)

---

## 🏗️ Arquitectura del Sistema (Hexagonal-Oriented)

La aplicación se ha estructurado siguiendo principios de **Domain-Driven Design (DDD)** para garantizar que la lógica de negocio sea agnóstica a la infraestructura.

### 1. Capa de Dominio (`src/clima.ts`)
* **Fuente de Verdad:** Centraliza el estado atmosférico global.
* **Reactividad:** Implementa un bus de eventos nativo para notificar cambios a los suscriptores (Renderers, UI, Sound System).
* **Tipado Estricto:** Uso de `interfaces` y `enums` de TypeScript para eliminar errores en tiempo de ejecución.

### 2. Capa de API e Integración (`src/api/`)
* **Validación de Esquemas:** Cada petición cuenta con archivos `request.schema.ts` y `response.schema.ts`, asegurando que la data externa se adapte a nuestro dominio.
* **Conectores:** Servicios especializados para clima (`weather`) y zona horaria (`timezone`).

### 3. Capa de Infraestructura y Renderizado (`src/lib/` & `src/render/`)
* **Canvas Animator:** Un motor de alto rendimiento para animaciones complejas (aves, rayos, partículas).
* **CSS Engine:** Gestión de filtros atmosféricos, gradientes dinámicos y efectos de *Glassmorphism*.
* **Sound System:** Feedback auditivo que se sincroniza con el estado del clima.



---

## 🚀 Ingeniería Visual y Componentes

El proyecto separa el dibujo de la animación mediante componentes especializados en `src/lib/drawings/`:

* **`sol.ts` / `luna.ts`:** Ciclos de iluminación según la hora del sistema.
* **`birds.ts` / `bats.ts`:** Algoritmos de comportamiento animal procedural.
* **`thunder.ts`:** Generador de rayos aleatorios basado en física de partículas para el estado de tormenta.



---

## 🛠️ Stack Tecnológico

| Tecnología | Propósito |
| :--- | :--- |
| **TypeScript 5.x** | Lenguaje principal (Tipado estricto y OOP) |
| **Vite / NPM** | Tooling y gestión de dependencias |
| **Canvas API** | Renderizado de elementos dinámicos de alto rendimiento |
| **Bootstrap 5** | Maquetación del panel de control y visor |
| **Mermaid.js** | Documentación técnica mediante diagramas dinámicos |

---

## 📂 Estructura de Directorios Clave

```text
src/
├── api/             # Conectores y esquemas de servicios externos
├── assets/          # Estilos CSS y recursos multimedia
├── lib/             # Motores de animación y dibujos vectoriales
│   └── drawings/    # Componentes visuales aislados (Sol, Aves, Rayos)
├── render/          # Lógica de actualización del DOM y UI
├── clima.ts         # El corazón lógico (Dominio)
└── controlador.ts   # Orquestador de la aplicación
```

---

## 📖 Instalación y Desarrollo

Para trabajar en este proyecto de forma profesional o realizar modificaciones en el core de TypeScript:

1.  **Instalar dependencias:**
    ```bash
    npm install
    ```
2.  **Iniciar modo desarrollo (Vite HMR):**
    ```bash
    npm run dev
    ```
3.  **Construir para producción (Bundle optimizado):**
    ```bash
    npm run build
    ```

---

## ⚙️ Configuración y Extensibilidad

Este sistema está diseñado bajo el principio de **Open/Closed**:
* **Añadir nuevos climas:** Basta con crear un nuevo archivo en `src/lib/drawings/` y registrar su lógica en el `efectoCfg` del renderizador.
* **Cambiar de API:** Solo requiere modificar el `api.connector.ts` correspondiente; el resto de la aplicación (Dominio y UI) permanecerá intacta gracias al desacoplamiento.

---

**Nota Técnica:** Este proyecto es una demostración de arquitectura escalable, donde la robustez de **TypeScript** y la separación de responsabilidades (DDD) permiten gestionar una interfaz visual compleja con la fiabilidad de un software de gestión empresarial.

---