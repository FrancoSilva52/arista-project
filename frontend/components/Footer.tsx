import Link from "next/link";
import CurrentYear from "@/components/CurrentYear";
import { obtenerConfiguracion } from "@/lib/configuracion";

const footerLinkClass =
  "transition-colors hover:text-marca focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca";

export default async function FooterComponents() {
  const config = await obtenerConfiguracion();
  return (
    <footer
      id="contacto"
      className="mt-auto shrink-0 border-t border-superficie bg-superficie/40"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <section aria-labelledby="footer-about">
          <h2 id="footer-about" className="font-semibold text-marca">
            Arista
          </h2>
          <p className="mt-2 max-w-xs text-neutro-oscuro">
            Soluciones en containers para cada proyecto.
          </p>
          <Link href="/#nosotros" className={`mt-3 inline-block ${footerLinkClass}`}>
            Nosotros
          </Link>
        </section>

        <section aria-labelledby="footer-containers">
          <h2 id="footer-containers" className="font-semibold text-marca">
            Containers
          </h2>
          <ul className="mt-2 space-y-2 text-neutro-oscuro">
            <li>
              <Link href="/#containers" className={footerLinkClass}>
                Catálogo
              </Link>
            </li>
            <li>
              <Link href="/#venta" className={footerLinkClass}>
                Venta
              </Link>
            </li>
            <li>
              <Link href="/#alquileres" className={footerLinkClass}>
                Alquileres
              </Link>
            </li>
          </ul>
        </section>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="font-semibold text-marca">
            Contacto
          </h2>
          <ul className="mt-2 space-y-2 text-neutro-oscuro">
            {config?.whatsAppNumero && (
             <li>
                WhatsApp: <span className="font-medium">+{config.whatsAppNumero}</span>
             </li>
           )}

            {config?.emailContacto && (
             <li>{config.emailContacto}</li>
            )}

            {config?.horarioAtencion && (
             <li>Atención: {config.horarioAtencion}</li>
            )}

            {config?.tiempoRespuesta && (
              <li>{config.tiempoRespuesta}</li>
            )}
          </ul>
          <p className="mt-4 text-xs text-neutro-oscuro">
            © <CurrentYear /> Arista
          </p>
        </section>
      </div>
    </footer>
  );
}
