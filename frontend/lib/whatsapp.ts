/** Arma el link de WhatsApp con el mensaje ya escrito. */
export function linkWhatsApp(numero: string, mensaje: string) {
  const soloDigitos = numero.replace(/\D/g, '');          // por si alguien cargó "+54 9 11 ..."
  return `https://wa.me/${soloDigitos}?text=${encodeURIComponent(mensaje)}`;
}

/** Mensaje para un contenedor puntual. */
export function mensajeContenedor(titulo: string, id: number, slug: string) {
  const sitio = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  const link = `${sitio}/contenedores/${id}-${slug}`;

  return `Hola, me interesa el contenedor *${titulo}* (${link}).`;
}