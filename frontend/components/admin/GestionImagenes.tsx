'use client';

import { useState, useTransition } from 'react';
import { borrarImagen, marcarPrincipal, reordenarImagenes } from '@/actions/imagenes';
import type { Imagen, ResultadoAccion } from '@/lib/types';

const flecha =
  'rounded-md border border-neutro px-2 py-1 text-tinta transition-colors hover:border-marca hover:text-marca disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento';

export default function GestionImagenes({ contenedorId, imagenes }: { contenedorId: number; imagenes: Imagen[] }) {
  const [error, setError] = useState<string>();
  const [aBorrar, setABorrar] = useState<number>();
  const [pendiente, startTransition] = useTransition();

  const ejecutar = (accion: () => Promise<ResultadoAccion>) =>
    startTransition(async () => {
      const r = await accion();
      setError(r?.error);
      setABorrar(undefined);
    });

  const mover = (indice: number, direccion: -1 | 1) => {
    const ids = imagenes.map((i) => i.id);
    const destino = indice + direccion;
    [ids[indice], ids[destino]] = [ids[destino], ids[indice]];
    ejecutar(() => reordenarImagenes(contenedorId, ids));
  };

  if (imagenes.length === 0)
    return <p className="text-sm text-neutro-oscuro">Este contenedor todavía no tiene imágenes.</p>;

  return (
    <div>
      <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 ${pendiente ? 'opacity-60' : ''}`}>
        {imagenes.map((img, i) => (
          <li
            key={img.id}
            className={`overflow-hidden rounded-md border bg-fondo ${img.esPrincipal ? 'border-acento ring-2 ring-acento' : 'border-neutro'}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.url} alt={`Foto ${i + 1}`} className="aspect-[4/3] w-full bg-superficie object-cover" />
            <div className="flex flex-wrap items-center gap-1.5 p-2 text-xs">
              <button type="button" disabled={pendiente || i === 0} onClick={() => mover(i, -1)} aria-label="Mover antes" className={flecha}>←</button>
              <button type="button" disabled={pendiente || i === imagenes.length - 1} onClick={() => mover(i, 1)} aria-label="Mover después" className={flecha}>→</button>
              {img.esPrincipal ? (
                <span className="rounded bg-acento px-1.5 py-0.5 font-semibold text-tinta">Principal</span>
              ) : (
                <button
                  type="button"
                  disabled={pendiente}
                  onClick={() => ejecutar(() => marcarPrincipal(contenedorId, img.id))}
                  className="font-semibold text-marca underline-offset-2 hover:underline"
                >
                  Hacer principal
                </button>
              )}
              <button
                type="button"
                disabled={pendiente}
                onClick={() => (aBorrar === img.id ? ejecutar(() => borrarImagen(contenedorId, img.id)) : setABorrar(img.id))}
                onBlur={() => setABorrar((actual) => (actual === img.id ? undefined : actual))}
                className="ml-auto font-semibold text-alerta underline-offset-2 hover:text-alerta-oscuro hover:underline"
              >
                {aBorrar === img.id ? '¿Seguro?' : 'Borrar'}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {error && <p role="alert" className="mt-2 text-sm text-alerta">{error}</p>}
    </div>
  );
}
