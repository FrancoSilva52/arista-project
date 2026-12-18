import { Suspense } from 'react';
import Link from 'next/link';
import { obtenerContenedor } from '@/lib/contenedores';
import { MODALIDAD_TEXTO, preciosTexto } from '@/lib/formato';
import BotonWhatsApp from '@/components/BotonWhatsApp';
import Galeria from '@/components/Galeria';
import { obtenerConfiguracion } from '@/lib/configuracion';
import { mensajeContenedor } from '@/lib/whatsapp';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: PageProps<'/contenedores/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const contenedor = await obtenerContenedor(slug);

  return {
    title: contenedor.titulo,
    description:
      contenedor.descripcion ??
      `Conocé nuestro ${contenedor.titulo}. Venta y alquiler de containers en Arista.`,
    openGraph: {
      title: contenedor.titulo,
      description:
        contenedor.descripcion ??
        `Conocé nuestro ${contenedor.titulo}. Venta y alquiler de containers en Arista.`,
      images: contenedor.imagenPrincipalUrl
        ? [contenedor.imagenPrincipalUrl]
        : [],
      type: 'website',
    },
  };
}

export default function DetallePage({ params }: PageProps<'/contenedores/[slug]'>) {
  return (
    <Suspense fallback={<p className="py-12 text-center text-neutro-oscuro">Cargando…</p>}>
      <Detalle params={params} />
    </Suspense>
  );
}

async function Detalle({ params }: { params: PageProps<'/contenedores/[slug]'>['params'] }) {
  const { slug } = await params;
  const [c, config] = await Promise.all([obtenerContenedor(slug), obtenerConfiguracion()]);

  return (
    <article className="grid gap-8 md:grid-cols-2">
      <div className="min-w-0">
        <Galeria imagenes={c.imagenes} titulo={c.titulo} />
      </div>

      <div>
        {c.disponibilidad !== 'Disponible' && (
          <span className="mb-2 inline-block rounded bg-acento px-2 py-1 text-xs font-semibold text-tinta">
            {c.disponibilidad}
          </span>
        )}
        <h1 className="text-3xl font-bold text-marca">{c.titulo}</h1>
        {preciosTexto(c).map((linea) => (
          <p key={linea} className="mt-2 text-2xl font-bold text-marca">{linea}</p>
        ))}

        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-neutro-oscuro">Tipo</dt>
          <dd>{c.tipo}</dd>
          <dt className="text-neutro-oscuro">Medida</dt>
          <dd>{c.medidaTexto}{c.medidaDetalle ? ` (${c.medidaDetalle})` : ''}</dd>
          {c.capacidad && (
            <>
              <dt className="text-neutro-oscuro">Capacidad</dt>
              <dd>{c.capacidad}</dd>
            </>
          )}
          <dt className="text-neutro-oscuro">Condición</dt>
          <dd>{c.condicion}</dd>
          <dt className="text-neutro-oscuro">Modalidad</dt>
          <dd>{MODALIDAD_TEXTO[c.modalidad]}</dd>
          {c.ubicacion && (
            <>
              <dt className="text-neutro-oscuro">Ubicación</dt>
              <dd>{c.ubicacion}</dd>
            </>
          )}
        </dl>

        {c.descripcion && <p className="mt-6 whitespace-pre-line">{c.descripcion}</p>}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/cotizar?contenedor=${c.id}`}
            className="rounded-md bg-marca px-6 py-3 font-semibold text-fondo transition-colors hover:bg-marca-oscuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
          >
            Solicitar cotización
          </Link>

             {config?.whatsAppNumero &&
                 c.disponibilidad !== 'Vendido' &&
                 c.disponibilidad !== 'Alquilado' && (
                   <BotonWhatsApp
                      numero={config.whatsAppNumero}
                      mensaje={mensajeContenedor(c.titulo, c.id, c.slug)}
                 />
            )}
        </div>
      </div>
    </article>
  );
}
