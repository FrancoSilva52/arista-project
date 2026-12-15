import { Suspense } from 'react';
import Link from 'next/link';
import ContadorNuevas from '@/components/admin/ContadorNuevas';
import { logout } from '@/actions/sesion';

export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
    return (
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 md:grid-cols-[200px_1fr]">
            <aside className="h-fit rounded-lg border border-superficie bg-superficie/40 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-neutro-oscuro">
                    Panel
                </p>

                <nav className="grid gap-2 text-sm font-medium">
                    <Link
                        href="/admin/contenedores"
                        className="rounded-md px-2 py-1 text-tinta transition-colors hover:bg-superficie hover:text-marca"
                    >
                        Contenedores
                    </Link>

                    <Link
                        href="/admin/contenedores/nuevo"
                        className="rounded-md px-2 py-1 text-tinta transition-colors hover:bg-superficie hover:text-marca"
                    >
                        Nuevo contenedor
                    </Link>

                    <Link
                        href="/admin/solicitudes"
                        className="rounded-md px-2 py-1 text-tinta transition-colors hover:bg-superficie hover:text-marca"
                    >
                        Solicitudes
                        <Suspense fallback={null}>
                            <ContadorNuevas />
                        </Suspense>
                    </Link>

                    <Link
                        href="/admin/configuracion"
                        className="rounded-md px-2 py-1 text-tinta transition-colors hover:bg-superficie hover:text-marca"
                    >
                        Datos de contacto
                    </Link>

                    <Link
                        href="/admin/tipos"
                        className="rounded-md px-2 py-1 text-tinta transition-colors hover:bg-superficie hover:text-marca"
                    >
                        Tipos
                    </Link>
                </nav>

                <form action={logout} className="mt-6">
                    <button className="w-full rounded-md border border-marca px-3 py-2 text-sm font-semibold text-marca transition-colors hover:bg-marca hover:text-fondo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento">
                        Cerrar sesión
                    </button>
                </form>
            </aside>

            <section className="min-w-0">{children}</section>
        </div>
    );
}
