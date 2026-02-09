import { fetchTimeZone } from './gettimezone/api.connector';
import { type HusoResponse } from './gettimezone/response.schema';

export class HusoService {
  async getDatosHorarios(lat: string, lon: string): Promise<HusoResponse | null> {
    try {
      return await fetchTimeZone(lat, lon);
      
    } catch (error) {
      console.error("🔴 Fallo en HusoService:", 
        error instanceof Error ? error.message : "Error desconocido"
      );
      
      return null;
    }
  }
}