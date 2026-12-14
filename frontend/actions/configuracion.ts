'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { apiServer, ApiError } from '@/lib/api-server';

export interface ValoresConfiguracion {
  whatsAppNumero: string;
  whatsAppMensaje: string;
  emailContacto: string;
  horarioAtencion: string;
  tiempoRespuesta: string;
}

export type ConfigState = { error?: string; ok?: boolean; valores?: ValoresConfiguracion; envios?: number };

export async function actualizarConfiguracion(prev: ConfigState, formData: FormData): Promise<ConfigState> {
  const envios = (prev.envios ?? 0) + 1;
  const texto = (campo: string) => String(formData.get(campo) ?? '').trim();
  const valores: ValoresConfiguracion = {
    whatsAppNumero: texto('whatsAppNumero').replace(/\D/g, ''),
    whatsAppMensaje: texto('whatsAppMensaje'),
    emailContacto: texto('emailContacto'),
    horarioAtencion: texto('horarioAtencion'),
    tiempoRespuesta: texto('tiempoRespuesta'),
  };

  if (valores.whatsAppNumero.length < 10 || valores.whatsAppNumero.length > 15)
    return { error: 'El número tiene que tener entre 10 y 15 dígitos, con código de país.', valores, envios };
  if (valores.whatsAppMensaje.length < 5) return { error: 'Escribí un mensaje base de al menos 5 caracteres.', valores, envios };

  try {
    await apiServer('/admin/configuracion', {
      method: 'PUT',
      body: JSON.stringify({
        whatsAppNumero: valores.whatsAppNumero,
        whatsAppMensaje: valores.whatsAppMensaje,
        emailContacto: valores.emailContacto || null,
        horarioAtencion: valores.horarioAtencion || null,
        tiempoRespuesta: valores.tiempoRespuesta || null,
      }),
    });
  } catch (e) {
    if (e instanceof ApiError && (e.status === 401 || e.status === 403)) redirect('/login');
    return { error: e instanceof ApiError ? e.message : 'No se pudo guardar.', valores, envios };
  }

  revalidatePath('/', 'layout');
  return { ok: true, valores, envios };
}
