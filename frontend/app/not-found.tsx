import Link from "next/link";
import { MarcoSitio } from "@/components/MarcoSitio";

export default function PaginaNoEncontrada() {
  return (
    <MarcoSitio>
      <section className="flex flex-1 flex-col items-center justify-center py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-alerta">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-bold text-marca">
          No encontramos esa página
        </h1>
        <p className="mt-2 max-w-md text-neutro-oscuro">
          Puede que el container que buscás ya no esté publicado.
        </p>
        <Link
          href="/#containers"
          className="mt-6 inline-block rounded-md bg-marca px-5 py-3 font-semibold text-white transition-colors hover:bg-marca-oscuro"
        >
          Ver el catálogo
        </Link>
      </section>
    </MarcoSitio>
  );
}
