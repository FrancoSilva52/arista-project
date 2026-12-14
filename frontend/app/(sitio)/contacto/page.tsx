import { Suspense } from 'react';
import type { Metadata } from 'next';
import FormularioSolicitud from '@/components/FormularioSolicitud';
import { apiServer } from '@/lib/api-server';
import { obtenerConfiguracion } from '@/lib/configuracion';
import type { TipoContenedor } from '@/lib/types';

export const metadata: Metadata = { title: 'Contacto' };

export default function ContactoPage() {
    return (
        <section>
            <h1 className="mb-6 text-3xl font-bold text-marca">Contacto</h1>
            <Suspense fallback={<p>Cargando…</p>}>
                <Contenido />
            </Suspense>
        </section>
    );
}

async function Contenido() {
    const [tipos, config] = await Promise.all([
        apiServer<TipoContenedor[]>('/tipos-contenedor'),
        obtenerConfiguracion(),
    ]);

    return (
        <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
            <FormularioSolicitud tipo="Consulta" tipos={tipos} />
            {config && (
                <aside className="grid content-start gap-2 text-sm">
                    {config.horarioAtencion && <p><strong>Horario:</strong> {config.horarioAtencion}</p>}
                    {config.tiempoRespuesta && <p>{config.tiempoRespuesta}</p>}
                    {config.emailContacto && <p><strong>Email:</strong> {config.emailContacto}</p>}
                </aside>
            )}
        </div>
    );
}