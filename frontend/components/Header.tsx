
import Link from "next/link";
import { Suspense } from "react";
import HeaderMenuDismissal from "@/components/HeaderMenuDismissal";
import MenuPerfil, { OpcionIniciarSesion } from "@/components/MenuPerfil";

const dropdownClassName =
    "absolute right-0 top-full z-50 mt-2 min-w-44 rounded-lg border border-superficie bg-fondo py-2 text-sm text-tinta shadow-lg";

const dropdownLinkClassName =
    "block px-4 py-2 transition-colors hover:bg-superficie hover:text-marca focus-visible:bg-superficie focus-visible:outline-none";

export default function Header() {
    return (
        <header className="shrink-0 bg-marca text-white">
            <nav
                aria-label="Navegación principal"
                className="flex w-full flex-col items-center gap-3 px-2 py-3 sm:flex-row sm:justify-between sm:gap-4 sm:px-[5%]"
            >
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-3 text-xl font-bold tracking-tight"
                >
                    <span
                        aria-hidden="true"
                        className="grid size-8 place-items-center rounded-lg border border-white/50 bg-marca text-sm font-extrabold text-acento"
                    >
                        A
                    </span>
                    <span>
                        Arista<span className="text-acento">.</span>
                    </span>
                </Link>

                <div className="flex w-full flex-nowrap items-center justify-center gap-0.5 text-xs font-medium sm:w-auto sm:justify-end sm:gap-3 sm:text-sm">
                    <details className="group relative" data-header-menu>
                        <summary className="flex cursor-pointer list-none items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-2 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento sm:gap-2 sm:px-3 [&::-webkit-details-marker]:hidden">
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
                                <Link href="/contenedores?modalidad=Venta" className={dropdownLinkClassName}>
                                    Venta
                                </Link>
                            </li>
                            <li>
                                <Link href="/contenedores?modalidad=Alquiler" className={dropdownLinkClassName}>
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
                        className="whitespace-nowrap rounded-md px-1.5 py-2 transition-colors hover:bg-white/10 sm:px-3"
                    >
                        Cotizar
                    </Link>

                    <details className="group relative" data-header-menu>
                        <summary className="flex cursor-pointer list-none items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-2 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento sm:gap-2 sm:px-3 [&::-webkit-details-marker]:hidden">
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
                        </ul>
                    </details>

                    <details className="group relative shrink-0" data-header-menu>
                        <summary
                            aria-label="Menú de perfil"
                            className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento sm:size-10 [&::-webkit-details-marker]:hidden"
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
                            <Suspense fallback={<OpcionIniciarSesion />}>
                                <MenuPerfil />
                            </Suspense>
                        </ul>
                    </details>
                </div>

                <HeaderMenuDismissal />
            </nav>
        </header>
    );
}
