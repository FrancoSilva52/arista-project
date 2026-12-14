'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { apiServer, ApiError } from '@/lib/api-server';
import type { ResultadoAccion } from '@/lib/types';

async function llamar(contenedorId: number, path: string, init: RequestInit): Promise<ResultadoAccion> {
  try {
    await apiServer(`/admin/contenedores/${contenedorId}/imagenes${path}`, init);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 401 || e.status === 403)) redirect('/login');
    return { error: e instanceof ApiError ? e.message : 'No se pudo completar la acción.' };
  }
  revalidatePath(`/admin/contenedores/${contenedorId}`);
  revalidatePath('/contenedores', 'layout');
}

export async function marcarPrincipal(contenedorId: number, imagenId: number) {
  return llamar(contenedorId, `/${imagenId}/principal`, { method: 'PUT' });
}

export async function reordenarImagenes(contenedorId: number, ids: number[]) {
  return llamar(contenedorId, '/orden', { method: 'PUT', body: JSON.stringify({ ids }) });
}

export async function borrarImagen(contenedorId: number, imagenId: number) {
  return llamar(contenedorId, `/${imagenId}`, { method: 'DELETE' });
}
