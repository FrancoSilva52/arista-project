

import { cookies } from 'next/headers';

const API_URL =
    process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5080/api';

export class ApiError extends Error {
    constructor(message: string, public status: number) {
        super(message);
        this.name = 'ApiError';
    }
}

export async function apiServer<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = (await cookies()).get('token')?.value;
    const esFormData = options.body instanceof FormData;

    const respuesta = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        cache: 'no-store',
        headers: {
            ...(esFormData ? {} : { 'Content-Type': 'application/json' }),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });

    if (!respuesta.ok) {
        const body = await respuesta.json().catch(() => null);

        const primerError = body?.errors
            ? (Object.values(body.errors) as string[][])[0]?.[0]
            : undefined;

        throw new ApiError(
            body?.error ??
            primerError ??
            body?.title ??
            `Error al comunicarse con el servidor (${respuesta.status}).`,
            respuesta.status
        );
    }

    if (respuesta.status === 204) {
        return undefined as T;
    }

    return respuesta.json() as Promise<T>;
}
