import { z } from 'zod';
import type { ContenedorDetalle } from '@/lib/types';

export const MEDIDAS = [
  { valor: 'Pies20', texto: "20'" },
  { valor: 'Pies40', texto: "40'" },
  { valor: 'Pies40HC', texto: "40' High Cube" },
  { valor: 'Otra', texto: 'Otra' },
] as const;

export const CONDICIONES = ['Nuevo', 'Usado', 'Reacondicionado'] as const;
export const MODALIDADES = [
  { valor: 'Venta', texto: 'Venta' },
  { valor: 'Alquiler', texto: 'Alquiler' },
  { valor: 'Ambas', texto: 'Venta y alquiler' },
] as const;
export const DISPONIBILIDADES = ['Disponible', 'Reservado', 'Alquilado', 'Vendido'] as const;

const precioOpcional = z
  .string()
  .optional()
  .refine((v) => !v || Number(v) > 0, 'El precio tiene que ser mayor a 0');

export const contenedorSchema = z
  .object({
    titulo: z.string().trim().min(5, 'Mínimo 5 caracteres').max(120, 'Máximo 120 caracteres'),
    tipoContenedorId: z.string().min(1, 'Elegí un tipo'),
    medida: z.enum(['Pies20', 'Pies40', 'Pies40HC', 'Otra']),
    medidaDetalle: z.string().max(100).optional(),
    capacidad: z.string().max(60).optional(),
    condicion: z.enum(CONDICIONES),
    modalidad: z.enum(['Venta', 'Alquiler', 'Ambas']),
    precio: precioOpcional,
    precioAlquilerMensual: precioOpcional,
    moneda: z.enum(['USD', 'ARS']),
    ubicacion: z.string().max(120).optional(),
    disponibilidad: z.enum(DISPONIBILIDADES),
    descripcion: z.string().max(4000).optional(),
  })
  .refine((v) => !(v.modalidad === 'Venta' && v.disponibilidad === 'Alquilado'), {
    path: ['disponibilidad'],
    message: 'Un contenedor que solo se vende no puede estar Alquilado',
  })
  .refine((v) => !(v.modalidad === 'Alquiler' && v.disponibilidad === 'Vendido'), {
    path: ['disponibilidad'],
    message: 'Un contenedor que solo se alquila no puede estar Vendido',
  });

export type ContenedorFormValues = z.infer<typeof contenedorSchema>;

export function aPayload(v: ContenedorFormValues) {
  return {
    ...v,
    tipoContenedorId: Number(v.tipoContenedorId),
    precio: v.modalidad !== 'Alquiler' && v.precio ? Number(v.precio) : null,
    precioAlquilerMensual: v.modalidad !== 'Venta' && v.precioAlquilerMensual ? Number(v.precioAlquilerMensual) : null,
    medidaDetalle: v.medidaDetalle || null,
    capacidad: v.capacidad || null,
    ubicacion: v.ubicacion || null,
    descripcion: v.descripcion || null,
  };
}

export function aValoresFormulario(c: ContenedorDetalle): ContenedorFormValues {
  return {
    titulo: c.titulo,
    tipoContenedorId: String(c.tipoContenedorId),
    medida: c.medida as ContenedorFormValues['medida'],
    medidaDetalle: c.medidaDetalle ?? '',
    capacidad: c.capacidad ?? '',
    condicion: c.condicion as ContenedorFormValues['condicion'],
    modalidad: c.modalidad,
    precio: c.precio == null ? '' : String(c.precio),
    precioAlquilerMensual: c.precioAlquilerMensual == null ? '' : String(c.precioAlquilerMensual),
    moneda: c.moneda,
    ubicacion: c.ubicacion ?? '',
    disponibilidad: c.disponibilidad,
    descripcion: c.descripcion ?? '',
  };
}
