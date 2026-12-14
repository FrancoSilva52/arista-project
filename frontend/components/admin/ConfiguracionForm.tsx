'use client';

import { useActionState } from 'react';
import { actualizarConfiguracion, type ConfigState, type ValoresConfiguracion } from '@/actions/configuracion';
import type { Configuracion } from '@/lib/types';

const campo =
  'rounded-md border border-neutro bg-fondo px-3 py-2 text-base text-tinta placeholder:text-neutro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento';
const etiqueta = 'grid gap-1 text-sm font-medium text-tinta';
const ayuda = 'text-xs font-normal text-neutro-oscuro';

export default function ConfiguracionForm({ inicial }: { inicial: Configuracion }) {
  const [state, formAction, pending] = useActionState<ConfigState, FormData>(actualizarConfiguracion, {});
  const v: ValoresConfiguracion = state.valores ?? {
    whatsAppNumero: inicial.whatsAppNumero ?? '',
    whatsAppMensaje: inicial.whatsAppMensaje ?? '',
    emailContacto: inicial.emailContacto ?? '',
    horarioAtencion: inicial.horarioAtencion ?? '',
    tiempoRespuesta: inicial.tiempoRespuesta ?? '',
  };

  return (
    <form key={state.envios ?? 0} action={formAction} className="grid max-w-lg gap-5">
      <label className={etiqueta}>
        Número de WhatsApp *
        <input name="whatsAppNumero" defaultValue={v.whatsAppNumero} inputMode="numeric" className={campo} placeholder="5491122334455" />
        <span className={ayuda}>Con 54 9 adelante y sin el 15. Podés escribir espacios o guiones: se limpian solos.</span>
      </label>
      <label className={etiqueta}>
        Mensaje del botón flotante *
        <textarea name="whatsAppMensaje" defaultValue={v.whatsAppMensaje} rows={3} className={campo} placeholder="Hola, quisiera consultar por un contenedor." />
      </label>
      <label className={etiqueta}>
        Email de contacto
        <input name="emailContacto" type="email" defaultValue={v.emailContacto} className={campo} placeholder="ventas@arista.com.ar" />
      </label>
      <label className={etiqueta}>
        Horario de atención
        <input name="horarioAtencion" defaultValue={v.horarioAtencion} className={campo} placeholder="Lunes a viernes de 9 a 18" />
      </label>
      <label className={etiqueta}>
        Tiempo de respuesta
        <input name="tiempoRespuesta" defaultValue={v.tiempoRespuesta} className={campo} placeholder="Respondemos en menos de 24 h hábiles" />
        <span className={ayuda}>Los campos vacíos no se muestran en el sitio.</span>
      </label>

      {state.error && (
        <p role="alert" className="rounded-md border border-alerta/40 bg-alerta/10 p-3 text-sm text-alerta-oscuro">{state.error}</p>
      )}
      {state.ok && (
        <p role="status" className="rounded-md border border-marca/30 bg-marca/10 p-3 text-sm text-marca">¡Guardado! Ya se ve en el sitio.</p>
      )}

      <button
        disabled={pending}
        className="justify-self-start rounded-md bg-marca px-6 py-3 font-semibold text-fondo transition-colors hover:bg-marca-oscuro disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
      >
        {pending ? 'Guardando…' : 'Guardar'}
      </button>
    </form>
  );
}
