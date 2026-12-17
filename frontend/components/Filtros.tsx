
import type { TipoContenedor } from '@/lib/types';

interface FiltrosProps {
    tipos: TipoContenedor[];
    valores: Record<string, string>;
}

export default function Filtros({ tipos, valores }: FiltrosProps) {
    const campo =
        'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm';

    const etiqueta = 'mb-1 block text-sm font-medium text-neutro-oscuro';

    return (
        <form
            method="GET"
            action="/contenedores"
            className="mb-8 rounded-xl border border-gray-200 bg-superficie p-5"
        >
            {valores.q && (
                <input type="hidden" name="q" value={valores.q} />
            )}

            <h2 className="mb-4 text-lg font-bold text-marca">
                Filtrar contenedores
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                <div>
                    <label className={etiqueta}>Tipo de contenedor</label>
                    <select name="tipoContenedorId" defaultValue={valores.tipoContenedorId ?? ''} className={campo}>
                        <option value="">Todos los tipos</option>
                        {tipos.map((tipo) => (
                            <option key={tipo.id} value={tipo.id}>
                                {tipo.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className={etiqueta}>Medida</label>
                    <select name="medida" defaultValue={valores.medida ?? ''} className={campo}>
                        <option value="">Todas las medidas</option>
                        <option value="Pies20">20 pies</option>
                        <option value="Pies40">40 pies</option>
                        <option value="Pies40HC">40 pies High Cube</option>
                        <option value="Otra">Otra</option>
                    </select>
                </div>

                <div>
                    <label className={etiqueta}>Condición</label>
                    <select name="condicion" defaultValue={valores.condicion ?? ''} className={campo}>
                        <option value="">Todas</option>
                        <option value="Nuevo">Nuevo</option>
                        <option value="Usado">Usado</option>
                        <option value="Reacondicionado">Reacondicionado</option>
                    </select>
                </div>

                <div>
                    <label className={etiqueta}>Modalidad</label>
                    <select name="modalidad" defaultValue={valores.modalidad ?? ''} className={campo}>
                        <option value="">Todas</option>
                        <option value="Venta">Venta</option>
                        <option value="Alquiler">Alquiler</option>
                        <option value="Ambas">Venta y alquiler</option>
                    </select>
                </div>

                <div>
                    <label className={etiqueta}>Disponibilidad</label>
                    <select name="disponibilidad" defaultValue={valores.disponibilidad ?? ''} className={campo}>
                        <option value="">Todas</option>
                        <option value="Disponible">Disponible</option>
                        <option value="Reservado">Reservado</option>
                    </select>
                </div>

                <div>
                    <label className={etiqueta}>Destacado</label>
                    <select name="destacado" defaultValue={valores.destacado ?? ''} className={campo}>
                        <option value="">Todos</option>
                        <option value="true">Sí</option>
                        <option value="false">No</option>
                    </select>
                </div>

                <div>
                    <label className={etiqueta}>Precio de venta mínimo</label>
                    <input
                        type="number"
                        name="precioVentaMinimo"
                        min="0"
                        step="any"
                        defaultValue={valores.precioVentaMinimo ?? ''}
                        placeholder="Desde"
                        className={campo}
                    />
                </div>

                <div>
                    <label className={etiqueta}>Precio de venta máximo</label>
                    <input
                        type="number"
                        name="precioVentaMaximo"
                        min="0"
                        step="any"
                        defaultValue={valores.precioVentaMaximo ?? ''}
                        placeholder="Hasta"
                        className={campo}
                    />
                </div>

                <div>
                    <label className={etiqueta}>Alquiler mensual mínimo</label>
                    <input
                        type="number"
                        name="precioAlquilerMinimo"
                        min="0"
                        step="any"
                        defaultValue={valores.precioAlquilerMinimo ?? ''}
                        placeholder="Desde"
                        className={campo}
                    />
                </div>

                <div>
                    <label className={etiqueta}>Alquiler mensual máximo</label>
                    <input
                        type="number"
                        name="precioAlquilerMaximo"
                        min="0"
                        step="any"
                        defaultValue={valores.precioAlquilerMaximo ?? ''}
                        placeholder="Hasta"
                        className={campo}
                    />
                </div>

            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                <button
                    type="submit"
                    className="rounded-lg bg-marca px-5 py-2 font-semibold text-white hover:opacity-90"
                >
                    Aplicar filtros
                </button>

                <a
                    href="/contenedores"
                    className="rounded-lg border border-gray-300 px-5 py-2 font-semibold text-marca hover:bg-gray-100"
                >
                    Limpiar filtros
                </a>
            </div>
        </form>
    );
}
