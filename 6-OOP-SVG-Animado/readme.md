# 🕰️ SVG Dynamic Clock Class

![vista previa](lookme.png)

Esta es una solución de ingeniería de interfaz que encapsula un reloj analógico funcional dentro de una clase de JavaScript Vanilla. Utiliza **SVG (Scalable Vector Graphics)** generado dinámicamente para el renderizado.

## 💡 Concepto Técnico

El componente se basa en la manipulación de coordenadas polares convertidas a transformaciones de rotación de SVG. A diferencia de un reloj basado en imágenes, este se dibuja en el DOM con vectores, permitiendo una nitidez absoluta en cualquier tamaño.

## 🚀 Características Principales

* **Encapsulamiento Total:** La lógica, los estilos (stroke, fill) y la estructura SVG viven dentro de la clase `Reloj`.
* **Cero Gráficos Externos:** Las marcas de las horas se generan mediante un bucle `for` que calcula los ángulos de rotación de 30 grados para cada una de las 12 marcas.
* **Movimiento Fluido:** Las manecillas de hora y minuto calculan su posición basándose en las unidades menores (segundos y minutos respectivamente) para lograr un desplazamiento realista.
* **Sistema de Callbacks:** Incluye un parámetro `onTick` que permite ejecutar funciones externas cada segundo, como actualizar un display digital.

## 🚀 Vista Previa de Componentes

Haz clic en los enlaces a continuación para abrir los archivos principales:

* 📂 [Abrir Reloj desde página inicial (index.html)](index.html)

## 🛠️ Estructura del Código

### Generación de Interfaz
El método privado `_generarInterfaz()` construye el esqueleto visual. Usa el atributo `transform="rotate(...)"` centrado en el radio del círculo para posicionar cada elemento y marca horaria.

```javascript
// Fragmento de la generación de marcas en reloj.js
for (let i = 0; i < 12; i++) {
    const angulo = i * 30;
    marcas += `<line x1="${r}" y1="${r * 0.12}" x2="${r}" y2="${r * 0.22}" 
                transform="rotate(${angulo} ${r} ${r})" 
                stroke="#dee2e6" stroke-width="3" stroke-linecap="round" />`;
}
```

### Lógica de Rotación
El cálculo de grados es directo y eficiente:
* **Segundos/Minutos:** 6° por unidad ($360 / 60$).
* **Horas:** 30° por unidad ($360 / 12$).

```javascript
// Cálculo de tiempo en reloj.js
_actualizar() {
    const ahora = new Date();
    const s = ahora.getSeconds();
    const m = ahora.getMinutes() + s/60;
    const h = (ahora.getHours() % 12) + m/60;

    this._rotar(this._manecillas.segundo, s * 6);
    this._rotar(this._manecillas.minuto, m * 6);
    this._rotar(this._manecillas.hora, h * 30);
}
```

## 🖥️ Integración UI
El reloj se integra en una ventana modal de Bootstrap que carga el componente mediante un `iframe`. La comunicación se realiza instanciando la clase y vinculando los botones de la interfaz a los métodos `iniciar()` y `detener()`.