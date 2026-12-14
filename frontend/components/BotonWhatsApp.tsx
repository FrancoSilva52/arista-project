import { linkWhatsApp } from '@/lib/whatsapp';

export default function BotonWhatsApp({ numero, mensaje, texto = 'Consultar por WhatsApp' }:
  { numero: string; mensaje: string; texto?: string }) {
  return (
    <a
      href={linkWhatsApp(numero, mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 font-semibold text-white hover:brightness-95"
    >
      {texto}
    </a>
  );
}