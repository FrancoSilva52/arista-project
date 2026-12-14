import Link from 'next/link';
import EstadoSolicitud from '@/components/admin/EstadoSolicitud';
import { formatoFecha } from '@/lib/formato';
import type { ConsultaListado } from '@/lib/types';

export default function TablaSolicitudes({ items }: { items: ConsultaListado[] }) {
  if (items.length === 0)
    return <p className="rounded-md bg-superficie p-6 text-center text-neutro-oscuro">No hay solicitudes con estos filtros.</p>;

  return (
    <div className="overflow-x-auto rounded-lg border border-superficie bg-fondo">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-superficie/40 text-xs uppercase tracking-wide text-neutro-oscuro">
          <tr>
            <th className="p-3">Número</th>
            <th className="p-3">Fecha</th>
            <th className="p-3">Producto</th>
            <th className="p-3">Cliente</th>
            <th className="p-3">Estado</th>
          </tr>
        </thead>
        <tbody>
          {items.map((s) => (
            <tr key={s.id} className={`border-t border-superficie hover:bg-superficie/20 ${s.estado === 'Nueva' ? 'font-semibold' : ''}`}>
              <td className="p-3">
                <Link href={`/admin/solicitudes/${s.id}`} className="text-marca underline-offset-2 hover:underline">{s.numero}</Link>
              </td>
              <td className="whitespace-nowrap p-3 text-neutro-oscuro">{formatoFecha(s.fecha)}</td>
              <td className="p-3 text-tinta">
                {s.producto}
                {s.modalidad && (
                  <span className="font-normal text-neutro-oscuro"> · {s.modalidad === 'Venta' ? 'Compra' : 'Alquiler'} x{s.cantidad}</span>
                )}
              </td>
              <td className="p-3 text-tinta">
                {s.nombre}
                <br />
                <span className="text-xs font-normal text-neutro-oscuro">{s.telefono ?? s.email}</span>
              </td>
              <td className="p-3"><EstadoSolicitud estado={s.estado} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
