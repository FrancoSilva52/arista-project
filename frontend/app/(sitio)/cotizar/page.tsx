import { Suspense } from 'react';
import type { Metadata } from 'next';
import FormularioSolicitud from '@/components/FormularioSolicitud';
import type { ContenedorDetalle, TipoContenedor } from '@/lib/types';

const API_URL =
    process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5080/api';

export const metadata: Metadata = {
    title: 'Pedir cotización',
};

export default function CotizarPage({ searchParams }: PageProps<'/cotizar'>) {
    return (
        <section>
            <h1 className="mb-2 text-3xl font-bold text-marca">
                Pedir cotización
            </h1>

            <p className="mb-6 text-neutro-oscuro">
                Contanos qué necesitás y te mandamos un presupuesto.
            </p>

            <Suspense fallback={<p className="text-neutro-oscuro">Cargando...</p>}>
                <Contenido searchParams={searchParams} />
            </Suspense>
        </section>
    );
}

async function Contenido({
    searchParams,
}: {
    searchParams: PageProps<'/cotizar'>['searchParams'];
}) {
    const { contenedor } = await searchParams;
    const id = Number(contenedor);

    let tipos: TipoContenedor[] = [];
    let elegido: ContenedorDetalle | null = null;

    try {
        const respuesta = await fetch(`${API_URL}/tipos-contenedor`, {
            next: { revalidate: 60 },
        });

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los tipos de contenedor.');
        }

        tipos = await respuesta.json();
    } catch (error) {
        console.error('Error al obtener los tipos de contenedor:', error);
    }

    if (Number.isInteger(id) && id > 0) {
        try {
            const respuesta = await fetch(`${API_URL}/contenedores/${id}`, {
                next: { revalidate: 60 },
            });

            if (respuesta.ok) {
                elegido = await respuesta.json();
            }
        } catch (error) {
            console.error('Error al obtener el contenedor:', error);
        }
    }

    return (
        <FormularioSolicitud
            tipo="Cotizacion"
            tipos={tipos}
            contenedor={elegido ? { id: elegido.id, titulo: elegido.titulo } : undefined}
        />
    );
}
