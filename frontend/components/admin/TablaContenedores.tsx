import Link from 'next/link';
import type { ContenedorListado } from '@/lib/types';
import { preciosTexto } from '@/lib/formato';
import BotonBaja from './BotonBaja';
import SelectDisponibilidad from './SelectDisponibilidad';
import SwitchDestacado from './SwitchDestacado';

export default function TablaContenedores({ items }: { items: ContenedorListado[] }) {
    return (
        <div className="overflow-x-auto rounded-lg border border-superficie bg-fondo">
            <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-superficie/40 text-xs uppercase tracking-wide text-neutro-oscuro">
                    <tr>
                        <th className="p-3">Foto</th>
                        <th className="p-3">Título</th>
                        <th className="p-3">Tipo</th>
                        <th className="p-3 text-right">Precio</th>
                        <th className="p-3">Disponibilidad</th>
                        <th className="p-3">Destacado</th>
                        <th className="p-3">Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {items.map((c) => {
                        const bloqueado =
                            c.disponibilidad === 'Vendido' ||
                            c.disponibilidad === 'Alquilado';

                        return (
                            <tr
                                key={c.id}
                                className="border-t border-superficie align-middle transition-colors hover:bg-superficie/20"
                            >
                                <td className="p-3">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={c.imagenPrincipalUrl ?? '/contenedor-generico.svg'}
                                        alt=""
                                        className="h-12 w-16 rounded object-cover"
                                    />
                                </td>

                                <td className="p-3 font-medium text-tinta">
                                    {c.titulo}
                                </td>

                                <td className="p-3 text-neutro-oscuro">
                                    {c.tipo} · {c.medidaTexto}
                                </td>

                                <td className="whitespace-nowrap p-3 text-right font-semibold text-marca">
                                    {preciosTexto(c).map((l) => (
                                        <div key={l}>{l}</div>
                                    ))}
                                </td>

                                <td className="p-3">
                                    <SelectDisponibilidad
                                        id={c.id}
                                        valor={c.disponibilidad}
                                    />
                                </td>

                                <td className="p-3">
                                    <SwitchDestacado
                                        id={c.id}
                                        valor={c.destacado}
                                        bloqueado={bloqueado}
                                    />
                                </td>

                                <td className="p-3">
                                    <div className="flex items-start gap-3">
                                        <Link
                                            href={`/admin/contenedores/${c.id}`}
                                            className="font-semibold text-marca underline-offset-2 hover:underline"
                                        >
                                            Editar
                                        </Link>

                                        <BotonBaja id={c.id} titulo={c.titulo} />
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
