import { apiServer } from '@/lib/api-server';
import { conSesion } from '@/lib/admin';
import { formatoFecha } from '@/lib/formato';
import type { Movimiento } from '@/lib/types';

export default async function HistorialContenedor({ contenedorId }: { contenedorId: number }) {
  const movimientos = await conSesion(() =>
    apiServer<Movimiento[]>(`/admin/contenedores/${contenedorId}/movimientos`));

  return (
    <section className="mt-12 max-w-2xl">
      <h2 className="mb-4 text-xl font-bold text-marca">Historial</h2>
      {movimientos.length === 0 ? (
        <p className="rounded-md bg-superficie p-4 text-sm text-neutro-oscuro">Todavía no hubo cambios de estado.</p>
      ) : (
        <ol className="grid gap-4 border-l-2 border-marca/30 pl-4">
          {movimientos.map((m) => (
            <li key={m.id} className="relative text-sm text-tinta">
              <span className="absolute -left-[1.4rem] top-1.5 size-2.5 rounded-full bg-acento ring-2 ring-marca" />
              <p>
                <span className="text-neutro-oscuro">{formatoFecha(m.fecha)}</span>{' · '}
                {m.disponibilidadAnterior ?? '—'} → <strong className="text-marca">{m.disponibilidadNueva}</strong>
              </p>
              {m.comentario && <p className="mt-0.5">“{m.comentario}”</p>}
              <p className="mt-0.5 text-xs text-neutro-oscuro">por {m.usuario}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
