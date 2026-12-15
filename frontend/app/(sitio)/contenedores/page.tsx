import { Suspense } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import ContenedorCard from '@/components/ContenedorCard';
import Paginacion from '@/components/Paginacion';
import Buscador from '@/components/Buscador';
import { apiServer } from '@/lib/api-server';
import type { ContenedorListado, PagedResult } from '@/lib/types';

export const metadata: Metadata = { title: 'Catálogo' };

export default function CatalogoPage({ searchParams }: PageProps<'/contenedores'>) {
    return (
        <section>
            <h1 className="mb-6 text-3xl font-bold text-marca">
                Contenedores en venta y alquiler
            </h1>

            <div className="mb-6">
                <Suspense fallback={null}>
                    <Buscador />
                </Suspense>
            </div>

            <Suspense fallback={<p className="text-neutro-oscuro">Cargando contenedores…</p>}>
                <Listado searchParams={searchParams} />
            </Suspense>
        </section>
    );
}

async function Listado({
    searchParams,
}: {
    searchParams: PageProps<'/contenedores'>['searchParams'];
}) {
    const { page, q } = await searchParams;
    const pagina = Math.max(1, Number(page) || 1);
    const busqueda = (Array.isArray(q) ? q[0] : q)?.trim() ?? '';

    const params = new URLSearchParams({
        page: String(pagina),
        pageSize: '12',
    });

    if (busqueda) {
        params.set('q', busqueda);
    }

    const data = await apiServer<PagedResult<ContenedorListado>>(
        `/contenedores?${params.toString()}`
    );

    if (data.items.length === 0) {
        return (
            <div className="rounded-md bg-superficie p-6 text-center text-neutro-oscuro">
                {busqueda ? (
                    <>
                        <p>
                            No encontramos contenedores para <strong>{busqueda}</strong>.
                        </p>
                        <Link
                            href="/contenedores"
                            className="mt-3 inline-block text-marca underline"
                        >
                            Ver todos los contenedores
                        </Link>
                    </>
                ) : (
                    <p>No hay contenedores publicados.</p>
                )}
            </div>
        );
    }

    return (
        <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.items.map((c) => (
                    <ContenedorCard key={c.id} c={c} />
                ))}
            </div>

            <Paginacion
                page={data.pageIndex}
                totalPages={data.totalPages}
                params={busqueda ? { q: busqueda } : {}}
            />
        </>
    );
}
