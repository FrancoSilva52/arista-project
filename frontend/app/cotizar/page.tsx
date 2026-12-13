import { Suspense } from 'react';
import type { Metadata } from 'next';
import FormularioSolicitud from '@/components/FormularioSolicitud';
import { apiServer } from '@/lib/api-server';
import type { TipoContenedor } from '@/lib/types';

export const metadata: Metadata = {
    title: 'Pedir cotización',
};

export default function CotizarPage() {
    return (
        <section>
            <h1 className="mb-2 text-3xl font-bold">Pedir cotización</h1>

            <p className="mb-6 text-gray-600">
                Contanos qué necesitás y te mandamos un presupuesto.
            </p>

            <Suspense fallback={<p>Cargando...</p>}>
                <Contenido />
            </Suspense>
        </section>
    );
}

async function Contenido() {
    let tipos: TipoContenedor[] = [];

    try {
        tipos = await apiServer<TipoContenedor[]>('/tipos-contenedor');
    } catch (error) {
        console.error('No se pudieron obtener los tipos de contenedor:', error);
    }

    return <FormularioSolicitud tipo="Cotizacion" tipos={tipos} />;
}
