import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Paginacion from '@/components/Paginacion';
import TablaSolicitudes from '@/components/admin/TablaSolicitudes';
import { conSesion } from '@/lib/admin';
import { apiServer } from '@/lib/api-server';
import { ESTADOS_CONSULTA, type ConsultaListado, type PagedResult } from '@/lib/types';

export const metadata: Metadata = { title: 'Solicitudes' };

const TIPOS = [
  { valor: 'Cotizacion', texto: 'Cotizaciones' },
  { valor: 'Consulta', texto: 'Consultas' },
];

export default function SolicitudesPage({ searchParams }: PageProps<'/admin/solicitudes'>) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-marca">Solicitudes</h1>
      <Suspense fallback={<p className="text-neutro-oscuro">Cargando…</p>}>
        <Bandeja searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Bandeja({ searchParams }: { searchParams: PageProps<'/admin/solicitudes'>['searchParams'] }) {
  const sp = await searchParams;
  const estado = ESTADOS_CONSULTA.some((e) => e.valor === sp.estado) ? String(sp.estado) : '';
  const tipo = TIPOS.some((t) => t.valor === sp.tipo) ? String(sp.tipo) : '';
  const page = Math.max(1, Number(sp.page) || 1);

  const filtros: Record<string, string> = {};
  if (estado) filtros.estado = estado;
  if (tipo) filtros.tipo = tipo;

  const qs = new URLSearchParams({ ...filtros, page: String(page), pageSize: '20' });
  const data = await conSesion(() => apiServer<PagedResult<ConsultaListado>>(`/admin/consultas?${qs}`));

  const link = (cambios: Record<string, string>) => {
    const p = new URLSearchParams({ ...filtros, ...cambios });
    for (const [k, v] of [...p]) if (!v) p.delete(k);
    const texto = p.toString();
    return texto ? `?${texto}` : '/admin/solicitudes';
  };
  const chip = (activo: boolean) =>
    `rounded-full border px-3 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento ${
      activo ? 'border-marca bg-marca text-fondo' : 'border-neutro text-tinta hover:border-marca hover:text-marca'
    }`;

  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2" aria-label="Filtrar por estado">
        <Link href={link({ estado: '' })} className={chip(!estado)}>Todas</Link>
        {ESTADOS_CONSULTA.map((e) => (
          <Link key={e.valor} href={link({ estado: e.valor })} className={chip(estado === e.valor)}>{e.texto}</Link>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap gap-2" aria-label="Filtrar por tipo">
        <Link href={link({ tipo: '' })} className={chip(!tipo)}>Todo tipo</Link>
        {TIPOS.map((t) => (
          <Link key={t.valor} href={link({ tipo: t.valor })} className={chip(tipo === t.valor)}>{t.texto}</Link>
        ))}
      </div>

      <TablaSolicitudes items={data.items} />
      <Paginacion page={data.pageIndex} totalPages={data.totalPages} params={filtros} />
    </>
  );
}
