const efectoCfg = Object.freeze({
    despejado: { particulas: false, icono: 'bi-cloud-fill opacity-0', sol: { opacity: "1", y: "0" } },
    nublado:   { particulas: false, icono: 'bi-cloud-fill text-white', sol: { opacity: "0", y: "-100px" } },
    neblina:   { particulas: false, icono: 'bi-cloud-fog2-fill text-white-50', filtro: "blur(3px) grayscale(0.3)", sol: { opacity: "0", y: "-100px" } },
    lluvioso:  { particulas: true,  icono: 'bi-cloud-drizzle-fill text-light', cantidad: 25, clase: "gota anim-caer", eje: "vertical" },
    tormenta:  { particulas: true,  icono: 'bi-cloud-lightning-rain-fill text-secondary', cantidad: 50, clase: "gota anim-tormenta", eje: "vertical" },
    nevado:    { particulas: true,  icono: 'bi-cloud-snow-fill text-white', cantidad: 40, clase: "copo anim-nevar", eje: "vertical" },
    ventoso:   { particulas: true,  icono: 'bi-wind text-light', cantidad: 15, clase: "linea-viento anim-viento", eje: "horizontal" }
});

const views = {
    nodes: {},

    /**
     * El "Detector de Fallos": Si no encuentra el nodo, lanza una excepción
     * para abortar la función que lo llamó.
     */
    get: (id) => {
        if (!views.nodes[id]) {
            const node = document.getElementById(id);
            if (!node) throw new Error(`Elemento #${id} ausente en el DOM`);
            views.nodes[id] = node;
        }
        return views.nodes[id];
    },

    /**
     * Orquestador Optimista: Usa un objeto para mapear responsabilidades.
     * Si una falla, el catch "limpia" el error y pasa a la siguiente.
     */
    actualizar: (data) => {
        const { estado, factores, anterior } = data;
        
        const tareas = {
            "Escenario":  () => views.actualizarEscenario(estado, anterior),
            "Atmosfera":  () => views.gestionarAtmosfera(estado),
            "Efectos":    () => views.initEfecto(estado),
            "Termometro": () => views.actualizarTermometro(factores.temperatura),
            "Factores":   () => views.actualizarFactores(factores),
            "Botones":    () => views.activeBtn(estado),
            "Logger":     () => views.log(`Cambiado a ${estado}`)
        };

        Object.entries(tareas).forEach(([nombre, accion]) => {
            try { 
                accion(); 
            } catch (e) { 
                console.warn(`[Optimismo] ${nombre} saltado -> ${e.message}`); 
            }
        });
    },

    actualizarEscenario: (estado, anterior) => {
        const esc = views.get('escenario');
        if (anterior) esc.classList.remove(`bg-${anterior}`);
        esc.classList.add(`bg-${estado}`);
    },

    gestionarAtmosfera: (estado) => {
        const config = efectoCfg[estado] || efectoCfg.despejado;
        const sol = views.get('visual-sol');
        const nube = views.get('visual-nube');

        sol.style.opacity = config.sol?.opacity || "0";
        sol.style.transform = `translateY(${config.sol?.y || "-100px"})`;
        nube.className = `bi ${config.icono || 'bi-cloud'}`;
    },

    initEfecto: (tipo) => {
        const esc = views.get('escenario');
        const cont = views.get("capa-efectos");
        const c = efectoCfg[tipo];

        cont.innerHTML = "";
        esc.style.filter = c.filtro || "none";

        if (c.particulas) {
            cont.innerHTML = Array.from({ length: c.cantidad }, () => {
                const pos = Math.random() * 100;
                const dur = (tipo === 'nevado' ? 3 + Math.random() * 2 : 0.6 + Math.random() * 0.4).toFixed(2);
                const coords = c.eje === "horizontal" ? `top:${pos}%; left:-200px;` : `left:${pos}%; top:-20px;`;
                const nSize = (Math.random() * 4 + 2).toFixed(0);
                const size = tipo === 'nevado' ? `width:${nSize}px; height:${nSize}px;` : ""; 
                return `<div class="${c.clase}" style="${coords} animation-delay:${(Math.random()*2).toFixed(2)}s; animation-duration:${dur}s; ${size}"></div>`;
            }).join("");
        }
    },

    actualizarTermometro: (temp) => {
        views.get('txt-temperatura').textContent = `${temp}°`;
        const merc = views.get('mercurio-nivel');
        const porc = Math.min(Math.max(((temp + 10) / 60) * 100, 5), 100);
        
        merc.style.height = `${porc}%`;
        merc.style.background = temp > 25 
            ? "linear-gradient(to top, #ff416c, #ff4b2b)" 
            : "linear-gradient(to top, #4facfe, #00f2fe)";
    },

    actualizarFactores: (f) => {
        const mapeo = {
            'val-humedad': `${f.humedad}%`,
            'val-viento': `${f.vientoVel} km/h`,
            'val-sensacion': `${f.sensacion}°`
        };
        Object.entries(mapeo).forEach(([id, val]) => views.get(id).textContent = val);
        
        const brujula = views.get('val-viento-dir');
        brujula.style.transform = `rotate(${f.vientoDir}deg)`;
    },

    activeBtn: (estado) => {
        const botones = document.querySelectorAll('.btn-clima');
        botones.forEach(btn => btn.classList.toggle('active', btn.dataset.estado === estado));
    },

    log: (msg) => {
        const visor = views.get("log-visor");
        const entry = document.createElement("div");
        entry.innerHTML = `<span class="text-secondary small">[${new Date().toLocaleTimeString()}]</span> > ${msg}`;
        visor.prepend(entry);
    }
};

/**
 * Punto de entrada global
 */
const render = (tipo, data) => {
    try {
        if (typeof views[tipo] !== 'function') throw new Error(`La vista "${tipo}" no existe.`);
        views[tipo](data);
    } catch (e) {
        console.error(`[Fallo Crítico]: ${e.message}`);
    }
};