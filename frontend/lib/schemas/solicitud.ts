import { z } from 'zod';

const textoOpcional = (max: number) =>
    z.string().trim().max(max).optional();

export const solicitudSchema = z
    .object({
        tipo: z.enum(['Consulta', 'Cotizacion']),
        contenedorId: z.string().optional(),
        tipoContenedorId: z.string().optional(),
        medida: z.string().optional(),
        modalidad: z.string().optional(),
        cantidad: z.coerce
            .number()
            .int()
            .min(1, 'Mínimo 1')
            .max(100, 'Máximo 100'),
        localidadEntrega: textoOpcional(120),
        plazoAlquilerMeses: z.string().optional(),
        fechaEstimada: z.string().optional(),
        nombre: z.string().trim().min(2, 'Escribí tu nombre').max(80),
        email: z
            .union([z.literal(''), z.email('El email no es válido')])
            .optional(),
        telefono: textoOpcional(30),
        mensaje: textoOpcional(1000),
        sitio: z.string().optional(),
    })
    .superRefine((v, ctx) => {
        const error = (path: string, message: string) =>
            ctx.addIssue({
                code: 'custom',
                path: [path],
                message,
            });

        if (!v.email && !v.telefono)
            error('telefono', 'Dejanos un email o un teléfono');

        if (v.tipo === 'Consulta' && !v.mensaje)
            error('mensaje', 'Escribí tu consulta');

        if (v.tipo === 'Cotizacion') {
            if (!v.modalidad)
                error('modalidad', 'Elegí compra o alquiler');

            if (!v.localidadEntrega)
                error('localidadEntrega', 'Indicá dónde lo entregamos');

            if (!v.contenedorId && !v.tipoContenedorId)
                error('tipoContenedorId', 'Elegí un tipo');

            if (v.modalidad === 'Alquiler' && !v.plazoAlquilerMeses)
                error('plazoAlquilerMeses', 'Indicá cuántos meses');
        }
    });

export type SolicitudValues = z.infer<typeof solicitudSchema>;

/** Convierte los datos del formulario al formato que espera la API. */
export function aPayloadSolicitud(v: SolicitudValues) {
    const numero = (s?: string) => (s ? Number(s) : null);

    return {
        tipo: v.tipo,
        contenedorId: numero(v.contenedorId),
        tipoContenedorId: numero(v.tipoContenedorId),
        medida: v.medida || null,
        modalidad: v.modalidad || null,
        cantidad: v.cantidad,
        localidadEntrega: v.localidadEntrega || null,
        plazoAlquilerMeses:
            v.modalidad === 'Alquiler' ? numero(v.plazoAlquilerMeses) : null,
        fechaEstimada: v.fechaEstimada || null,
        nombre: v.nombre,
        email: v.email || null,
        telefono: v.telefono || null,
        mensaje: v.mensaje || null,
        sitio: v.sitio || null,
    };
}
