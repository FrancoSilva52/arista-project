import { notFound } from 'next/navigation';
import { apiServer, ApiError } from './api-server';
import type { ContenedorDetalle } from './types';

export async function obtenerContenedor(slug: string): Promise<ContenedorDetalle> {
  const id = Number.parseInt(slug, 10);
  if (!Number.isInteger(id) || id <= 0) notFound();

  try {
    return await apiServer<ContenedorDetalle>(`/contenedores/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
}
