'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { Imagen } from '@/lib/types';

const flecha =
  'absolute top-1/2 -translate-y-1/2 rounded-full bg-fondo/85 px-3 py-2 font-semibold text-marca shadow transition hover:bg-fondo disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento';

export default function Galeria({ imagenes, titulo }: { imagenes: Imagen[]; titulo: string }) {
  const [actual, setActual] = useState(0);
  const pista = useRef<HTMLDivElement>(null);

  if (imagenes.length === 0) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-superficie">
        <Image src="/contenedor-generico.svg" alt={titulo} fill priority className="object-contain" />
      </div>
    );
  }

  const ir = (i: number) => {
    const destino = Math.max(0, Math.min(imagenes.length - 1, i));
    const el = pista.current;
    setActual(destino);
    el?.scrollTo({ left: destino * el.clientWidth, behavior: 'smooth' });
  };

  const alDeslizar = () => {
    const el = pista.current;
    if (el && el.clientWidth > 0) setActual(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div>
      <div className="relative">
        <div
          ref={pista}
          onScroll={alDeslizar}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-lg bg-superficie [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label={`Fotos de ${titulo}`}
        >
          {imagenes.map((img, i) => (
            <div key={img.id} className="relative aspect-[4/3] w-full shrink-0 snap-start">
              <Image
                src={img.url}
                alt={`${titulo}, foto ${i + 1} de ${imagenes.length}`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                priority={i === 0}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {imagenes.length > 1 && (
          <>
            <button type="button" onClick={() => ir(actual - 1)} disabled={actual === 0} aria-label="Foto anterior" className={`${flecha} left-2`}>←</button>
            <button type="button" onClick={() => ir(actual + 1)} disabled={actual === imagenes.length - 1} aria-label="Foto siguiente" className={`${flecha} right-2`}>→</button>
            <span className="absolute bottom-2 right-2 rounded bg-tinta/70 px-2 py-1 text-xs font-semibold text-fondo" aria-live="polite">
              {actual + 1} / {imagenes.length}
            </span>
          </>
        )}
      </div>

      {imagenes.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {imagenes.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => ir(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === actual}
              className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-md bg-superficie transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento ${
                i === actual ? 'ring-2 ring-acento' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <Image src={img.url} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
