'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { apiServer, ApiError } from '@/lib/api-server';
import { aPayloadSolicitud, solicitudSchema } from '@/lib/schemas/solicitud';
import type { ConsultaCreada, SolicitudState } from '@/lib/types';

export async function enviarSolicitud(
    _prev: SolicitudState,
    formData: FormData
): Promise<SolicitudState> {
    const datos = Object.fromEntries(formData);

    const r = solicitudSchema.safeParse(datos);

    if (!r.success) {
        return {
            errores: z.flattenError(r.error).fieldErrors,
        };
    }

    let creada: ConsultaCreada;

    try {
        creada = await apiServer<ConsultaCreada>('/consultas', {
            method: 'POST',
            body: JSON.stringify(aPayloadSolicitud(r.data)),
        });
    } catch (e) {
        return {
            error: e instanceof ApiError
                ? e.message
                : 'No pudimos enviar tu solicitud. Probá de nuevo o escribinos por WhatsApp.',
        };
    }

    redirect(
        `/solicitud-enviada?numero=${encodeURIComponent(creada.numero)}`
    );
}