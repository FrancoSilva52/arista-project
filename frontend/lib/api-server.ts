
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
    const respuesta = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        cache: 'no-store',
    });

    if (!respuesta.ok) {
        throw new ApiError(
            `Error al comunicarse con el servidor (${respuesta.status}).`,
            respuesta.status
        );
    }

    return respuesta.json() as Promise<T>;
}
