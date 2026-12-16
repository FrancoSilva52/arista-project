

import { Suspense } from 'react';
import Link from 'next/link';
import SeccionDestacados from '@/components/SeccionDestacados';
import { obtenerConfiguracion } from '@/lib/configuracion';

const BLOQUES = [
    {
        titulo: 'Venta',
        texto: 'Contenedores nuevos, usados y reacondicionados, listos para entregar.',
    },
    {
        titulo: 'Alquiler',
        texto: 'Por mes, para obra, depósito o eventos. Vos elegís el plazo.',
    },
    {
        titulo: 'Asesoramiento',
        texto: 'Te ayudamos a elegir el tipo y la medida que necesitás.',
    },
];

export const HomeComponent = () => {
    return (
        <>
            <section className="rounded-2xl bg-marca px-6 py-16 text-white">
                <h1 className="max-w-2xl text-4xl font-bold">
                    Venta y alquiler de contenedores
                </h1>

                <p className="mt-4 max-w-xl text-lg text-white/90">
                    Encontrá el contenedor que necesitás y pedí tu cotización en minutos.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                        href="/contenedores"
                        className="rounded-lg bg-white px-6 py-3 font-semibold text-marca"
                    >
                        Ver catálogo
                    </Link>

                    <Link
                        href="/cotizar"
                        className="rounded-lg bg-acento px-6 py-3 font-semibold text-white"
                    >
                        Pedir cotización
                    </Link>
                </div>
            </section>

            <section className="mt-12 grid gap-6 md:grid-cols-3">
                {BLOQUES.map((bloque) => (
                    <div key={bloque.titulo} className="rounded-lg border p-6">
                        <h2 className="text-xl font-semibold">{bloque.titulo}</h2>
                        <p className="mt-2 text-gray-600">{bloque.texto}</p>
                    </div>
                ))}
            </section>

            <Suspense fallback={<p className="mt-16">Cargando destacados…</p>}>
                <SeccionDestacados />
            </Suspense>

            <Suspense fallback={null}>
                <Atencion />
            </Suspense>
        </>
    );
};

async function Atencion() {
    const config = await obtenerConfiguracion();

    if (!config?.horarioAtencion && !config?.tiempoRespuesta) {
        return null;
    }

    return (
        <section className="mt-16 rounded-lg bg-gray-50 p-6 text-center">
            {config.horarioAtencion && (
                <p>Atendemos {config.horarioAtencion.toLowerCase()}.</p>
            )}

            {config.tiempoRespuesta && (
                <p className="text-gray-600">{config.tiempoRespuesta}</p>
            )}
        </section>
    );
}
