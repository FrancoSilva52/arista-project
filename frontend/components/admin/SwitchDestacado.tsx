'use client';

import { useState, useTransition } from 'react';
import { cambiarDestacado } from '@/actions/contenedores';

interface SwitchDestacadoProps {
    id: number;
    valor: boolean;
    bloqueado?: boolean;
}

export default function SwitchDestacado({
    id,
    valor,
    bloqueado = false,
}: SwitchDestacadoProps) {
    const [destacado, setDestacado] = useState(valor);
    const [error, setError] = useState('');
    const [pendiente, iniciarTransicion] = useTransition();

    function cambiar() {
        const nuevoValor = !destacado;
        setError('');

        iniciarTransicion(async () => {
            const resultado = await cambiarDestacado(id, nuevoValor);

            if (resultado?.error) {
                setError(resultado.error);
                return;
            }

            setDestacado(nuevoValor);
        });
    }

    return (
        <div className="flex flex-col gap-1">
            <button
                type="button"
                role="switch"
                aria-checked={destacado}
                aria-label={destacado ? 'Quitar de destacados' : 'Marcar como destacado'}
                disabled={bloqueado || pendiente}
                onClick={cambiar}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marca focus-visible:ring-offset-2
          disabled:cursor-not-allowed disabled:opacity-50
          ${destacado ? 'bg-marca' : 'bg-neutro'}`}
            >
                <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
            ${destacado ? 'translate-x-6' : 'translate-x-1'}`}
                />
            </button>

            {error && (
                <p role="alert" className="max-w-48 text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
