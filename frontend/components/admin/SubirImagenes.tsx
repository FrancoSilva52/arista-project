'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { subirImagenes } from '@/actions/subirImagenes';
import GestionImagenes from '@/components/admin/GestionImagenes';
import type { Imagen } from '@/lib/types';

type Props = {
  contenedorId: number;
  imagenesIniciales: Imagen[];
};

export default function SubirImagenes({
  contenedorId,
  imagenesIniciales,
}: Props) {
  const router = useRouter();

  const [archivos, setArchivos] = useState<File[]>([]);
  const [error, setError] = useState<string>();
  const [cargando, setCargando] = useState(false);

  const manejarSubida = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(undefined);

    if (!archivos.length) {
      setError('Seleccioná al menos una imagen.');
      return;
    }

    setCargando(true);

    try {
      const resultado = await subirImagenes(contenedorId, archivos);

      if ('error' in resultado) {
        setError(resultado.error);
        return;
      }

      setArchivos([]);
      router.refresh();
    } catch {
      setError('Ocurrió un error al subir las imágenes.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="mt-8 grid max-w-2xl gap-4">
      <h2 className="text-xl font-semibold text-marca">
        Imágenes del contenedor
      </h2>

      <GestionImagenes contenedorId={contenedorId} imagenes={imagenesIniciales} />

      <form onSubmit={manejarSubida} className="grid gap-3">
        <label className="grid gap-2 text-sm font-medium text-tinta">
          Seleccionar imágenes
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) =>
              setArchivos(Array.from(e.target.files ?? []))
            }
            className="rounded-md border border-neutro bg-fondo p-2 text-sm"
          />
        </label>

        {archivos.length > 0 && (
          <p className="text-sm text-neutro-oscuro">
            {archivos.length} archivo(s) seleccionado(s).
          </p>
        )}

        {error && (
          <p role="alert" className="text-sm text-alerta">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={cargando || archivos.length === 0}
          className="justify-self-start rounded-md bg-marca px-5 py-2 font-semibold text-fondo transition-colors hover:bg-marca-oscuro disabled:opacity-60"
        >
          {cargando ? 'Subiendo imágenes...' : 'Subir imágenes'}
        </button>
      </form>
    </section>
  );
}
