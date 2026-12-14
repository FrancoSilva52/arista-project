import { apiServer } from '@/lib/api-server';

export default async function ContadorNuevas() {
  const r = await apiServer<{ cantidad: number }>('/admin/consultas/nuevas').catch(() => null);
  if (!r || r.cantidad === 0) return null;
  return (
    <span className="ml-2 rounded-full bg-acento px-2 py-0.5 text-xs font-semibold text-tinta" aria-label={`${r.cantidad} nuevas`}>
      {r.cantidad}
    </span>
  );
}
