'use client';

import { useEffect, useState, useTransition } from 'react';
import { eliminarContenedor } from '@/actions/contenedores';

export default function BotonBaja({ id, titulo }: { id: number; titulo: string }) {
  const [confirmando, setConfirmando] = useState(false);
  const [error, setError] = useState<string>();
  const [pendiente, startTransition] = useTransition();

  useEffect(() => {
    if (!confirmando) return;
    const t = setTimeout(() => setConfirmando(false), 4000);
    return () => clearTimeout(t);
  }, [confirmando]);

  const onClick = () => {
    if (!confirmando) return setConfirmando(true);
    startTransition(async () => {
      const r = await eliminarContenedor(id);
      if (r?.error) setError(r.error);
      setConfirmando(false);
    });
  };

  return (
    <span className="inline-flex flex-col">
      <button
        type="button"
        onClick={onClick}
        disabled={pendiente}
        aria-label={`Dar de baja ${titulo}`}
        className={confirmando ? 'font-semibold text-alerta-oscuro underline' : 'font-semibold text-alerta underline-offset-2 hover:underline'}
      >
        {pendiente ? 'Borrando…' : confirmando ? '¿Seguro? Tocá de nuevo' : 'Dar de baja'}
      </button>
      {error && <span className="text-xs text-alerta">{error}</span>}
    </span>
  );
}
