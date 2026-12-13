import Link from 'next/link';
import type { ContenedorListado } from '@/lib/types';
import { preciosTexto } from '@/lib/formato';
import BotonBaja from './BotonBaja';
import SelectDisponibilidad from './SelectDisponibilidad';

export default function TablaContenedores({ items }: { items: ContenedorListado[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-superficie">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead className="bg-superficie/60 text-xs text-neutro-oscuro">
          <tr>
            <th className="p-3">Foto</th>
            <th className="p-3">Título</th>
            <th className="p-3">Tipo</th>
            <th className="p-3 text-right">Precio</th>
            <th className="p-3">Disponibilidad</th>
            <th className="p-3">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((c) => (
            <tr key={c.id} className="border-t border-superficie align-middle">
              <td className="p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.imagenPrincipalUrl ?? '/contenedor-generico.svg'} alt="" className="h-12 w-16 rounded object-cover" />
              </td>
              <td className="p-3 font-medium">{c.titulo}</td>
              <td className="p-3">{c.tipo} · {c.medidaTexto}</td>
              <td className="whitespace-nowrap p-3 text-right">{preciosTexto(c).map((l) => <div key={l}>{l}</div>)}</td>
              <td className="p-3"><SelectDisponibilidad id={c.id} valor={c.disponibilidad} /></td>
              <td className="p-3">
                <div className="flex items-start gap-3">
                  <Link href={`/admin/contenedores/${c.id}`} className="text-marca underline">Editar</Link>
                  <BotonBaja id={c.id} titulo={c.titulo} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
