class Cronometro extends EventTarget {
    constructor() {
        super(); 
        this._segundosTotales = 0;
        this._intervalo = null;
    }

    iniciar() {
        if (this._intervalo) return;

        this._intervalo = setInterval(() => {
            this._segundosTotales++;
            this._emitir('tick');
        }, 1000);
    }

    detener() {
        clearInterval(this._intervalo);
        this._intervalo = null;
        this._emitir('stop');
    }

    reiniciar() {
        this.detener();
        this._segundosTotales = 0;
        this._emitir('reset');
        this._emitir('tick');
    }

    _emitir(nombreEvento) {
        this.dispatchEvent(new CustomEvent(nombreEvento, {
            detail: {
                formato: this.formato,
                segundos: this._segundosTotales,
                instancia: this
            }
        }));
    }

    get hora() { return Math.floor(this._segundosTotales / 3600); }
    get min() { return Math.floor((this._segundosTotales % 3600) / 60); }
    get seg() { return this._segundosTotales % 60; }
    get formato() {
        const f = v => v.toString().padStart(2, "0");
        return `${f(this.hora)}:${f(this.min)}:${f(this.seg)}`;
    }
}