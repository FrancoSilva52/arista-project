'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Health = { status: string; service: string; timestamp: string };

// Llama a GET /api/health desde el navegador: si anda, la API está levantada y CORS está bien.
export default function HealthStatus() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<Health>('/health')
      .then(({ data }) => setHealth(data))
      .catch(() => setError('No se pudo conectar con el backend. ¿Está corriendo la API?'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-zinc-500">Consultando el backend…</p>;

  if (error) {
    return (
      <p className="rounded border border-red-300 bg-red-50 px-4 py-3 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
        {error}
      </p>
    );
  }

  return (
    <div className="rounded border border-green-300 bg-green-50 px-4 py-3 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-300">
      <p className="font-semibold">Backend: {health?.status}</p>
      <pre className="mt-2 overflow-x-auto text-sm">{JSON.stringify(health, null, 2)}</pre>
    </div>
  );
}
