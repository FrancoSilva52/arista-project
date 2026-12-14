'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { apiServer, ApiError } from '@/lib/api-server';
import type { EstadoConsulta } from '@/lib/types';

export interface ValoresGestion {
  estado: EstadoConsulta;
  responsable: string;
  notaInterna: string;
}

export type GestionState = { error?: string; ok?: boolean; valores?: ValoresGestion; envios?: number };

export async function actualizarSolicitud(id: number, prev: GestionState, formData: FormData): Promise<GestionState> {
  const envios = (prev.envios ?? 0) + 1;
  const valores: ValoresGestion = {
    estado: String(formData.get('estado') ?? '') as EstadoConsulta,
    responsable: String(formData.get('responsable') ?? '').trim(),
    notaInterna: String(formData.get('notaInterna') ?? '').trim(),
  };

  try {
    await apiServer(`/admin/consultas/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        estado: valores.estado,
        responsable: valores.responsable || null,
        notaInterna: valores.notaInterna || null,
      }),
    });
  } catch (e) {
    if (e instanceof ApiError && (e.status === 401 || e.status === 403)) redirect('/login');
    return { error: e instanceof ApiError ? e.message : 'No se pudo guardar.', valores, envios };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true, valores, envios };
}
