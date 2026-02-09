/**
 * CLIMA.TS - Fuente de Verdad (Singleton)
 */
import { WeatherService } from './api/weather/service';
import { CiudadSugerida, traducirSugerencias } from './api/weather/ui.translate';

export type EstadoClima = number; 
export interface DetalleEstado {
    esDia: boolean;
    esNoche: boolean;
    estaSoleado: boolean;
    cieloDespejado: boolean;
    cieloParcial: boolean;
    cieloMayormente: boolean;
    cieloCubierto: boolean;
    estaNublado: boolean;
    estaLloviendo: boolean;
    estaNevando: boolean;
    hayChubascos: boolean;
    hayHelada: boolean;
    hayGranizo: boolean;
    hayNeblina: boolean;
    hayTormenta: boolean;
    hayRayos: boolean;
    hayRelampagos: boolean;
    hayRafagas: boolean;
    hayVendaval: boolean;
    hayViento: boolean;
    esLigera: boolean;
    esPosible: boolean;
    esProbable: boolean;
}

export interface FactoresClimaticos {
    temperatura: number;
    humedad: number;
    vientoVel: number;
    vientoDir: number;
    sensacion: number;
    presion: number;
    visibilidad: number; 
    uv: number;          
}

export interface DatosClima {
    estado: EstadoClima;
    factores: FactoresClimaticos;
    anterior?: EstadoClima;
    ciudad?: string;
    coords?: { lat: string; lon: string };
    detalle?: DetalleEstado;
}

export interface EstadoBusqueda {
    cargando: boolean;
    resultados: CiudadSugerida[];
    error: string | null;
}

export class ClimaStore extends EventTarget {
    private _estado: EstadoClima = 2;     
    private _factores: FactoresClimaticos = {
        temperatura: 20,
        humedad: 50,
        vientoVel: 10,
        vientoDir: 0,
        sensacion: 20,
        presion: 1013,
        visibilidad: 10,
        uv: 5
    };
    private _ciudad: string = "Simulador";
    private _placeId: string = "";
    private _weatherService: WeatherService = new WeatherService();
    private _error: string = "";
    private _coords: { lat: string; lon: string } = { lat: "0", lon: "0" };

    private readonly IDS = {
        DIA: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
        NOCHE: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
        
        SOLEADO: [2, 3, 4],
        DESPEJADO: [2, 26],
        PARCIAL: [4, 28],
        MAYORMENTE: [3, 5, 27, 29],
        CUBIERTO: [6, 7, 8, 30, 31],
        
        LLUVIA: [10, 11, 12, 13, 14, 15, 20, 21, 22, 23, 24, 32, 33, 35, 36],
        NIEVE: [16, 17, 18, 19, 20, 21, 22, 34, 35],
        TORMENTA: [14, 15, 33],
        CHUBASCOS: [13, 19, 32, 34],
        HELADA: [23, 24, 36], // Freezing rain
        GRANIZO: [25],
        NEBLINA: [9, 31],
        
        LIGERA: [10, 16],
        PROBABLE: [12, 18, 21, 24, 36]
    };

    private _busqueda: EstadoBusqueda = { cargando: false, resultados: [], error: null };

    constructor() {
        super();
    }

    // ==========================================
    // 🧠 GETTERS SEMÁNTICOS
    // ==========================================

    /** Ciclo Horario */
    get esDia(): boolean { return this.IDS.DIA.includes(this._estado); }
    get esNoche(): boolean { return this.IDS.NOCHE.includes(this._estado); }

    /** Estados del Cielo */
    get estaSoleado(): boolean { return this.IDS.SOLEADO.includes(this._estado); }
    get cieloDespejado(): boolean { return this.IDS.DESPEJADO.includes(this._estado); }
    get cieloParcial(): boolean { return this.IDS.PARCIAL.includes(this._estado); }
    get cieloMayormente(): boolean { return this.IDS.MAYORMENTE.includes(this._estado); }
    get cieloCubierto(): boolean { return this.IDS.CUBIERTO.includes(this._estado); }
    get estaNublado(): boolean { return this.cieloCubierto || this.cieloMayormente; }

    /** Precipitaciones y Fenómenos */
    get estaLloviendo(): boolean { return this.IDS.LLUVIA.includes(this._estado); }
    get estaNevando(): boolean { return this.IDS.NIEVE.includes(this._estado); }
    get hayChubascos(): boolean { return this.IDS.CHUBASCOS.includes(this._estado); }
    get hayHelada(): boolean { return this.IDS.HELADA.includes(this._estado); }
    get hayGranizo(): boolean { return this.IDS.GRANIZO.includes(this._estado); }
    get hayNeblina(): boolean { return this.IDS.NEBLINA.includes(this._estado); }

    /** Tormentas */
    get hayTormenta(): boolean { return this.IDS.TORMENTA.includes(this._estado); }
    get hayRayos(): boolean { return this.hayTormenta; }
    get hayRelampagos(): boolean { return this.hayTormenta; }

    /** Intensidad y Certeza */
    get esLigera(): boolean { return this.IDS.LIGERA.includes(this._estado); }
    get esPosible(): boolean { return this.IDS.PROBABLE.includes(this._estado); }
    get esProbable(): boolean { return this.esPosible; }
    /** Viento */
    get hayViento(): boolean { return this._factores.vientoVel > 5; }
    get hayRafagas(): boolean { return this.hayViento && this._factores.vientoVel > 20; }
    get hayVendaval(): boolean { return this.hayViento && this._factores.vientoVel > 30; }

    // --- Getters ---
    get estado(): EstadoClima { return this._estado; }
    get ciudad(): string { return this._ciudad; }
    get placeId(): string { return this._placeId; }
    get error(): string { return this._error; }
    get factores(): FactoresClimaticos { return { ...this._factores }; }
    get coords(): { lat: string; lon: string } { return { ...this._coords }; }

    // ---- Getters Búsqueda ----
    get resultadosBusqueda(): CiudadSugerida[] { return this._busqueda.resultados; }
    get estaBuscando(): boolean { return this._busqueda.cargando; }
    
    public async buscarLugares(query: string): Promise<void> {
        if (query.length < 2) return;

        this._busqueda.cargando = true;
        this._notificarBusqueda();

        try {
            const places = await this._weatherService.buscarLugares(query);
            this._busqueda.resultados = traducirSugerencias(places);
            this._busqueda.error = null;
        } catch (error) {
            this._busqueda.error = "Error al buscar ciudades";
            this._busqueda.resultados = [];
        } finally {
            this._busqueda.cargando = false;
            this._notificarBusqueda();
        }
    }

    private _notificarBusqueda(): void {
        this.dispatchEvent(new CustomEvent("busqueda_actualizada", { 
            detail: { ...this._busqueda } 
        }));
    }

    async setPlace(placeId: string): Promise<void> {
        const anterior = this._estado;
        const data = await this._weatherService.getClimaActual(placeId);
        this._placeId = placeId;
        
        if (data) {
            // Guardamos el estado anterior para la notificación
            this._estado = data.estado;
            this._ciudad = data.ciudad;            
            this._coords = { lat: data.coords.lat.toString(), lon: data.coords.lon.toString() };

            // 1. Ejecutamos la lógica de consistencia y notificación
            // (Igual que haces en setEstado)
            this._calibrarConsistencia(); 
            this._notificarCambio(anterior);

            // Si 'this.set' es necesario para un Store externo (como Pinia o Svelte), 
            // mantenlo, pero asegúrate de que los valores coincidan
            
            this.set({
                estado: data.estado,
                factores: data.factores,
                ciudad: data.ciudad
            });

        } else {
            throw new Error("No se pudieron obtener datos climáticos...");
        }
    }
    /**
     * ✅ MÉTODO FALTANTE: Permite cambios manuales (Simulador)
     */
    public setEstado(nuevoEstado: EstadoClima): void {
        const anterior = this._estado;
        this._estado = nuevoEstado;
        
        // Al ser manual, ajustamos factores automáticamente para que el visual sea coherente
        this._calibrarConsistencia(); 
        this._notificarCambio(anterior);
    }

    public NextEstado(): void {
        const anterior = this._estado;
        this._estado = this._estado >= 36 ? 1 : (this._estado + 1) as EstadoClima;
        this._calibrarConsistencia();
        this._notificarCambio(anterior);
    }

    public PreviousEstado(): void {
        const anterior = this._estado;
        this._estado = this._estado <= 1 ? 36 : (this._estado - 1) as EstadoClima;
        this._calibrarConsistencia();
        this._notificarCambio(anterior);
    }

    /**
     * Set de datos 
     */
    public set(datos: { estado: EstadoClima, factores: Partial<FactoresClimaticos>, ciudad?: string }): void {
        const anterior = this._estado;
        this._estado = datos.estado;
        this._ciudad = datos.ciudad || "Localización";

        this._factores = {
            ...this._factores,
            ...datos.factores as FactoresClimaticos
        };

        this._calibrarConsistencia();
        this._notificarCambio(anterior);
    }

    /**
     * Lógica de Negocio: Deducción de factores según el ID (1-36)
     */
    private _calibrarConsistencia(): void {
        const id = this._estado;
        
        // Visibilidad (Basado en tus 36 IDs)
        if ([9, 31].includes(id)) this._factores.visibilidad = 0.5; // Nieblas
        else if (id >= 10 && id <= 25) this._factores.visibilidad = 4; // Lluvias/Nieves
        else this._factores.visibilidad = 10;

        // UV (Noche >= 26)
        if (id >= 26) this._factores.uv = 0;
        else if (id <= 5) this._factores.uv = 8;
        else this._factores.uv = 3;

        // Ajuste de sensación térmica simple si es manual
        this._factores.sensacion = Math.round(this._factores.temperatura - (this._factores.vientoVel * 0.1));
    }

    private _notificarCambio(anterior: EstadoClima): void {
        const eventData: DatosClima = {
            estado: this._estado,
            factores: this._factores,
            anterior,
            ciudad: this._ciudad,
            coords: this._coords,
            detalle: {
                esDia: this.esDia,
                esNoche: this.esNoche,
                estaSoleado: this.estaSoleado,
                cieloDespejado: this.cieloDespejado,
                cieloParcial: this.cieloParcial,
                cieloMayormente: this.cieloMayormente,
                cieloCubierto: this.cieloCubierto,
                estaNublado: this.estaNublado,
                estaLloviendo: this.estaLloviendo,
                estaNevando: this.estaNevando,
                hayChubascos: this.hayChubascos,
                hayHelada: this.hayHelada,
                hayGranizo: this.hayGranizo,
                hayNeblina: this.hayNeblina,
                hayTormenta: this.hayTormenta,
                hayRayos: this.hayRayos,
                hayRelampagos: this.hayRelampagos,
                hayRafagas: this.hayRafagas,
                hayVendaval: this.hayVendaval,
                hayViento: this.hayViento,
                esLigera: this.esLigera,
                esPosible: this.esPosible,
                esProbable: this.esProbable
            }   
        };

        this.dispatchEvent(new CustomEvent("cambio", { detail: eventData }));
    }
}

// Exportación de la instancia única
export const clima = new ClimaStore();