const VisorHelper = {
    // Definimos las clases CSS o estilos inline según prefieras. 
    // Aquí usamos estilos inline para que sea "plug & play".
    estilos: {
        bgNormal:  "#2d2d2d",
        bgAction:  "#d35400",
        bgCommand: "#2980b9",
        border:    "#1a1a1a",
        text:      "#efefef",
        plus:      "#888"
    },

    generarEtiqueta: function(comando, tipo = 'INPUT_CHAR') {
        const teclas = comando.split('_');
        
        // Mapeo de colores según tipo
        let colorFondo = this.estilos.bgNormal;
        if (tipo === 'ACTION')  colorFondo = this.estilos.bgAction;
        if (tipo === 'COMMAND') colorFondo = this.estilos.bgCommand;

        // Generamos el HTML de las teclas unidas por el símbolo "+"
        const htmlContenido = teclas.map((tecla, index) => {
            const esUltima = index === teclas.length - 1;
            const keyHTML = this._crearKeycapHTML(tecla, colorFondo);
            const plusHTML = !esUltima ? `<span style="color: ${this.estilos.plus}; font-weight: bold; font-size: 1.2rem;">+</span>` : '';
            
            return `${keyHTML}${plusHTML}`;
        }).join('');

        // Retornamos un contenedor flex que centre todo
        return `
            <div class="visor-container animacion-tecla" style="display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px;">
                ${htmlContenido}
            </div>
        `;
    },

    _crearKeycapHTML: function(texto, color) {
        return `
            <kbd style="
                background-color: ${color};
                color: ${this.estilos.text};
                border-bottom: 4px solid ${this.estilos.border};
                border-radius: 6px;
                padding: 5px 12px;
                font-family: 'Courier New', monospace;
                font-size: 1rem;
                font-weight: bold;
                text-transform: uppercase;
                min-width: 30px;
                display: inline-block;
                text-align: center;
                box-shadow: 0 4px 6px rgba(0,0,0,0.3);
                user-select: none;
            ">
                ${texto === " " ? "ESPACIO" : texto}
            </kbd>
        `;
    }
};