import { Suspense } from 'react';
import type { Metadata } from 'next';
import ContenedorCard from '@/components/ContenedorCard';
import Paginacion from '@/components/Paginacion';
import { apiServer } from '@/lib/api-server';
import type { ContenedorListado, PagedResult } from '@/lib/types';

export const metadata: Metadata = { title: 'Catálogo' };

export default function CatalogoPage({ searchParams }: PageProps<'/contenedores'>) {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold text-marca">Contenedores en venta y alquiler</h1>
      <Suspense fallback={<p className="text-neutro-oscuro">Cargando contenedores…</p>}>
        <Listado searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function Listado({ searchParams }: { searchParams: PageProps<'/contenedores'>['searchParams'] }) {
  const { page } = await searchParams;
  const pagina = Math.max(1, Number(page) || 1);

  const data = await apiServer<PagedResult<ContenedorListado>>(`/contenedores?page=${pagina}&pageSize=12`);

  if (data.items.length === 0) {
    return <p className="rounded-md bg-superficie p-6 text-center text-neutro-oscuro">No hay contenedores publicados.</p>;
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((c) => <ContenedorCard key={c.id} c={c} />)}
      </div>
      <Paginacion page={data.pageIndex} totalPages={data.totalPages} />
    </>
  );
}
