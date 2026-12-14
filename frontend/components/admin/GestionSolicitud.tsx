'use client';

import { useActionState } from 'react';
import { actualizarSolicitud, type GestionState, type ValoresGestion } from '@/actions/solicitudes-admin';
import { linkWhatsApp } from '@/lib/whatsapp';
import { ESTADOS_CONSULTA, type ConsultaDetalle } from '@/lib/types';

const campo =
  'rounded-md border border-neutro bg-fondo px-3 py-2 text-base text-tinta placeholder:text-neutro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento';
const etiqueta = 'grid gap-1 text-sm font-medium text-tinta';
const foco = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento';

function numeroWhatsApp(telefono: string) {
  const digitos = telefono.replace(/\D/g, '');
  return digitos.length === 10 ? `549${digitos}` : digitos;
}

export default function GestionSolicitud({ s }: { s: ConsultaDetalle }) {
  const [state, formAction, pending] = useActionState<GestionState, FormData>(actualizarSolicitud.bind(null, s.id), {});
  const v: ValoresGestion = state.valores ?? {
    estado: s.estado,
    responsable: s.responsable ?? '',
    notaInterna: s.notaInterna ?? '',
  };
  const saludo = `Hola ${s.nombre}, te escribimos de Arista por tu solicitud ${s.numero}.`;

  return (
    <div className="grid h-fit gap-6 rounded-lg border border-superficie bg-superficie/40 p-5">
      <div className="grid gap-2">
        <h2 className="text-lg font-bold text-marca">Responder</h2>
        <div className="flex flex-wrap gap-3">
          {s.telefono && (
            <a
              href={linkWhatsApp(numeroWhatsApp(s.telefono), saludo)}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-md bg-[#25D366] px-4 py-2 font-semibold text-white transition-opacity hover:opacity-90 ${foco}`}
            >
              Por WhatsApp
            </a>
          )}
          {s.email && (
            <a
              href={`mailto:${s.email}?subject=${encodeURIComponent(`Tu solicitud ${s.numero}`)}&body=${encodeURIComponent(saludo)}`}
              className={`rounded-md border border-marca px-4 py-2 font-semibold text-marca transition-colors hover:bg-marca hover:text-fondo ${foco}`}
            >
              Por email
            </a>
          )}
        </div>
        {s.telefono && s.telefono.replace(/\D/g, '').length < 10 && (
          <p className="text-xs text-neutro-oscuro">El teléfono parece incompleto: revisá el número antes de escribir.</p>
        )}
      </div>

      <form key={state.envios ?? 0} action={formAction} className="grid gap-4">
        <h2 className="text-lg font-bold text-marca">Seguimiento</h2>
        <label className={etiqueta}>
          Estado
          <select name="estado" defaultValue={v.estado} className={campo}>
            {ESTADOS_CONSULTA.map((e) => <option key={e.valor} value={e.valor}>{e.texto}</option>)}
          </select>
        </label>
        <label className={etiqueta}>
          Responsable
          <input name="responsable" defaultValue={v.responsable} maxLength={80} className={campo} placeholder="Martín (ventas)" />
        </label>
        <label className={etiqueta}>
          Nota interna <span className="text-xs font-normal text-neutro-oscuro">(no la ve el cliente)</span>
          <textarea name="notaInterna" defaultValue={v.notaInterna} maxLength={1000} rows={4} className={campo} />
        </label>

        {state.error && (
          <p role="alert" className="rounded-md border border-alerta/40 bg-alerta/10 p-3 text-sm text-alerta-oscuro">{state.error}</p>
        )}
        {state.ok && <p role="status" className="text-sm font-medium text-marca">Guardado.</p>}

        <button
          disabled={pending}
          className={`justify-self-start rounded-md bg-marca px-6 py-3 font-semibold text-fondo transition-colors hover:bg-marca-oscuro disabled:opacity-60 ${foco}`}
        >
          {pending ? 'Guardando…' : 'Guardar'}
        </button>
      </form>
    </div>
  );
}
