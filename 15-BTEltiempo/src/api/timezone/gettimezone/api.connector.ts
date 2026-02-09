import { parse } from 'node:path';
import { HUSO_CONFIG } from '../../config';
import { HusoRequestSchema } from './request.schema';
import { HusoResponseSchema, type HusoResponse } from './response.schema';

/**
 * El Conector del Señor Huso: 
 * Es el encargado de gestionar la comunicación con la Institución de Datos Horarios.
 */
export const fetchTimeZone = async (lat: string, lon: string): Promise<HusoResponse> => {
  
  // 1. El Señor Huso prepara los datos en su libreta
  // Convertimos a número por si acaso vienen como string de la ficha del clima
  const rawRequest = {
    key: HUSO_CONFIG.API_KEY,
    format: HUSO_CONFIG.DEFAULT_PARAMS.FORMAT,
    by: HUSO_CONFIG.DEFAULT_PARAMS.BY,
    lat: parseCoord(lat),
    lng: parseCoord(lon)
  };

  // 2. Pasamos por el fusible (Zod) para verificar que la libreta esté bien escrita
  const validatedParams = HusoRequestSchema.parse(rawRequest);

  // 3. El Señor Huso camina los 15 pasos hacia la URL de la Institución
  const url = new URL(HUSO_CONFIG.BASE_URL + HUSO_CONFIG.ENDPOINTS.GET_ZONE);
  
  // 4. Inyectamos los parámetros en la ventanilla de Merche
  Object.entries(validatedParams).forEach(([key, value]) => {
    url.searchParams.append(key, String(value));
  });

  // 5. El Señor Huso solicita la ficha
  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Error en el Banco de Datos: ${response.status} ${response.statusText}`);
  }

  const rawData = await response.json();

  // 6. Si Merche entrega la ficha con un error interno (ej. Key inválida)
  if (rawData.status === 'FAIL') {
    throw new Error(`Merche dice: ${rawData.message}`);
  }

  // 7. El Señor Huso regresa con la ficha validada y lista para el Orquestador
  return HusoResponseSchema.parse(rawData);
};

const parseCoord = (coord: string): number => {
  if (typeof coord === 'number') {
    return coord;
  }

  const direction = coord.slice(-1).toUpperCase(); // Tomamos la letra final
  const value = parseFloat(coord.slice(0, -1));    // Tomamos el número

  // Si es Sur (S) o Oeste (W), el número es negativo
  if (direction === 'S' || direction === 'W') {
    return value * -1;
  }
  
  return value;
};