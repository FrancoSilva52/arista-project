import { Suspense } from 'react';
import ContenedorForm from '@/components/admin/ContenedorForm';
import { crearContenedor } from '@/actions/contenedores';
import { apiServer } from '@/lib/api-server';
import type { TipoContenedor } from '@/lib/types';

export default function NuevoContenedorPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-marca">Nuevo contenedor</h1>
      <Suspense fallback={<p className="text-neutro-oscuro">Cargando…</p>}>
        <Formulario />
      </Suspense>
    </>
  );
}

async function Formulario() {
  const tipos = await apiServer<TipoContenedor[]>('/tipos-contenedor');
  return <ContenedorForm tipos={tipos} accion={crearContenedor} textoBoton="Publicar" />;
}
