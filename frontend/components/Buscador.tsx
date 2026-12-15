'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function Buscador() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [texto, setTexto] = useState(searchParams.get('q') ?? '');

    function buscar(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const params = new URLSearchParams(searchParams.toString());

        if (texto.trim()) {
            params.set('q', texto.trim());
        } else {
            params.delete('q');
        }

        params.delete('page');

        const query = params.toString();
        router.push(query ? `/contenedores?${query}` : '/contenedores');
    }

    return (
        <form onSubmit={buscar} className="flex gap-2">
            <input
                type="search"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Buscar contenedores..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2"
            />
            <button
                type="submit"
                className="rounded-lg bg-marca px-4 py-2 text-white"
            >
                Buscar
            </button>
        </form>
    );
}
