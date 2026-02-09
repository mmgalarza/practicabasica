import { PointResponse } from './point/response.schema';
import { EstadoClima, FactoresClimaticos } from '../../clima'; 

/**
 * 🗺️ TRADUCTOR DE CLIMA (Versión Blindada)
 * Definimos qué parte de los factores climáticos provienen realmente de la API.
 */
export interface ClimaTraducido {
    ciudad: string;
    estado: EstadoClima;
    coords: { lat: string; lon: string };
    descripcion: string;
    // Usamos Omit para decirle a TS: "Son los factores climáticos, pero sin UV ni Visibilidad"
    factores: Omit<FactoresClimaticos, 'visibilidad' | 'uv'>;
}

const normalizarEstado = (iconNum: number): number => {
    return (iconNum >= 1 && iconNum <= 36) ? iconNum : 2; 
};

export const traducirRespuestaClima = (data: PointResponse): ClimaTraducido => {
    const { current: c, timezone } = data;

    // Aquí ya NO hay errores. Solo mapeamos lo que el Schema de la API realmente tiene.
    const factores: Omit<FactoresClimaticos, 'visibilidad' | 'uv'> = {
        temperatura: Math.round(c.temperature),
        sensacion: Math.round(c.feels_like ?? c.temperature),
        humedad: c.rel_humidity ?? 0,
        vientoVel: Math.round(c.wind?.speed ?? 0),
        vientoDir: c.wind?.angle ?? 0, 
        presion: c.pressure ?? 1013
    };

    const ciudadLimpia = timezone.split('/').pop()?.replace(/_/g, ' ') ?? 'Desconocida';

    return {
        ciudad: ciudadLimpia,
        estado: normalizarEstado(c.icon_num),
        coords: { lat: data.lat, lon: data.lon },
        descripcion: c.summary.toLowerCase(),
        factores
    };
};

import { type Place } from './findplace/response.schema';

export interface CiudadSugerida {
  id: string;
  nombreCompleto: string;
  pais: string;
}

export const traducirSugerencias = (lugares: Place[]): CiudadSugerida[] => {
  return lugares.map(lugar => ({
    id: lugar.place_id,
    nombreCompleto: `${lugar.name}${lugar.adm_area1 ? `, ${lugar.adm_area1}` : ''}`,
    pais: lugar.country
  }));
};