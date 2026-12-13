import Link from 'next/link';

export default function Paginacion({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  const btn = 'rounded-md border border-superficie px-4 py-2 text-sm';
  return (
    <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Paginación">
      {page > 1
        ? <Link className={`${btn} hover:bg-superficie`} href={`?page=${page - 1}`}>← Anterior</Link>
        : <span className={`${btn} opacity-40`}>← Anterior</span>}
      <span className="text-sm">Página {page} de {totalPages}</span>
      {page < totalPages
        ? <Link className={`${btn} hover:bg-superficie`} href={`?page=${page + 1}`}>Siguiente →</Link>
        : <span className={`${btn} opacity-40`}>Siguiente →</span>}
    </nav>
  );
}
