// services/huso/huso.ts
import { HusoService } from './api/timezone/service';
import { type HusoResponse } from './api/timezone/gettimezone/response.schema';

/**
 * HUSO
 * Especialista eficiente: Solo camina si es estrictamente necesario.
 */

// --- MEMORIA PRIVADA ---
const _service = new HusoService();
let _data: HusoResponse | null = null;
let _loading: boolean = false;
let _lastCoords = { lat: "", lon: "" }; // Huso recuerda dónde fue la última vez
const _bus = new EventTarget();

// --- COMUNICACIÓN ---

export const listener = (evento: string, cb: (e: any) => void) => _bus.addEventListener(evento, cb);

// --- ACCIONES ---

/** * Huso decide si camina o si usa lo que ya tiene.
 */
export const set = async (lat: string, lon: string): Promise<void> => {
  if (_loading || !lat || !lon) return;

  // INTELIGENCIA DE AHORRO: 
  // Si ya tiene ficha y las coordenadas son las mismas, Huso no se mueve del sillón.
  if (_data && _lastCoords.lat === lat && _lastCoords.lon === lon) {
    _bus.dispatchEvent(new CustomEvent('actualizado')); // Avisa que los datos están listos (aunque ya lo estuvieran)
    return;
  }
  
  _loading = true;
  _lastCoords = { lat, lon }; // Anota el nuevo destino
  _bus.dispatchEvent(new CustomEvent('loading'));

  try {
    _data = await _service.getDatosHorarios(lat, lon);
    _bus.dispatchEvent(new CustomEvent('actualizado'));
  } catch (error) {
    _data = null;
    _bus.dispatchEvent(new CustomEvent('error', { detail: error }));
  } finally {
    _loading = false;
    _bus.dispatchEvent(new CustomEvent('reposo'));
  }
};

/**
 * Huso destruye la ficha que tiene en la mano.
 * Olvida los datos y las coordenadas, quedando listo para una nueva consulta limpia.
 */
export const destroy = (): void => {
  _data = null;
  _lastCoords = { lat: "", lon: "" };
  _bus.dispatchEvent(new CustomEvent('ficha_destruida'));
};

// --- GETTERS ---

export const getPais = (): string => _data ? `${_data.countryName} (${_data.countryCode})` : "---";

export const getTime = (): string => {
  if (!_data) return "--:--";
  return _data.formatted.split(' ')[1]?.slice(0, 5) || "--:--";
};

export const getZone = (): string => _data?.zoneName || "Desconocida";

export const isNight = (): boolean => {
  if (!_data) return false;
  const hora = parseInt(getTime().split(':')[0]);
  return hora >= 20 || hora <= 6;
};

export const isReady = (): boolean => _data !== null;

// --- LOS INFORMES DE HUSO ---

export const getStats = () => ({
  isLoading: _loading,
  isReady: isReady(),
  isNight: isNight(),
  isDay: isReady() && !isNight(),
  country: getPais(),
  time: getTime(),
  zone: getZone(),
  lastUpdate: _data ? new Date().toLocaleTimeString() : null
});

export const get = () => ({
  ficha: _data,
  stats: getStats()
});