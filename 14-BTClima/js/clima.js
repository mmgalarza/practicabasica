/**
 * ClimaService - Fuente de Verdad (Dominio)
 * Gestiona estados atmosféricos y factores físicos.
 */
class ClimaService extends EventTarget {
    constructor() {
        super();
        
        // Estados posibles del sistema
        this.ESTADOS = {
            DESPEJADO: "despejado",
            NUBLADO: "nublado",
            LLUVIOSO: "lluvioso",
            TORMENTA: "tormenta",
            VENTOSO: "ventoso",
            NEVADO: "nevado",
            NEBLINA: "neblina"
        };

        // Estado inicial
        this._estado = this.ESTADOS.DESPEJADO;
        
        // Factores iniciales (Valores por defecto)
        this._factores = {
            temperatura: 24,
            humedad: 30,
            vientoVel: 5,
            vientoDir: 45, // grados
            sensacion: 25,
            presion: 1013
        };
    }

    // --- GETTERS ---
    get estado() { return this._estado; }
    get factores() { return { ...this._factores }; }

    /**
     * Setter principal para cambiar el clima
     * @param {string} nuevoEstado - Debe ser un valor de this.ESTADOS
     */
    setEstado(nuevoEstado) {
        if (!Object.values(this.ESTADOS).includes(nuevoEstado)) {
            console.error("Estado climático no válido:", nuevoEstado);
            return;
        }

        const estadoAnterior = this._estado;
        this._estado = nuevoEstado;

        // Al cambiar el estado, ajustamos los factores automáticamente para dar realismo
        this._ajustarFactoresSegunEstado(nuevoEstado);
        
        this._notificarCambio(estadoAnterior);
    }

    /**
     * Permite modificar un factor individual (ej. desde un slider en el futuro)
     */
    setFactor(nombre, valor) {
        if (this._factores.hasOwnProperty(nombre)) {
            this._factores[nombre] = valor;
            this._notificarCambio();
        }
    }

    /**
     * Lógica de Negocio: Relación entre estado y factores
     */
    _ajustarFactoresSegunEstado(estado) {
        switch (estado) {
            case this.ESTADOS.DESPEJADO:
                this._factores = { temperatura: 28, humedad: 20, vientoVel: 2, vientoDir: 0, sensacion: 30, presion: 1020 };
                break;
            case this.ESTADOS.LLUVIOSO:
                this._factores = { temperatura: 18, humedad: 85, vientoVel: 15, vientoDir: 180, sensacion: 16, presion: 1005 };
                break;
            case this.ESTADOS.TORMENTA:
                this._factores = { temperatura: 15, humedad: 95, vientoVel: 45, vientoDir: 220, sensacion: 12, presion: 998 };
                break;
            case this.ESTADOS.NEVADO:
                this._factores = { temperatura: -2, humedad: 60, vientoVel: 10, vientoDir: 350, sensacion: -7, presion: 1010 };
                break;
            case this.ESTADOS.NEBLINA:
                this._factores = { temperatura: 12, humedad: 100, vientoVel: 0, vientoDir: 0, sensacion: 12, presion: 1015 };
                break;
            case this.ESTADOS.VENTOSO:
                this._factores.vientoVel = 60;
                this._factores.presion = 1000;
                break;
            case this.ESTADOS.NUBLADO:
                this._factores.humedad = 65;
                this._factores.temperatura = 20;
                break;
        }
    }

    _notificarCambio(anterior = null) {
        this.dispatchEvent(new CustomEvent("cambio", {
            detail: {
                estado: this._estado,
                factores: this._factores,
                anterior: anterior,
                timestamp: new Date().toLocaleTimeString()
            }
        }));
    }
}