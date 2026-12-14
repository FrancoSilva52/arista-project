import { Suspense } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { obtenerConfiguracion } from '@/lib/configuracion';

export const metadata: Metadata = { title: 'Solicitud enviada', robots: { index: false } };

export default function EnviadaPage({ searchParams }: PageProps<'/solicitud-enviada'>) {
    return (
        <section className="mx-auto max-w-lg text-center">
            <h1 className="mb-4 text-3xl font-bold">¡Gracias! Recibimos tu solicitud</h1>
            <Suspense fallback={null}>
                <Detalle searchParams={searchParams} />
            </Suspense>
            <Link href="/contenedores" className="mt-8 inline-block rounded border px-6 py-3">Volver al catálogo</Link>
        </section>
    );
}

async function Detalle({ searchParams }: { searchParams: PageProps<'/solicitud-enviada'>['searchParams'] }) {
    const { numero } = await searchParams;
    const config = await obtenerConfiguracion();
    // Solo mostramos el número si tiene la forma esperada (no pintamos cualquier cosa que venga en la URL).
    const valido = typeof numero === 'string' && /^(COT|CON)-\d{6}$/.test(numero);

    return (
        <>
            {valido && (
                <p className="text-lg">
                    Tu número de solicitud es <strong className="text-marca">{numero}</strong>. Guardalo para hacer el seguimiento.
                </p>
            )}
            <p className="mt-2 text-gray-600">{config?.tiempoRespuesta ?? 'Te vamos a contactar a la brevedad.'}</p>
        </>
    );
}