
'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { apiServer, ApiError } from '@/lib/api-server';
import type { ResultadoAccion } from '@/lib/types';

async function llamar(path: string, init: RequestInit): Promise<ResultadoAccion> {
    try {
        await apiServer(`/admin/tipos-contenedor${path}`, init);
    } catch (e) {
        if (e instanceof ApiError && e.status === 401) redirect('/login');
        return { error: e instanceof ApiError ? e.message : 'No se pudo completar la acción.' };
    }

    revalidatePath('/admin/tipos');
}

export async function crearTipo(nombre: string) {
    return llamar('', { method: 'POST', body: JSON.stringify({ nombre }) });
}

export async function actualizarTipo(id: number, nombre: string) {
    return llamar(`/${id}`, { method: 'PUT', body: JSON.stringify({ nombre }) });
}

export async function eliminarTipo(id: number) {
    return llamar(`/${id}`, { method: 'DELETE' });
}
