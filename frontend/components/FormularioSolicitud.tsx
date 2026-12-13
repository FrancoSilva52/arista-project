'use client';

import { useActionState, useState } from 'react';
import { enviarSolicitud } from '@/actions/solicitudes';
import type { SolicitudState, TipoConsulta, TipoContenedor } from '@/lib/types';

type Props = {
    tipo: TipoConsulta;
    tipos: TipoContenedor[];
    contenedor?: { id: number; titulo: string };   // si viene desde el detalle
};

export default function FormularioSolicitud({ tipo, tipos, contenedor }: Props) {
    const [state, formAction, pending] = useActionState<SolicitudState, FormData>(enviarSolicitud, {});
    const [modalidad, setModalidad] = useState('');
    const esCotizacion = tipo === 'Cotizacion';

    const campo = 'rounded border px-3 py-2 text-base';
    const etiqueta = 'grid gap-1 text-sm font-medium';
    const error = (nombre: string) => {
        const msg = state.errores?.[nombre]?.[0];
        return msg && <span className="text-xs text-red-600">{msg}</span>;
    };

    return (
        <form action={formAction} className="grid max-w-2xl gap-4" noValidate>
            <input type="hidden" name="tipo" value={tipo} />

            {/* Campo trampa: escondido para personas. tabIndex -1 y autoComplete off para que nadie caiga por error. */}
            <input type="text" name="sitio" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            {contenedor ? (
                <p className="rounded bg-gray-50 p-3 text-sm">
                    Sobre: <strong>{contenedor.titulo}</strong>
                    <input type="hidden" name="contenedorId" value={contenedor.id} />
                </p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                    <label className={etiqueta}>
                        Tipo de contenedor {esCotizacion && '*'}
                        <select name="tipoContenedorId" className={campo} defaultValue="">
                            <option value="">Elegí…</option>
                            {tipos.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
                        </select>
                        {error('tipoContenedorId')}
                    </label>
                    <label className={etiqueta}>
                        Medida
                        <select name="medida" className={campo} defaultValue="">
                            <option value="">Cualquiera</option>
                                <option value="Pies20">20 pies</option>
                                <option value="Pies40">40 pies</option>
                                <option value="Pies40HC">40 pies High Cube</option>
                                <option value="Otra">Otra medida</option>
                        </select>
                    </label>
                </div>
            )}

            {esCotizacion && (
                <div className="grid gap-4 sm:grid-cols-2">
                    <label className={etiqueta}>
                        ¿Comprar o alquilar? *
                        <select name="modalidad" className={campo} value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
                            <option value="">Elegí…</option>
                            <option value="Venta">Comprar</option>
                            <option value="Alquiler">Alquilar</option>
                        </select>
                        {error('modalidad')}
                    </label>
                    <label className={etiqueta}>
                        Cantidad *
                        <input name="cantidad" type="number" min={1} max={100} defaultValue={1} className={campo} />
                        {error('cantidad')}
                    </label>
                    <label className={etiqueta}>
                        Localidad de entrega *
                        <input name="localidadEntrega" className={campo} placeholder="Rosario, Santa Fe" />
                        {error('localidadEntrega')}
                    </label>
                    {modalidad === 'Alquiler' ? (
                        <label className={etiqueta}>
                            ¿Por cuántos meses? *
                            <input name="plazoAlquilerMeses" type="number" min={1} max={120} className={campo} />
                            {error('plazoAlquilerMeses')}
                        </label>
                    ) : (
                        <label className={etiqueta}>
                            ¿Para cuándo lo necesitás?
                            <input name="fechaEstimada" type="date" className={campo} />
                        </label>
                    )}
                </div>
            )}
            {!esCotizacion && <input type="hidden" name="cantidad" value={1} />}

            <div className="grid gap-4 sm:grid-cols-3">
                <label className={etiqueta}>
                    Nombre *
                    <input name="nombre" autoComplete="name" className={campo} />
                    {error('nombre')}
                </label>
                <label className={etiqueta}>
                    Teléfono
                    <input name="telefono" type="tel" autoComplete="tel" className={campo} />
                    {error('telefono')}
                </label>
                <label className={etiqueta}>
                    Email
                    <input name="email" type="email" autoComplete="email" className={campo} />
                    {error('email')}
                </label>
            </div>

            <label className={etiqueta}>
                {esCotizacion ? 'Algo más que debamos saber (opcional)' : 'Tu consulta *'}
                <textarea name="mensaje" rows={4} className={campo} />
                {error('mensaje')}
            </label>

            {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}

            <button disabled={pending} className="justify-self-start rounded bg-marca px-6 py-3 font-semibold text-white disabled:opacity-60">
                {pending ? 'Enviando…' : esCotizacion ? 'Pedir cotización' : 'Enviar consulta'}
            </button>
        </form>
    );
}