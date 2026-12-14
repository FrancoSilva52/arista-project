import type { Configuracion } from './types';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5080/api';

export async function obtenerConfiguracion(): Promise<Configuracion | null> {
  try {
    const respuesta = await fetch(`${API_URL}/configuracion`, {
      next: { revalidate: 60 },
    });

    if (!respuesta.ok) return null;

    return (await respuesta.json()) as Configuracion;
  } catch {
    return null;
  }
}