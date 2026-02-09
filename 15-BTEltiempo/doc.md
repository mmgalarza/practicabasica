# 🎭 Analogía de la Arquitectura: El Sistema como una Orquesta

Este documento describe la relación entre los personajes de la imagen y los archivos del código fuente. Es una guía visual y técnica para entender cómo interactúan los componentes de la aplicación bajo una narrativa de colaboración.

---

## 🛰️ Diagrama de Interacción (Mermaid)

Este es el orden en el que se comunican para que la aplicación cobre vida:

```mermaid
sequenceDiagram
    participant A as Artesano (index.ts)
    participant C as Director (controlador.ts)
    participant S as Expertos (clima/huso)
    participant M as Merche (APIs)
    participant V as Artistas (render)
    participant F as Fotógrafo (storage)

    A->>C: ¡Despierta! El escenario está listo.
    C->>F: ¿Tienes alguna foto de la sesión anterior?
    F-->>C: Sí, aquí están los datos guardados.
    C->>S: Consultad a Merche por datos nuevos.
    S->>M: ¿Qué tiempo hace en Madrid?
    M-->>S: Envía JSON de Clima y Hora.
    S-->>C: Datos procesados y listos.
    C->>V: ¡Artistas, pintad el sol y la lluvia!
    V-->>C: Lienzo actualizado.
    C->>F: Saca una foto (guarda el estado actual).
```

---

## 👥 Identificación de Personajes (El Reparto)

Cada archivo en nuestro repositorio tiene una personalidad y una responsabilidad única dentro del equipo:

| Personaje | Archivo(s) | Función Técnica |
| :--- | :--- | :--- |
| **El Director de Orquesta** | `controlador.ts` | **Controlador Central.** El cerebro que coordina los tiempos y las órdenes. Recibe datos y delega el dibujo sin ensuciarse las manos con píxeles. |
| **La Señora Rígida** | `index.html` | **Vista / DOM.** El soporte físico y estructural. Sin el resto del equipo, es un esqueleto estático; espera pacientemente a ser "llenada" de vida. |
| **El Artesano** | `index.ts` | **Bootstrap / Inicializador.** Es quien monta el taller, prepara las herramientas y despierta al Director para iniciar la función. |
| **Los Artistas** | `cssAnimation.ts`, `canvasAnimator.ts`, `singleCanvas.ts`, `sol.ts` | **Renderizado.** Expertos en transformar números abstractos en visuales hermosos (píxeles, gradientes y animaciones). |
| **El Chico Listo** | `clima.ts` | **Lógica de Negocio.** Sabe interpretar los datos meteorológicos crudos y los traduce a un lenguaje que el sistema entienda. |
| **El Señor Huso** | `huso.ts` | **Servicio de Tiempo.** El coleccionista de relojes. Su misión es la precisión absoluta del tiempo según la ciudad seleccionada. |
| **El Fotógrafo** | `fotoStorage.ts` | **Persistencia.** Se encarga de sacar "snapshots" del estado actual y guardarlos en el almacenamiento local para que la app tenga memoria. |
| **Merche y el Quiosco** | *APIs Externas* | **Conexiones Externas.** Merche es la infraestructura del servidor y el Quiosco es el acceso a los datos frescos (como la lista de ciudades). |

---

## 🔄 La Coreografía: El Flujo de Trabajo

¿Cómo consiguen que todo funcione como un equipo? Este es el baile coordinado de la aplicación:

1.  **Inicio:** El **Artesano** (`index.ts`) despierta al **Controlador**.
2.  **Petición:** El **Controlador** le pide al **Señor Huso** y al **Chico del Clima** que busquen información nueva.
3.  **Consulta Externa:** Estos especialistas salen al mundo exterior a hablar con **Merche** y el **Quiosco** (APIs).
4.  **Respuesta y Memoria:** Al recibir los datos, el **Cache** los guarda para ser veloz en el futuro, y el **Fotógrafo** hace un respaldo de seguridad en el almacenamiento.
5.  **Ejecución Visual:** El **Controlador** le da la partitura a los **Artistas** (CSS/Canvas) para que pinten la realidad climática sobre la **Señora Rígida** (HTML).

---

## 🛠️ Guía de Diagnóstico (Troubleshooting)

Si algo falla, no culpes a todos; pregunta al personaje correcto:

* **¿Pantalla en blanco o errores de carga inicial?** Revisa al **Artesano** (`index.ts`) o a la **Señora Rígida** (`index.html`).
* **¿La ciudad cambia, pero la hora no se actualiza?** El **Señor Huso** ha perdido sus relojes (`huso.ts`).
* **¿El clima dice "Soleado" pero no se ve el sol?** Los **Artistas** se han quedado sin pinceles (`canvasAnimator.ts` / `sol.ts`).
* **¿Error al conectar con el satélite o datos corruptos?** **Merche** (API) está fuera de servicio o el **Chico del Clima** no entiende el mensaje.
* **¿Al recargar la página se pierde la ciudad elegida?** El **Fotógrafo** se olvidó de sacar la foto (`fotoStorage.ts`).

---

## 🧩 El Equipo Extendido (Elementos Adicionales)

* **El Pequeño Monstruo (Cache):** Vive dentro de los servicios de datos. Su trabajo es morder los datos que vienen de Merche y no soltarlos, para que las consultas repetidas sean instantáneas.
* **El Mensajero (Eventos):** Es el sistema de comunicación invisible (`EventTarget`). Permite que el **Director** grite órdenes sin tener que ir físicamente a la mesa de cada artista.

---

## 🧠 Reflexión Técnica: ¿Por qué este equipo es invencible?

Esta arquitectura sigue el principio de **Separación de Responsabilidades (SoC)**, lo que nos otorga tres superpoderes:

1.  **Modularidad:** Podemos cambiar a un músico (por ejemplo, cambiar la API de clima) sin arruinar la orquesta entera.
2.  **Escalabilidad:** Si quisiéramos añadir sonido, solo crearíamos un nuevo colaborador ("El Músico") y el Director le daría órdenes sin afectar a los demás.
3.  **Mantenibilidad:** Los fallos están confinados. Un problema en los pinceles de un artista nunca detendrá el cronómetro del Señor Huso.

> **"En esta orquesta, el código no solo se ejecuta; se interpreta."**