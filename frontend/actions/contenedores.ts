'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { apiServer, ApiError } from '@/lib/api-server';
import { aPayload, contenedorSchema, type ContenedorFormValues } from '@/lib/schemas/contenedor';
import type { Disponibilidad, ResultadoAccion } from '@/lib/types';

async function llamar(path: string, init: RequestInit, mensaje: string): Promise<ResultadoAccion> {
    try {
        await apiServer(path, init);
    } catch (e) {
        if (e instanceof ApiError && (e.status === 401 || e.status === 403)) redirect('/login');
        return { error: e instanceof ApiError ? e.message : mensaje };
    }
}

export async function crearContenedor(valores: ContenedorFormValues): Promise<ResultadoAccion> {
    const datos = contenedorSchema.safeParse(valores);
    if (!datos.success) return { error: 'Revisá los datos del formulario.' };

    const r = await llamar('/admin/contenedores', { method: 'POST', body: JSON.stringify(aPayload(datos.data)) }, 'No se pudo guardar.');
    if (r?.error) return r;

    revalidatePath('/admin/contenedores');
    revalidatePath('/contenedores');
    redirect('/admin/contenedores');
}

export async function actualizarContenedor(id: number, valores: ContenedorFormValues): Promise<ResultadoAccion> {
    const datos = contenedorSchema.safeParse(valores);
    if (!datos.success) return { error: 'Revisá los datos del formulario.' };

    const r = await llamar(`/admin/contenedores/${id}`, { method: 'PUT', body: JSON.stringify(aPayload(datos.data)) }, 'No se pudo guardar.');
    if (r?.error) return r;

    revalidatePath('/admin/contenedores');
    revalidatePath('/contenedores');
    redirect('/admin/contenedores');
}

export async function eliminarContenedor(id: number): Promise<ResultadoAccion> {
    const r = await llamar(`/admin/contenedores/${id}`, { method: 'DELETE' }, 'No se pudo dar de baja.');
    if (r?.error) return r;

    revalidatePath('/admin/contenedores');
    revalidatePath('/contenedores');
}

export async function cambiarDisponibilidad(
    id: number,
    disponibilidad: Disponibilidad,
    comentario?: string,
): Promise<ResultadoAccion> {
    const r = await llamar(
        `/admin/contenedores/${id}/disponibilidad`,
        { method: 'PATCH', body: JSON.stringify({ disponibilidad, comentario: comentario?.trim() || null }) },
        'No se pudo cambiar.',
    );
    if (r?.error) return r;

    revalidatePath('/admin/contenedores');
    revalidatePath('/contenedores');
}

export async function cambiarDestacado(
    id: number,
    destacado: boolean,
): Promise<ResultadoAccion> {
    const r = await llamar(
        `/admin/contenedores/${id}/destacado`,
        {
            method: 'PATCH',
            body: JSON.stringify({ destacado }),
        },
        'No se pudo cambiar el destacado.',
    );

    if (r?.error) return r;

    revalidatePath('/admin/contenedores');
    revalidatePath('/contenedores');
    revalidatePath('/');
}
