class Reloj {
    constructor(tamaño = 250, onTick = null) {
        this._tamaño = tamaño;
        this._radio = tamaño / 2;
        this._onTick = onTick;
        this._intervalo = null;
        this._svg = this._generarInterfaz();

        this._manecillas = {
            hora:    this._svg.querySelector('.hora'),
            minuto:  this._svg.querySelector('.minuto'),
            segundo: this._svg.querySelector('.segundo')
        };
    }

    _generarInterfaz() {
        const r = this._radio;
        const t = this._tamaño;

        let marcas = '';
        for (let i = 0; i < 12; i++) {
            const angulo = i * 30;
            marcas += `<line x1="${r}" y1="${r * 0.12}" x2="${r}" y2="${r * 0.22}" 
                        transform="rotate(${angulo} ${r} ${r})" 
                        stroke="#dee2e6" stroke-width="3" stroke-linecap="round" />`;
        }

        const template = `
            <svg width="${t}" height="${t}" viewBox="0 0 ${t} ${t}" xmlns="http://www.w3.org/2000/svg">
                <circle cx="${r}" cy="${r}" r="${r - 5}" fill="white" stroke="#343a40" stroke-width="6"/>
                <g>${marcas}</g>
                <line class="hora"    x1="${r}" y1="${r}" x2="${r}" y2="${r * 0.55}" stroke="#212529" stroke-width="8" stroke-linecap="round"/>
                <line class="minuto"  x1="${r}" y1="${r}" x2="${r}" y2="${r * 0.3}" stroke="#495057" stroke-width="5" stroke-linecap="round"/>
                <line class="segundo" x1="${r}" y1="${r}" x2="${r}" y2="${r * 0.15}" stroke="#dc3545" stroke-width="2" stroke-linecap="round"/>
                <circle cx="${r}" cy="${r}" r="6" fill="#212529"/>
            </svg>
        `.trim();

        const div = document.createElement('div');
        div.innerHTML = template;
        return div.firstElementChild;
    }

    iniciar() {
        if (this._intervalo) return;
        this._actualizar();
        this._intervalo = setInterval(() => this._actualizar(), 1000);
    }

    detener() {
        clearInterval(this._intervalo);
        this._intervalo = null;
    }

    _rotar(el, deg) {
        el.setAttribute("transform", `rotate(${deg} ${this._radio} ${this._radio})`);
    }

    _actualizar() {
        const ahora = new Date();
        const s = ahora.getSeconds();
        const m = ahora.getMinutes() + s/60;
        const h = (ahora.getHours() % 12) + m/60;

        this._rotar(this._manecillas.segundo, s * 6);
        this._rotar(this._manecillas.minuto, m * 6);
        this._rotar(this._manecillas.hora, h * 30);

        if (this._onTick) this._onTick(this);
    }

    get elemento() { return this._svg; }
    get formato() {
        return new Date().toLocaleTimeString();
    }
}