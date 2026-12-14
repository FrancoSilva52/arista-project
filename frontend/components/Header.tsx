
import Link from "next/link";
import HeaderMenuDismissal from "@/components/HeaderMenuDismissal";

const dropdownClassName =
    "absolute right-0 top-full z-50 mt-2 min-w-44 rounded-lg border border-superficie bg-fondo py-2 text-sm text-tinta shadow-lg";

const dropdownLinkClassName =
    "block px-4 py-2 transition-colors hover:bg-superficie hover:text-marca focus-visible:bg-superficie focus-visible:outline-none";

type MockUserRole = "seller" | "customer" | null;

const mockUserRole: MockUserRole = null;

export default function Header() {
    return (
        <header className="shrink-0 bg-marca text-white">
            <nav
                aria-label="Navegación principal"
                className="flex w-full flex-wrap items-center justify-between gap-4 px-[5%] py-3"
            >
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-3 text-xl font-bold tracking-tight"
                >
                    <span
                        aria-hidden="true"
                        className="size-8 rounded border border-white/50"
                    />
                    <span>
                        Arista<span className="text-acento">.</span>
                    </span>
                </Link>

                <div className="flex flex-wrap items-center justify-end gap-2 text-sm font-medium sm:gap-3">
                    <details className="group relative" data-header-menu>
                        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-3 py-2 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento [&::-webkit-details-marker]:hidden">
                            Catálogo
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="size-4 transition-transform group-open:rotate-180"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M5.22 7.47a.75.75 0 0 1 1.06 0L10 11.19l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.53a.75.75 0 0 1 0-1.06Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </summary>
                        <ul className={dropdownClassName}>
                            <li>
                                <Link href="/#venta" className={dropdownLinkClassName}>
                                    Venta
                                </Link>
                            </li>
                            <li>
                                <Link href="/#alquileres" className={dropdownLinkClassName}>
                                    Alquileres
                                </Link>
                            </li>
                            <li>
                                <Link href="/contenedores" className={dropdownLinkClassName}>
                                    Containers
                                </Link>
                            </li>
                        </ul>
                    </details>

                    <Link
                        href="/cotizar"
                        className="rounded-md px-3 py-2 transition-colors hover:bg-white/10"
                    >
                        Cotizar
                    </Link>

                    <details className="group relative" data-header-menu>
                        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-3 py-2 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento [&::-webkit-details-marker]:hidden">
                            Información
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                className="size-4 transition-transform group-open:rotate-180"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M5.22 7.47a.75.75 0 0 1 1.06 0L10 11.19l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.53a.75.75 0 0 1 0-1.06Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </summary>
                        <ul className={dropdownClassName}>
                            <li>
                                <Link href="/contacto" className={dropdownLinkClassName}>
                                    Contacto
                                </Link>
                            </li>
                            <li>
                                <Link href="/#nosotros" className={dropdownLinkClassName}>
                                    Nosotros
                                </Link>
                            </li>
                        </ul>
                    </details>

                    <details className="group relative" data-header-menu>
                        <summary
                            aria-label="Menú de perfil"
                            className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento [&::-webkit-details-marker]:hidden"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="size-5"
                            >
                                <circle cx="12" cy="8" r="3.25" />
                                <path
                                    strokeLinecap="round"
                                    d="M5.5 20a6.5 6.5 0 0 1 13 0"
                                />
                            </svg>
                        </summary>
                        <ul className={dropdownClassName}>
                            {mockUserRole === null ? (
                                <li>
                                    <Link href="/login" className={dropdownLinkClassName}>
                                        Iniciar sesión
                                    </Link>
                                </li>
                            ) : mockUserRole === "seller" ? (
                                <>
                                    <li>
                                        <Link href="/admin/contenedores" className={dropdownLinkClassName}>
                                            Panel de administración
                                        </Link>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            className={`${dropdownLinkClassName} w-full text-left`}
                                        >
                                            Perfil
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            className={`${dropdownLinkClassName} w-full text-left`}
                                        >
                                            Cerrar sesión
                                        </button>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <button
                                            type="button"
                                            className={`${dropdownLinkClassName} w-full text-left`}
                                        >
                                            Cerrar sesión
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            className={`${dropdownLinkClassName} w-full text-left`}
                                        >
                                            Configuración de perfil
                                        </button>
                                    </li>
                                </>
                            )}
                        </ul>
                    </details>
                </div>

                <HeaderMenuDismissal />
            </nav>
        </header>
    );
}
