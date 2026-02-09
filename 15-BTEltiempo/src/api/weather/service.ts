import { fetchPointWeather } from './point/api.connector';
import { traducirRespuestaClima, type ClimaTraducido } from './ui.translate';
import { fetchPlaces } from './findplace/api.connector';
import { type Place } from './findplace/response.schema';

export class WeatherService {
  /**
   * Obtiene el clima y lo devuelve "vestido" por el traductor.
   * Centraliza la comunicación entre el conector y la UI.
   */
  async getClimaActual(placeId: string): Promise<ClimaTraducido | null> {
    try {
      // 1. Llamada al Conector (Ahora solo necesita el ID de la ciudad)
      // El conector ya sabe poner la Key y los parámetros de config.ts
      const rawData = await fetchPointWeather(placeId);

      // 2. Pasamos por el Traductor para adaptar los datos a nuestra UI
      return traducirRespuestaClima(rawData);

    } catch (error) {
      // 3. Gestión de errores: Zod o Red
      // Si Zod detecta que la API mandó basura, el error saltará aquí.
      console.error("🔴 Fallo Crítico en WeatherService:", 
        error instanceof Error ? error.message : "Error desconocido"
      );
      
      return null;
    }
  }
  async buscarLugares(query: string): Promise<Place[]> {
    try {
      if (!query.trim()) return [];
      return await fetchPlaces(query);
    } catch (error) {
      console.error("🔴 Fallo en WeatherService (Search):", error);
      return [];
    }
  }
}