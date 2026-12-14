import { Suspense } from 'react';
import type { Metadata } from 'next';
import ConfiguracionForm from '@/components/admin/ConfiguracionForm';
import { apiServer } from '@/lib/api-server';
import { conSesion } from '@/lib/admin';
import type { Configuracion } from '@/lib/types';

export const metadata: Metadata = { title: 'Configuración' };

export default function ConfiguracionPage() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-bold text-marca">Datos de contacto</h1>
      <p className="mb-6 text-sm text-neutro-oscuro">Lo que cambies acá se ve en el botón de WhatsApp y en el pie de todo el sitio.</p>
      <Suspense fallback={<p className="text-neutro-oscuro">Cargando…</p>}>
        <Formulario />
      </Suspense>
    </>
  );
}

async function Formulario() {
  const config = await conSesion(() => apiServer<Configuracion>('/configuracion'));
  return <ConfiguracionForm inicial={config} />;
}
