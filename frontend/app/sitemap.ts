import type { MetadataRoute } from "next";

interface ContenedorSitemap {
  id: number;
  slug: string;
  lastModified: string;
}

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080/api"
).replace(/\/+$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const respuesta = await fetch(`${API_URL}/Contenedores/sitemap`, {
    next: { revalidate: 3600 },
  });

  if (!respuesta.ok) {
    return [];
  }

  const contenedores: ContenedorSitemap[] = await respuesta.json();

  return contenedores.map((contenedor) => ({
    url: `${SITE_URL}/contenedores/${contenedor.id}-${contenedor.slug}`,
    lastModified: contenedor.lastModified,
  }));
}