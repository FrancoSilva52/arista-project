import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import EstadoSolicitud from '@/components/admin/EstadoSolicitud';
import GestionSolicitud from '@/components/admin/GestionSolicitud';
import { conSesion } from '@/lib/admin';
import { apiServer, ApiError } from '@/lib/api-server';
import { formatoFecha } from '@/lib/formato';
import type { ConsultaDetalle } from '@/lib/types';

export default function SolicitudPage({ params }: PageProps<'/admin/solicitudes/[id]'>) {
  return (
    <Suspense fallback={<p className="text-neutro-oscuro">Cargando…</p>}>
      <Detalle params={params} />
    </Suspense>
  );
}

async function Detalle({ params }: { params: PageProps<'/admin/solicitudes/[id]'>['params'] }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const s = await conSesion(() => apiServer<ConsultaDetalle>(`/admin/consultas/${id}`)).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });

  const datos: [string, string | number | null][] = [
    ['Tipo', s.tipo === 'Cotizacion' ? 'Cotización' : 'Consulta'],
    ['Fecha', formatoFecha(s.fecha)],
    ['Producto', s.producto],
    ['Modalidad', s.modalidad === 'Venta' ? 'Compra' : s.modalidad === 'Alquiler' ? 'Alquiler' : s.modalidad],
    ['Cantidad', s.tipo === 'Cotizacion' ? s.cantidad : null],
    ['Entrega en', s.localidadEntrega],
    ['Plazo', s.plazoAlquilerMeses ? `${s.plazoAlquilerMeses} meses` : null],
    ['Para cuándo', s.fechaEstimada ? s.fechaEstimada.slice(0, 10).split('-').reverse().join('/') : null],
    ['Nombre', s.nombre],
    ['Teléfono', s.telefono],
    ['Email', s.email],
  ];

  return (
    <>
      <Link href="/admin/solicitudes" className="text-sm font-medium text-marca underline-offset-2 hover:underline">← Volver a solicitudes</Link>
      <div className="mb-6 mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-marca">Solicitud {s.numero}</h1>
        <EstadoSolicitud estado={s.estado} />
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            {datos.filter(([, v]) => v != null && v !== '').map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-neutro-oscuro">{k}</dt>
                <dd className="text-tinta">{v}</dd>
              </div>
            ))}
          </dl>
          {s.contenedorId && (
            <Link href={`/admin/contenedores/${s.contenedorId}`} className="mt-4 inline-block font-semibold text-marca underline-offset-2 hover:underline">
              Ver el contenedor
            </Link>
          )}
          {s.mensaje && <p className="mt-6 whitespace-pre-line rounded-md bg-superficie p-4 text-tinta">{s.mensaje}</p>}
        </div>
        <GestionSolicitud s={s} />
      </div>
    </>
  );
}
