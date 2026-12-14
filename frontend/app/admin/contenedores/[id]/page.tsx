import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import ContenedorForm from '@/components/admin/ContenedorForm';
import HistorialContenedor from '@/components/admin/HistorialContenedor';
import { actualizarContenedor } from '@/actions/contenedores';
import { apiServer, ApiError } from '@/lib/api-server';
import { conSesion } from '@/lib/admin';
import { aValoresFormulario } from '@/lib/schemas/contenedor';
import type { ContenedorDetalle, TipoContenedor } from '@/lib/types';
import SubirImagenes from '@/components/admin/SubirImagenes';

export default function EditarContenedorPage({ params }: PageProps<'/admin/contenedores/[id]'>) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-marca">Editar contenedor</h1>
      <Suspense fallback={<p className="text-neutro-oscuro">Cargando…</p>}>
        <Edicion params={params} />
      </Suspense>
    </>
  );
}

async function Edicion({ params }: { params: PageProps<'/admin/contenedores/[id]'>['params'] }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const [contenedor, tipos] = await Promise.all([
    conSesion(() => apiServer<ContenedorDetalle>(`/admin/contenedores/${id}`)).catch((e) => {
      if (e instanceof ApiError && e.status === 404) notFound();
      throw e;
    }),
    apiServer<TipoContenedor[]>('/tipos-contenedor'),
  ]);

  return (
  <>
    <ContenedorForm
      tipos={tipos}
      accion={actualizarContenedor.bind(null, id)}
      valoresIniciales={aValoresFormulario(contenedor)}
      textoBoton="Guardar cambios"
    />

    <SubirImagenes
      contenedorId={id}
      imagenesIniciales={contenedor.imagenes}
    />

    <Suspense fallback={<p className="mt-12 text-sm text-neutro-oscuro">Cargando historial…</p>}>
      <HistorialContenedor contenedorId={id} />
    </Suspense>
  </>
);
}
