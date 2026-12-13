import type { Modalidad, Moneda } from './types';

export function formatoPrecio(precio: number | null, moneda: Moneda) {
  if (precio == null) return 'Consultar precio';
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: moneda, maximumFractionDigits: 0 }).format(precio);
}

export const MODALIDAD_TEXTO: Record<Modalidad, string> = {
  Venta: 'Venta',
  Alquiler: 'Alquiler',
  Ambas: 'Venta y alquiler',
};

export function preciosTexto(c: { modalidad: Modalidad; precio: number | null; precioAlquilerMensual: number | null; moneda: Moneda }) {
  const lineas: string[] = [];
  if (c.modalidad !== 'Alquiler') lineas.push(`Venta: ${formatoPrecio(c.precio, c.moneda)}`);
  if (c.modalidad !== 'Venta') {
    const alquiler = formatoPrecio(c.precioAlquilerMensual, c.moneda);
    lineas.push(`Alquiler: ${alquiler}${c.precioAlquilerMensual == null ? '' : ' / mes'}`);
  }
  return lineas;
}
