import { Suspense } from 'react';
import type { Metadata } from 'next';
import FormularioSolicitud from '@/components/FormularioSolicitud';
import { apiServer } from '@/lib/api-server';
import type { ContenedorDetalle, TipoContenedor } from '@/lib/types';

export const metadata: Metadata = {
    title: 'Pedir cotización',
};

export default function CotizarPage({ searchParams }: PageProps<'/cotizar'>) {
    return (
        <section>
            <h1 className="mb-2 text-3xl font-bold text-marca">Pedir cotización</h1>

            <p className="mb-6 text-neutro-oscuro">
                Contanos qué necesitás y te mandamos un presupuesto.
            </p>

            <Suspense fallback={<p className="text-neutro-oscuro">Cargando...</p>}>
                <Contenido searchParams={searchParams} />
            </Suspense>
        </section>
    );
}

async function Contenido({ searchParams }: { searchParams: PageProps<'/cotizar'>['searchParams'] }) {
    const { contenedor } = await searchParams;
    const id = Number(contenedor);

    const [tipos, elegido] = await Promise.all([
        apiServer<TipoContenedor[]>('/tipos-contenedor').catch(() => [] as TipoContenedor[]),
        Number.isInteger(id) && id > 0
            ? apiServer<ContenedorDetalle>(`/contenedores/${id}`).catch(() => null)
            : Promise.resolve(null),
    ]);

    return (
        <FormularioSolicitud
            tipo="Cotizacion"
            tipos={tipos}
            contenedor={elegido ? { id: elegido.id, titulo: elegido.titulo } : undefined}
        />
    );
}
