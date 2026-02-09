import { METEOSOURCE_CONFIG } from '../../config';
import { WeatherRequestSchema } from './request.schema';
import { PointResponseSchema, type PointResponse } from './response.schema';

/**
 * El Adapter/Connector: Valida, construye la URL y transforma la respuesta.
 */
export const fetchPointWeather = async (placeId: string): Promise<PointResponse> => {
  
  // 1. Preparamos el objeto completo para Zod
  // Combinamos el placeId que viene de la UI con las constantes de config.ts
  const rawRequest = {
    place_id: placeId,
    key: METEOSOURCE_CONFIG.API_KEY,
    language: METEOSOURCE_CONFIG.DEFAULT_PARAMS.LANGUAGE,
    units: METEOSOURCE_CONFIG.DEFAULT_PARAMS.UNITS,
    sections: 'current'
  };

  // 2. Validamos la entrada (Si falta la KEY o el ID, Zod salta aquí)
  const validatedParams = WeatherRequestSchema.parse(rawRequest);

  // 3. Construimos la URL limpia
  const url = new URL(METEOSOURCE_CONFIG.BASE_URL + METEOSOURCE_CONFIG.ENDPOINTS.POINT);
  
  // 4. Inyectamos los parámetros validados a la URL
  // Al usar validatedParams, nos aseguramos de usar solo lo que Zod aprobó
  Object.entries(validatedParams).forEach(([key, value]) => {
    url.searchParams.append(key, String(value));
  });

  // 5. Petición al servidor
  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Fallo en Meteosource: ${response.status} ${response.statusText}`);
  }

  const rawData = await response.json();

  // 6. Validamos que la respuesta del servidor coincida con nuestro contrato
  // Esto evita que la app explote si la API cambia su formato de pronto
  return PointResponseSchema.parse(rawData);
};