export type TipoConsulta = 'Consulta' | 'Cotizacion';

export interface ConsultaCreada {
  id: number;
  numero: string; // Ejemplo: "COT-000123"
}

/** Estado de la Server Action de solicitudes: errores por campo o un error general. */
export type SolicitudState = {
  error?: string;
  errores?: Record<string, string[] | undefined>;
};

export interface TipoContenedor {
    id: number;
    nombre: string;
}

export interface ContenedorDetalle {
    id: number;
    titulo: string;
}