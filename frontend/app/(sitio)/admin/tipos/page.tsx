import { Suspense } from 'react';
import TablaTipos from '@/components/admin/TablaTipos';
import { apiServer } from '@/lib/api-server';
import type { TipoContenedor } from '@/lib/types';

export default function TiposPage() {
    return (
        <>
            <h1 className="mb-6 text-2xl font-bold">Tipos de contenedor</h1>
            <Suspense fallback={<p>Cargando...</p>}>
                <Lista />
            </Suspense>
        </>
    );
}

async function Lista() {
    const tipos = await apiServer<TipoContenedor[]>('/tipos-contenedor');
    return <TablaTipos tipos={tipos} />;
}
