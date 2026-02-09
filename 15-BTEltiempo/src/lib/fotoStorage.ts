
export interface Recuerdo<T> {
  contenido: T;
  timestamp: number;
}

export type FotografoEstado = 'success' | 'error' | 'empty' | 'corrupt';

const ALBUM_KEY = 'app_recuerdo_profesional';

const notificar = (mensaje: string, detalle?: any) => {
  const evento = new CustomEvent('FOTOGRAFO_NOTIFICA', {
    detail: { mensaje, ...detalle }
  });
  window.dispatchEvent(evento);
};

export const tomarFoto = <T>(contenido: T): void => {
  try {
    const recuerdo: Recuerdo<T> = { contenido, timestamp: Date.now() };
    localStorage.setItem(ALBUM_KEY, JSON.stringify(recuerdo));
    
    // Notificamos con elegancia
    notificar("¡Hecho! La foto está guardada y el negativo a buen recaudo.", { estado: 'success' });
  } catch (e) {
    notificar("¡Problemas! No he podido guardar la foto.", { estado: 'error', error: e });
  }
};

export const recuperarFoto = <T>(): T | null => {
  const raw = localStorage.getItem(ALBUM_KEY);
  
  if (!raw) {
    notificar("No existe una fotografia!", { estado: 'empty' });
    return null;
  }

  try {
    const recuerdo = JSON.parse(raw) as Recuerdo<T>;
    notificar("Fotografia recuperada correctamente.", { estado: 'success' });
    return recuerdo.contenido;
  } catch {
    notificar("La fotografía está corrupta.", { estado: 'corrupt' });
    return null;
  }
};