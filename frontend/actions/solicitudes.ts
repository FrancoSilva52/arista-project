'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { apiServer, ApiError } from '@/lib/api-server';
import { aPayloadSolicitud, solicitudSchema } from '@/lib/schemas/solicitud';
import type { ConsultaCreada, SolicitudState } from '@/lib/types';

export async function enviarSolicitud(
    prev: SolicitudState,
    formData: FormData
): Promise<SolicitudState> {
    const datos = Object.fromEntries(formData);
    const envios = (prev.envios ?? 0) + 1;
    const valores = Object.fromEntries(
        [...formData].filter(([, v]) => typeof v === 'string') as [string, string][]
    );

    const r = solicitudSchema.safeParse(datos);

    if (!r.success) {
        return {
            errores: z.flattenError(r.error).fieldErrors,
            valores,
            envios,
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
            valores,
            envios,
        };
    }

    redirect(
        `/solicitud-enviada?numero=${encodeURIComponent(creada.numero)}`
    );
}