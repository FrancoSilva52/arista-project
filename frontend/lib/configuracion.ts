import { apiServer } from './api-server';
import type { Configuracion } from './types';

/**
 * Lee la configuración del sitio.
 * Si la API no responde, devuelve null y el sitio sigue andando sin botón.
 */
export async function obtenerConfiguracion(): Promise<Configuracion | null> {
  try {
    return await apiServer<Configuracion>('/configuracion');
  } catch {
    return null;
  }
}