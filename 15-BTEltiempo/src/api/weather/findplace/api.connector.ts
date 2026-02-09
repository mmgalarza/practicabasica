import { METEOSOURCE_CONFIG } from '../../config';
import { FindPlacesRequestSchema } from './request.schema';
import { FindPlacesResponseSchema, type Place } from './response.schema';

export const fetchPlaces = async (searchText: string): Promise<Place[]> => {
  
  const rawRequest = {
    text: searchText,
    key: METEOSOURCE_CONFIG.API_KEY,
    language: METEOSOURCE_CONFIG.DEFAULT_PARAMS.LANGUAGE
  };

  // Validar parámetros de entrada
  const validatedParams = FindPlacesRequestSchema.parse(rawRequest);

  const url = new URL(METEOSOURCE_CONFIG.BASE_URL + '/find_places');
  
  Object.entries(validatedParams).forEach(([key, value]) => {
    url.searchParams.append(key, String(value));
  });

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Error buscando lugar: ${response.status}`);
  }

  const rawData = await response.json();

  // Validar que la respuesta sea un array con el formato correcto
  return FindPlacesResponseSchema.parse(rawData);
};