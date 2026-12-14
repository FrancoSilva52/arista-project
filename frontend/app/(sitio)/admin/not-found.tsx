import Link from "next/link";

export default function NoEncontradoPanel() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-alerta">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-bold text-marca">
        No encontramos ese registro
      </h1>
      <p className="mt-2 max-w-md text-neutro-oscuro">
        Puede que se haya borrado o que el link esté mal.
      </p>
      <Link
        href="/admin/contenedores"
        className="mt-6 inline-block rounded-md bg-marca px-5 py-3 font-semibold text-white transition-colors hover:bg-marca-oscuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
      >
        Volver al panel
      </Link>
    </section>
  );
}
