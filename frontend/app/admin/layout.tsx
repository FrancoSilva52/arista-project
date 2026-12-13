import Link from 'next/link';
import { logout } from '@/actions/sesion';

export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 md:grid-cols-[200px_1fr]">
      <aside className="h-fit rounded-lg bg-superficie p-4">
        <p className="mb-3 text-xs font-semibold uppercase text-neutro-oscuro">Panel</p>
        <nav className="grid gap-2 text-sm">
          <Link href="/admin/contenedores" className="hover:underline">Contenedores</Link>
          <Link href="/admin/contenedores/nuevo" className="hover:underline">Nuevo contenedor</Link>
        </nav>
        <form action={logout} className="mt-6">
          <button className="w-full rounded border px-3 py-2 text-sm hover:bg-white">Cerrar sesión</button>
        </form>
      </aside>
      <section className="min-w-0">{children}</section>
    </div>
  );
}
