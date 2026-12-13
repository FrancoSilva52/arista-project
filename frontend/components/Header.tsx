import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-marca text-white">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    Contenedores<span className="text-acento">.</span>
                </Link>

                <ul className="flex gap-6 text-sm font-medium">
                    <li>
                        <Link href="/contenedores" className="hover:underline">
                            Catálogo
                        </Link>
                    </li>
                    <li>
                        <Link href="/cotizar" className="hover:underline">
                            Cotizar
                        </Link>
                    </li>
                    <li>
                        <Link href="/contacto" className="hover:underline">
                            Contacto
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
