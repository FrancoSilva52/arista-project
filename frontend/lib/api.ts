import axios from 'axios';

// Instancia de Axios configurada una sola vez para toda la app.
// La URL del backend sale de NEXT_PUBLIC_API_URL (.env.development / .env de la raíz, o la plataforma).
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5080/api',
  timeout: 5000,          // si tarda más de 5 segundos, falla
  withCredentials: true,  // manda las cookies (para el login con backend externo)
});

// Acá se pueden sumar interceptores, por ejemplo para manejar un 401 en un solo lugar:
// api.interceptors.response.use((r) => r, (error) => { ...; return Promise.reject(error); });
