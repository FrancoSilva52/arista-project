import Image from 'next/image';
import Link from 'next/link';
import type { ContenedorListado } from '@/lib/types';
import { MODALIDAD_TEXTO, preciosTexto } from '@/lib/formato';

export default function ContenedorCard({ c }: { c: ContenedorListado }) {
  return (
    <Link
      href={`/contenedores/${c.id}-${c.slug}`}
      className="group overflow-hidden rounded-lg border border-superficie bg-fondo shadow-sm transition hover:shadow-md"
    >
      <div className="relative aspect-[4/3] bg-superficie">
        <Image
          src={c.imagenPrincipalUrl ?? '/contenedor-generico.svg'}
          alt={c.titulo}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {c.disponibilidad === 'Reservado' && (
          <span className="absolute left-2 top-2 rounded bg-acento px-2 py-1 text-xs font-semibold text-tinta">Reservado</span>
        )}
      </div>
      <div className="p-4">
        <h2 className="font-semibold text-marca group-hover:underline">{c.titulo}</h2>
        <p className="text-sm text-neutro-oscuro">{c.tipo} · {c.medidaTexto} · {c.condicion}</p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutro-oscuro">{MODALIDAD_TEXTO[c.modalidad]}</p>
        {preciosTexto(c).map((linea) => (
          <p key={linea} className="mt-1 font-bold text-marca">{linea}</p>
        ))}
      </div>
    </Link>
  );
}
