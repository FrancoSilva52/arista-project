
import ContenedorCard from './ContenedorCard';
import { apiServer } from '@/lib/api-server';
import type { ContenedorListado } from '@/lib/types';

export default async function SeccionDestacados() {
    const items = await apiServer<ContenedorListado[]>('/contenedores/destacados')
        .catch(() => []);

    if (items.length === 0) return null;

    return (
        <section className="mt-16">
            <h2 className="mb-6 text-2xl font-bold">Destacados</h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((c) => (
                    <ContenedorCard key={c.id} c={c} />
                ))}
            </div>
        </section>
    );
}
