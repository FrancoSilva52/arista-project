'use client';

import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CONDICIONES, DISPONIBILIDADES, MEDIDAS, MODALIDADES, contenedorSchema, type ContenedorFormValues,
} from '@/lib/schemas/contenedor';
import type { ResultadoAccion, TipoContenedor } from '@/lib/types';

type Props = {
  tipos: TipoContenedor[];
  accion: (valores: ContenedorFormValues) => Promise<ResultadoAccion>;
  valoresIniciales?: Partial<ContenedorFormValues>;
  textoBoton?: string;
};

const vacio: ContenedorFormValues = {
  titulo: '', tipoContenedorId: '', medida: 'Pies20', medidaDetalle: '', capacidad: '', condicion: 'Usado',
  modalidad: 'Venta', precio: '', precioAlquilerMensual: '', moneda: 'USD', ubicacion: '',
  disponibilidad: 'Disponible', descripcion: '',
};

export default function ContenedorForm({ tipos, accion, valoresIniciales, textoBoton = 'Guardar' }: Props) {
  const [errorServidor, setErrorServidor] = useState<string>();
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<ContenedorFormValues>({
    resolver: zodResolver(contenedorSchema),
    defaultValues: { ...vacio, ...valoresIniciales },
  });
  const modalidad = useWatch({ control, name: 'modalidad' });

  const onSubmit = async (valores: ContenedorFormValues) => {
    setErrorServidor(undefined);
    const r = await accion(valores);
    if (r?.error) setErrorServidor(r.error);
  };

  const campo = 'rounded-md border border-neutro bg-fondo px-3 py-2 text-base text-tinta placeholder:text-neutro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento';
  const etiqueta = 'grid gap-1 text-sm font-medium text-tinta';
  const error = (msg?: string) => msg && <span className="text-xs text-alerta">{msg}</span>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid max-w-2xl gap-4" noValidate>
      <label className={etiqueta}>
        Título *
        <input {...register('titulo')} className={campo} placeholder="Contenedor 40' High Cube usado" />
        {error(errors.titulo?.message)}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={etiqueta}>
          Tipo *
          <select {...register('tipoContenedorId')} className={campo}>
            <option value="">Elegí…</option>
            {tipos.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
          </select>
          {error(errors.tipoContenedorId?.message)}
        </label>

        <label className={etiqueta}>
          Condición *
          <select {...register('condicion')} className={campo}>
            {CONDICIONES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>

        <label className={etiqueta}>
          Medida *
          <select {...register('medida')} className={campo}>
            {MEDIDAS.map((m) => <option key={m.valor} value={m.valor}>{m.texto}</option>)}
          </select>
        </label>

        <label className={etiqueta}>
          Detalle de medida
          <input {...register('medidaDetalle')} className={campo} placeholder="12,19 x 2,44 x 2,90 m" />
        </label>

        <label className={etiqueta}>
          Capacidad
          <input {...register('capacidad')} className={campo} placeholder="76 m³ · 28.600 kg" />
        </label>

        <label className={etiqueta}>
          Modalidad *
          <select {...register('modalidad')} className={campo}>
            {MODALIDADES.map((m) => <option key={m.valor} value={m.valor}>{m.texto}</option>)}
          </select>
        </label>

        {modalidad !== 'Alquiler' && (
          <label className={etiqueta}>
            Precio de venta (vacío = “Consultar”)
            <input {...register('precio')} type="number" min="1" step="1" inputMode="numeric" className={campo} />
            {error(errors.precio?.message)}
          </label>
        )}

        {modalidad !== 'Venta' && (
          <label className={etiqueta}>
            Precio de alquiler por mes (vacío = “Consultar”)
            <input {...register('precioAlquilerMensual')} type="number" min="1" step="1" inputMode="numeric" className={campo} />
            {error(errors.precioAlquilerMensual?.message)}
          </label>
        )}

        <label className={etiqueta}>
          Moneda
          <select {...register('moneda')} className={campo}>
            <option value="USD">USD</option>
            <option value="ARS">ARS</option>
          </select>
        </label>

        <label className={etiqueta}>
          Ubicación
          <input {...register('ubicacion')} className={campo} placeholder="Buenos Aires" />
        </label>

        <label className={etiqueta}>
          Disponibilidad
          <select {...register('disponibilidad')} className={campo}>
            {DISPONIBILIDADES.map((d) => <option key={d}>{d}</option>)}
          </select>
          {error(errors.disponibilidad?.message)}
        </label>
      </div>

      <label className={etiqueta}>
        Descripción
        <textarea {...register('descripcion')} rows={5} className={campo} />
      </label>

      {errorServidor && <p role="alert" className="rounded-md border border-alerta/40 bg-alerta/10 p-3 text-sm text-alerta-oscuro">{errorServidor}</p>}

      <button disabled={isSubmitting} className="justify-self-start rounded-md bg-marca px-6 py-3 font-semibold text-fondo transition-colors hover:bg-marca-oscuro disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento">
        {isSubmitting ? 'Guardando…' : textoBoton}
      </button>
    </form>
  );
}
