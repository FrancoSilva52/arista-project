'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="py-12 text-center">
      <p className="font-semibold text-marca">No pudimos cargar los contenedores.</p>
      <button
        onClick={reset}
        className="mt-4 rounded-md bg-marca px-4 py-2 font-semibold text-fondo transition-colors hover:bg-marca-oscuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
      >
        Reintentar
      </button>
    </div>
  );
}
