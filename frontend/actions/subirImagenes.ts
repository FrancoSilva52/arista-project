'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { apiServer, ApiError } from '@/lib/api-server';

export interface ImagenSubida {
  id: number;
  url: string;
  publicId: string;
  orden: number;
  esPrincipal: boolean;
}

export type ResultadoSubidaImagenes =
  | { imagenes: ImagenSubida[] }
  | { error: string };

export async function subirImagenes(
  contenedorId: number,
  archivos: File[],
): Promise<ResultadoSubidaImagenes> {
  if (!Number.isInteger(contenedorId) || contenedorId <= 0) {
    return { error: 'El contenedor no es válido.' };
  }

  if (!archivos.length) {
    return { error: 'Seleccioná al menos una imagen.' };
  }

  if (archivos.some((archivo) => !archivo.type.startsWith('image/'))) {
    return { error: 'Todos los archivos deben ser imágenes.' };
  }

  const imagenes: ImagenSubida[] = [];

  for (const archivo of archivos) {
    const formulario = new FormData();
    formulario.append('archivo', archivo);

    try {
      const subida = await apiServer<{
        url: string;
        publicId: string;
      }>('/Imagenes/subir', {
        method: 'POST',
        body: formulario,
      });

      const registrada = await apiServer<ImagenSubida>(
        `/Imagenes/contenedor/${contenedorId}`,
        {
          method: 'POST',
          body: JSON.stringify({
            url: subida.url,
            publicId: subida.publicId,
          }),
        },
      );

      imagenes.push(registrada);
    } catch (e) {
      if (e instanceof ApiError && (e.status === 401 || e.status === 403)) {
        redirect('/login');
      }

      return {
        error: e instanceof ApiError
          ? e.message
          : `No se pudo procesar ${archivo.name}.`,
      };
    }
  }

  revalidatePath('/admin/contenedores');
  revalidatePath(`/admin/contenedores/${contenedorId}`);
  revalidatePath('/contenedores');

  return { imagenes };
}