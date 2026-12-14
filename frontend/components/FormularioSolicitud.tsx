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
    const val = (nombre: string, inicial = '') => state.valores?.[nombre] ?? inicial;
    const esCotizacion = tipo === 'Cotizacion';

    const campo = 'w-full min-w-0 rounded-md border border-neutro bg-fondo px-3 py-2 text-base text-tinta placeholder:text-neutro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento';
    const etiqueta = 'grid min-w-0 content-start gap-1 text-sm font-medium text-tinta';
    const error = (nombre: string) => {
        const msg = state.errores?.[nombre]?.[0];
        return msg && <span className="text-xs text-alerta">{msg}</span>;
    };

    return (
        <form key={state.envios ?? 0} action={formAction} className="grid max-w-2xl gap-4" noValidate>
            <input type="hidden" name="tipo" value={tipo} />

            {/* Campo trampa: escondido para personas. tabIndex -1 y autoComplete off para que nadie caiga por error. */}
            <input type="text" name="sitio" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            {contenedor ? (
                <p className="rounded-md border border-superficie bg-superficie/40 p-3 text-sm text-tinta">
                    Sobre: <strong>{contenedor.titulo}</strong>
                    <input type="hidden" name="contenedorId" value={contenedor.id} />
                </p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                    <label className={etiqueta}>
                        Tipo de contenedor {esCotizacion && '*'}
                        <select name="tipoContenedorId" className={campo} defaultValue={val('tipoContenedorId')}>
                            <option value="">Elegí…</option>
                            {tipos.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
                        </select>
                        {error('tipoContenedorId')}
                    </label>
                    <label className={etiqueta}>
                        Medida
                        <select name="medida" className={campo} defaultValue={val('medida')}>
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
                        <input name="cantidad" type="number" min={1} max={100} defaultValue={val('cantidad', '1')} className={campo} />
                        {error('cantidad')}
                    </label>
                    <label className={etiqueta}>
                        Localidad de entrega *
                        <input name="localidadEntrega" defaultValue={val('localidadEntrega')} className={campo} placeholder="Rosario, Santa Fe" />
                        {error('localidadEntrega')}
                    </label>
                    {modalidad === 'Alquiler' ? (
                        <label className={etiqueta}>
                            ¿Por cuántos meses? *
                            <input name="plazoAlquilerMeses" type="number" min={1} max={120} defaultValue={val('plazoAlquilerMeses')} className={campo} />
                            {error('plazoAlquilerMeses')}
                        </label>
                    ) : (
                        <label className={etiqueta}>
                            ¿Para cuándo lo necesitás?
                            <input name="fechaEstimada" type="date" defaultValue={val('fechaEstimada')} className={campo} />
                        </label>
                    )}
                </div>
            )}
            {!esCotizacion && <input type="hidden" name="cantidad" value={1} />}

            <div className="grid gap-4 sm:grid-cols-3">
                <label className={etiqueta}>
                    Nombre *
                    <input name="nombre" autoComplete="name" defaultValue={val('nombre')} className={campo} />
                    {error('nombre')}
                </label>
                <label className={etiqueta}>
                    Teléfono
                    <input name="telefono" type="tel" autoComplete="tel" defaultValue={val('telefono')} className={campo} />
                    {error('telefono')}
                </label>
                <label className={etiqueta}>
                    Email
                    <input name="email" type="email" autoComplete="email" defaultValue={val('email')} className={campo} />
                    {error('email')}
                </label>
            </div>

            <label className={etiqueta}>
                {esCotizacion ? 'Algo más que debamos saber (opcional)' : 'Tu consulta *'}
                <textarea name="mensaje" rows={4} defaultValue={val('mensaje')} className={campo} />
                {error('mensaje')}
            </label>

            {state.error && <p role="alert" className="rounded-md border border-alerta/40 bg-alerta/10 p-3 text-sm text-alerta-oscuro">{state.error}</p>}

            <button disabled={pending} className="justify-self-start rounded-md bg-marca px-6 py-3 font-semibold text-fondo transition-colors hover:bg-marca-oscuro disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento">
                {pending ? 'Enviando…' : esCotizacion ? 'Pedir cotización' : 'Enviar consulta'}
            </button>
        </form>
    );
}