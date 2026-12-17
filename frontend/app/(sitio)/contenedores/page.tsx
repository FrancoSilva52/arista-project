
import { Suspense } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import ContenedorCard from '@/components/ContenedorCard';
import Paginacion from '@/components/Paginacion';
import Buscador from '@/components/Buscador';
import Filtros from '@/components/Filtros';
import { apiServer } from '@/lib/api-server';
import type {
    ContenedorListado,
    PagedResult,
    TipoContenedor,
} from '@/lib/types';

export const metadata: Metadata = { title: 'Catálogo' };

type Parametros = PageProps<'/contenedores'>['searchParams'];

function obtenerValor(valor?: string | string[]): string {
    return Array.isArray(valor) ? valor[0] ?? '' : valor ?? '';
}

export default function CatalogoPage({
    searchParams,
}: {
    searchParams: Parametros;
}) {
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

            <Suspense
                fallback={
                    <p className="text-neutro-oscuro">
                        Cargando catálogo...
                    </p>
                }
            >
                <ContenidoCatalogo searchParams={searchParams} />
            </Suspense>
        </section>
    );
}

async function ContenidoCatalogo({
    searchParams,
}: {
    searchParams: Parametros;
}) {
    const consulta = await searchParams;

    const tipos = await apiServer<TipoContenedor[]>('/tipos-contenedor');

    const valores: Record<string, string> = {
        q: obtenerValor(consulta.q),
        tipoContenedorId: obtenerValor(consulta.tipoContenedorId),
        medida: obtenerValor(consulta.medida),
        condicion: obtenerValor(consulta.condicion),
        modalidad: obtenerValor(consulta.modalidad),
        disponibilidad: obtenerValor(consulta.disponibilidad),
        destacado: obtenerValor(consulta.destacado),
        precioVentaMinimo: obtenerValor(consulta.precioVentaMinimo),
        precioVentaMaximo: obtenerValor(consulta.precioVentaMaximo),
        precioAlquilerMinimo: obtenerValor(consulta.precioAlquilerMinimo),
        precioAlquilerMaximo: obtenerValor(consulta.precioAlquilerMaximo),
    };

    return (
        <>
            <Filtros tipos={tipos} valores={valores} />
            <Listado searchParams={searchParams} />
        </>
    );
}

async function Listado({
    searchParams,
}: {
    searchParams: Parametros;
}) {
    const consulta = await searchParams;

    const pagina = Math.max(1, Number(obtenerValor(consulta.page)) || 1);

    const nombresFiltros = [
        'q',
        'tipoContenedorId',
        'medida',
        'condicion',
        'modalidad',
        'disponibilidad',
        'destacado',
        'precioVentaMinimo',
        'precioVentaMaximo',
        'precioAlquilerMinimo',
        'precioAlquilerMaximo',
    ];

    const params = new URLSearchParams({
        page: String(pagina),
        pageSize: '12',
    });

    const parametrosPaginacion: Record<string, string> = {};

    for (const nombre of nombresFiltros) {
        const valor = obtenerValor(consulta[nombre]);

        if (valor) {
            params.set(nombre, valor);
            parametrosPaginacion[nombre] = valor;
        }
    }

    const data = await apiServer<PagedResult<ContenedorListado>>(
        `/contenedores?${params.toString()}`
    );

    if (data.items.length === 0) {
        const hayFiltros = nombresFiltros.some(
            (nombre) => Boolean(obtenerValor(consulta[nombre]))
        );

        return (
            <div className="rounded-md bg-superficie p-6 text-center text-neutro-oscuro">
                {hayFiltros ? (
                    <>
                        <p>
                            No encontramos contenedores con los filtros seleccionados.
                        </p>
                        <Link
                            href="/contenedores"
                            className="mt-3 inline-block text-marca underline"
                        >
                            Limpiar filtros y ver todos los contenedores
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
            <div className="mb-4 text-sm text-neutro-oscuro">
                {data.totalCount} contenedor(es) encontrado(s)
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.items.map((c) => (
                    <ContenedorCard key={c.id} c={c} />
                ))}
            </div>

            <Paginacion
                page={data.pageIndex}
                totalPages={data.totalPages}
                params={parametrosPaginacion}
            />
        </>
    );
}
