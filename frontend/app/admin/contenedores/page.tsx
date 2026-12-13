import { Suspense } from 'react';
import Link from 'next/link';
import { apiServer } from '@/lib/api-server';
import { conSesion } from '@/lib/admin';
import TablaContenedores from '@/components/admin/TablaContenedores';
import Paginacion from '@/components/Paginacion';
import type { ContenedorListado, PagedResult } from '@/lib/types';

export default function AdminContenedoresPage({ searchParams }: PageProps<'/admin/contenedores'>) {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Contenedores</h1>
        <Link href="/admin/contenedores/nuevo" className="rounded bg-acento px-4 py-2 font-semibold text-tinta hover:bg-acento-oscuro">
          + Nuevo contenedor
        </Link>
      </div>
      <Suspense fallback={<p>Cargando…</p>}>
        <Listado searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Listado({ searchParams }: { searchParams: PageProps<'/admin/contenedores'>['searchParams'] }) {
  const { page } = await searchParams;
  const pagina = Math.max(1, Number(page) || 1);
  const data = await conSesion(() =>
    apiServer<PagedResult<ContenedorListado>>(`/admin/contenedores?page=${pagina}&pageSize=20`));

  if (data.items.length === 0) {
    return <p className="rounded bg-superficie/60 p-6 text-center">Todavía no cargaste contenedores.</p>;
  }
  return (
    <>
      <TablaContenedores items={data.items} />
      <Paginacion page={data.pageIndex} totalPages={data.totalPages} />
    </>
  );
}
