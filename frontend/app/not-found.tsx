import Link from 'next/link';

export default function NotFound() {
    return (
        <section className="py-16 text-center">
            <h1 className="text-3xl font-bold">No encontramos esa página</h1>
            <p className="mt-2 text-gray-600">
                Puede que el contenedor ya no esté publicado.
            </p>
            <Link
                href="/contenedores"
                className="mt-6 inline-block rounded bg-marca px-5 py-3 text-white hover:bg-marca-oscuro"
            >
                Ver el catálogo
            </Link>
        </section>
    );
}