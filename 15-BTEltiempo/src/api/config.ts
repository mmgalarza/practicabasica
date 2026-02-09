export const METEOSOURCE_CONFIG = {
  BASE_URL: 'https://www.meteosource.com/api/v1/free',
  ENDPOINTS: {
    POINT: '/point',
    FINDPLACE: '/find_place',
  },
  // La credencial que el Señor Huso le muestra a Merche
  API_KEY: '(AQUI VA TU API KEY)', 
  DEFAULT_PARAMS: {
    LANGUAGE: 'en',
    UNITS: 'metric',
  }
} as const;

/**
 * CONFIGURACIÓN DEL SEÑOR HUSO
 * Aquí definimos la dirección de la "Institución" (TimeZoneDB)
 * a la que el Señor Huso va caminando.
 */
export const HUSO_CONFIG = {
  BASE_URL: 'https://api.timezonedb.com/v2.1',
  ENDPOINTS: {
    GET_ZONE: '/get-time-zone',
  },
  // La llave específica de la Institución de Zonas y Horarios
  API_KEY: '(AQUI VA TU API KEY)', 
  DEFAULT_PARAMS: {
    FORMAT: 'json',
    BY: 'position',
  }
} as const;

// Validaciones de seguridad para la orquesta
if (!METEOSOURCE_CONFIG.API_KEY) {
  console.warn("⚠️ ¡Cuidado! Falta la llave para el Chico del Clima.");
}

if (!HUSO_CONFIG.API_KEY) {
  console.warn("⚠️ ¡Cuidado! El Señor Huso no tiene su llave para entrar a la Institución.");
}