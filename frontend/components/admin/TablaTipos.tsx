
'use client';

import { useState, useTransition } from 'react';
import { actualizarTipo, crearTipo, eliminarTipo } from '@/actions/tipos';
import type { ResultadoAccion, TipoContenedor } from '@/lib/types';

export default function TablaTipos({ tipos }: { tipos: TipoContenedor[] }) {
    const [nuevo, setNuevo] = useState('');
    const [editando, setEditando] = useState<{ id: number; nombre: string }>();
    const [error, setError] = useState<string>();
    const [pendiente, startTransition] = useTransition();

    const ejecutar = (
        accion: () => Promise<ResultadoAccion>,
        alTerminar?: () => void
    ) =>
        startTransition(async () => {
            const r = await accion();
            setError(r?.error);
            if (!r?.error) alTerminar?.();
        });

    return (
        <div className="grid max-w-lg gap-4">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    ejecutar(() => crearTipo(nuevo), () => setNuevo(''));
                }}
                className="flex gap-2"
            >
                <input
                    value={nuevo}
                    onChange={(e) => setNuevo(e.target.value)}
                    placeholder="Nuevo tipo"
                    className="flex-1 rounded border px-3 py-2"
                />
                <button
                    disabled={pendiente || nuevo.trim().length < 2}
                    className="rounded bg-marca px-4 py-2 text-white disabled:opacity-50"
                >
                    Agregar
                </button>
            </form>

            {error && (
                <p role="alert" className="text-sm text-red-600">
                    {error}
                </p>
            )}

            <ul className="divide-y rounded border">
                {tipos.map((t) => (
                    <li key={t.id} className="flex items-center gap-2 p-3">
                        {editando?.id === t.id ? (
                            <>
                                <input
                                    value={editando.nombre}
                                    onChange={(e) =>
                                        setEditando({ id: t.id, nombre: e.target.value })
                                    }
                                    className="flex-1 rounded border px-2 py-1"
                                />
                                <button
                                    disabled={pendiente}
                                    onClick={() =>
                                        ejecutar(
                                            () => actualizarTipo(t.id, editando.nombre),
                                            () => setEditando(undefined)
                                        )
                                    }
                                    className="text-marca underline"
                                >
                                    Guardar
                                </button>
                                <button
                                    onClick={() => setEditando(undefined)}
                                    className="underline"
                                >
                                    Cancelar
                                </button>
                            </>
                        ) : (
                            <>
                                <span className="flex-1">{t.nombre}</span>
                                <button
                                    onClick={() =>
                                        setEditando({ id: t.id, nombre: t.nombre })
                                    }
                                    className="text-marca underline"
                                >
                                    Editar
                                </button>
                                <button
                                    disabled={pendiente}
                                    onClick={() => ejecutar(() => eliminarTipo(t.id))}
                                    className="text-red-600 underline"
                                >
                                    Borrar
                                </button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
