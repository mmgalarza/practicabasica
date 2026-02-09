# 🛡️ Validador de Candidatos Premium - Business Logic

![Vista previa del Formulario](lookme.png)

Este proyecto eleva la gestión de formularios integrando **validaciones nativas de HTML5** con un **Servicio de Validación Personalizado**. No solo verifica formatos, sino que aplica reglas de integridad de datos complejas.

## 💡 Arquitectura: Validación en Tres Capas

El sistema asegura la calidad de los datos a través de tres niveles de control:

1.  **Capa de UI (HTML5):** Uso de atributos `pattern` (RegEx), `required`, `minlength` y tipos específicos (`url`, `email`).
2.  **Capa de Lógica (`CandidatoService`):** Métodos privados para el cálculo de la letra del DNI (algoritmo módulo 23) y verificación de mayoría de edad (+18 años).
3.  **Capa de Adaptación (`utiles.js`):** Un helper que normaliza los datos del DOM (como convertir fechas `yyyy-mm-dd` a `dd/mm/aaaa`) antes de enviarlos al servicio.



## 🚀 Funcionalidades Técnicas

* **Algoritmo DNI:** El servicio limpia guiones y espacios automáticamente y verifica si la letra proporcionada corresponde matemáticamente al número.
* **Cálculo de Edad Dinámico:** Compara la fecha actual con la de nacimiento, gestionando años bisiestos y meses pendientes para validar la mayoría de edad.
* **Feedback en Tiempo Real:** Uso de `setCustomValidity` para inyectar mensajes de error personalizados en el flujo de validación de Bootstrap 5.
* **Persistencia Asíncrona:** Simula una petición a servidor antes de permitir el disparo del cliente de correo (`mailto`).

## 🛠️ Organización del Código

* **`index.html`:** Formulario con Floating Labels y contenedores `invalid-feedback`.
* **`service.js`:** La inteligencia del proyecto. Contiene la clase `CandidatoService`.
* **`controller.js`:** Orquestador que captura el `submit` y coordina los mensajes de error.
* **`utiles.js`:** Contiene `formDataByIds`, una utilidad para extraer datos del formulario de forma limpia y tipada.



## 📂 Cómo ejecutar
1.  Abre el archivo [index.html](index.html) en tu navegador.
2.  Prueba a introducir un DNI con letra incorrecta o una fecha de nacimiento de un menor de edad para ver los triggers de error personalizados.

---
**Nota de Remake:** Este proyecto demuestra cómo manejar formularios profesionales donde la validación visual de Bootstrap no es suficiente y se requiere lógica de servidor (o servicio) para garantizar la veracidad de la información.