import Link from 'next/link';

export default function Paginacion({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  const btn = 'rounded-md border border-marca px-4 py-2 text-sm font-semibold text-marca';
  return (
    <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Paginación">
      {page > 1
        ? <Link className={`${btn} transition-colors hover:bg-marca hover:text-fondo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento`} href={`?page=${page - 1}`}>← Anterior</Link>
        : <span className={`${btn} opacity-40`}>← Anterior</span>}
      <span className="text-sm text-neutro-oscuro">Página {page} de {totalPages}</span>
      {page < totalPages
        ? <Link className={`${btn} transition-colors hover:bg-marca hover:text-fondo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento`} href={`?page=${page + 1}`}>Siguiente →</Link>
        : <span className={`${btn} opacity-40`}>Siguiente →</span>}
    </nav>
  );
}
