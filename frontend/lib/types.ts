
export type Disponibilidad = 'Disponible' | 'Reservado' | 'Alquilado' | 'Vendido';
export type Modalidad = 'Venta' | 'Alquiler' | 'Ambas';
export type Moneda = 'USD' | 'ARS';

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  pageIndex: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface ContenedorListado {
  id: number;
  titulo: string;
  slug: string;
  tipoContenedorId: number;
  tipo: string;
  medida: string;
  medidaTexto: string;
  condicion: string;
  modalidad: Modalidad;
  precio: number | null;
  precioAlquilerMensual: number | null;
  moneda: Moneda;
  disponibilidad: Disponibilidad;
  destacado: boolean;
  imagenPrincipalUrl: string | null;
}

export interface Imagen {
  id: number;
  url: string;
  publicId: string;
  orden: number;
  esPrincipal: boolean;
}

export interface ContenedorDetalle extends ContenedorListado {
  descripcion: string | null;
  medidaDetalle: string | null;
  capacidad: string | null;
  ubicacion: string | null;
  imagenes: Imagen[];
}

export interface TipoContenedor {
  id: number;
  nombre: string;
}

export type ResultadoAccion = { error?: string } | undefined;

export interface Movimiento {
  id: number;
  disponibilidadAnterior: Disponibilidad | null;
  disponibilidadNueva: Disponibilidad;
  comentario: string | null;
  usuario: string;
  fecha: string;
}
// Tipos utilizados por Consultas y Cotizaciones.
export type TipoConsulta = 'Consulta' | 'Cotizacion';

export interface ConsultaCreada {
  id: number;
  numero: string;
}

/** Estado de la Server Action de solicitudes. */
export type SolicitudState = {
  error?: string;
  errores?: Record<string, string[] | undefined>;
  valores?: Record<string, string>;
  envios?: number;
};

export interface Configuracion {
  id: number;
  nombreSitio: string;
  descripcion: string | null;
  telefono: string | null;
  whatsAppNumero: string | null;
  whatsAppMensaje: string | null;
  emailContacto: string | null;
  direccion: string | null;
  horarioAtencion: string | null;
  tiempoRespuesta: string | null;
  logoUrl: string | null;
  fechaModificacion: string;
}

export type EstadoConsulta = 'Nueva' | 'EnProceso' | 'Respondida' | 'Cerrada';

export const ESTADOS_CONSULTA: { valor: EstadoConsulta; texto: string }[] = [
  { valor: 'Nueva', texto: 'Nueva' },
  { valor: 'EnProceso', texto: 'En proceso' },
  { valor: 'Respondida', texto: 'Respondida' },
  { valor: 'Cerrada', texto: 'Cerrada' },
];

export interface ConsultaListado {
  id: number;
  numero: string;
  tipo: TipoConsulta;
  estado: EstadoConsulta;
  fecha: string;
  nombre: string;
  email: string | null;
  telefono: string | null;
  producto: string;
  modalidad: string | null;
  cantidad: number;
}

export interface ConsultaDetalle extends ConsultaListado {
  contenedorId: number | null;
  contenedorTitulo: string | null;
  localidadEntrega: string | null;
  plazoAlquilerMeses: number | null;
  fechaEstimada: string | null;
  mensaje: string | null;
  responsable: string | null;
  notaInterna: string | null;
}
