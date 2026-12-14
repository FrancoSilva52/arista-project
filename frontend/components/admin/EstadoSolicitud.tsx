import { ESTADOS_CONSULTA, type EstadoConsulta } from '@/lib/types';

const color: Record<EstadoConsulta, string> = {
  Nueva: 'bg-acento text-tinta',
  EnProceso: 'bg-marca-claro/20 text-marca',
  Respondida: 'bg-marca text-fondo',
  Cerrada: 'bg-superficie text-neutro-oscuro',
};

export default function EstadoSolicitud({ estado }: { estado: EstadoConsulta }) {
  return (
    <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${color[estado]}`}>
      {ESTADOS_CONSULTA.find((e) => e.valor === estado)?.texto ?? estado}
    </span>
  );
}
