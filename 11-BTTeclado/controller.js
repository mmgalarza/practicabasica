
const views = {
    theme: (color) => {
        const visor = document.getElementById('contenedor-visor');
        if (visor) {
            const temas = ['theme-purple', 'theme-green', 'theme-black', 'theme-white'];
            visor.classList.remove(...temas);
            visor.classList.add(`theme-${color}`);
        }
    },
    display: (htmlContent) => {
        const el = document.getElementById("texto-visor");
        if (el) {
            el.innerHTML = htmlContent;
            el.classList.remove('text-danger');
        }
    },
    error: (msg) => {
        const el = document.getElementById("texto-visor");
        if (el) {
            el.innerHTML = msg;
            el.classList.add('text-danger');
        }
    },
    resetUIModifiers: () => {
        document.querySelectorAll('.btn-key.active').forEach(btn => {
            btn.classList.remove('active', 'btn-primary');
        });
    }    
};

const render = (type, data) => views[type]?.(data);

// --- 2. Instanciación del TecladoService ---
const tecladoService = new TecladoService((intencion) => {
    console.log("Intención procesada:", intencion);

    // Transformación visual vía Helper
    const htmlVisor = VisorHelper.generarEtiqueta(intencion.valor, intencion.type);

    switch (intencion.type) {
        case 'INPUT_CHAR':
        case 'COMMAND':
        case 'ACTION':
            render('display', htmlVisor);
            // Limpiamos los estilos de "activado" en el teclado virtual
            render('resetUIModifiers');
            break;
            
        case 'ERROR':
            render('error', intencion.valor);
            break;
    }
});

const payloadKey = (char, shift = false, ctrl = false, alt = false) => { return { char, shift, ctrl, alt }; };

// --- 4. Suscripciones (Event Listeners) ---

// A. Teclado Físico
window.addEventListener('keydown', (e) => {
    // Pasamos el evento directamente, el servicio gestionará sus propiedades internas
    tecladoService.input(payloadKey(e.key, e.shiftKey, e.ctrlKey, e.altKey));

    if (['Backspace', ' ', 'Tab'].includes(e.key) || e.ctrlKey) {
        e.preventDefault();
    }
});

document.querySelectorAll(".btn-key").forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const boton = e.currentTarget;
        let valorRaw = boton.innerText.trim();
        
        // Detección de iconos de Bootstrap
        if (!valorRaw) {
            const icono = boton.querySelector('i');
            if (icono?.classList.contains('bi-shift-fill')) valorRaw = 'SHIFT';
            if (icono?.classList.contains('bi-backspace'))  valorRaw = 'BACKSPACE';
        }

        // Mapeo de nombres para compatibilidad con TecladoService
        const mapaVirtual = { 
            "ESPACIO": " ", 
            "ENTER": "ENTER", 
            "CTRL": "CONTROL", // El servicio busca 'CONTROL' para activar el flag
            "ALT": "ALT",
            "BORRAR": "BACKSPACE" 
        };
        
        const charFinal = mapaVirtual[valorRaw] || valorRaw;

        // Feedback visual para modificadores (Sticky)
        if (['CONTROL', 'ALT', 'SHIFT'].includes(charFinal)) {
            boton.classList.toggle('active');
            boton.classList.toggle('btn-primary');
        }

        // Enviamos al servicio. 
        // No necesitamos pasar los flags de estadoModificadores aquí, 
        // el servicio ya los tiene en sus propiedades this.ctrl, this.alt, etc.
        tecladoService.input(payloadKey(charFinal, false, false, false));
    });
});

document.querySelectorAll(".btn-tema").forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const { tema } = e.target.dataset;
        render('theme', tema);
    });
});