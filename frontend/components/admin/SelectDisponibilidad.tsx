'use client';

import { useState, useTransition } from 'react';
import { cambiarDisponibilidad } from '@/actions/contenedores';
import { DISPONIBILIDADES } from '@/lib/schemas/contenedor';
import type { Disponibilidad } from '@/lib/types';

export default function SelectDisponibilidad({ id, valor }: { id: number; valor: Disponibilidad }) {
  const [actual, setActual] = useState(valor);
  const [error, setError] = useState<string>();
  const [pendiente, startTransition] = useTransition();

  const onChange = (nuevo: Disponibilidad) => {
    const comentario = window.prompt(`Pasar a "${nuevo}". Comentario (opcional):`, '');
    if (comentario === null) return;

    const anterior = actual;
    setActual(nuevo);
    setError(undefined);
    startTransition(async () => {
      const r = await cambiarDisponibilidad(id, nuevo, comentario);
      if (r?.error) {
        setActual(anterior);
        setError(r.error);
      }
    });
  };

  return (
    <span className="inline-flex flex-col">
      <select
        value={actual}
        disabled={pendiente}
        onChange={(e) => onChange(e.target.value as Disponibilidad)}
        aria-label="Disponibilidad"
        className="rounded-md border border-neutro bg-fondo px-2 py-1 text-sm text-tinta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
      >
        {DISPONIBILIDADES.map((d) => <option key={d}>{d}</option>)}
      </select>
      {error && <span className="max-w-48 text-xs text-alerta">{error}</span>}
    </span>
  );
}
