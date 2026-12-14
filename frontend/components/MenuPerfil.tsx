import { cookies } from "next/headers";
import Link from "next/link";
import { logout } from "@/actions/sesion";

const itemClassName =
    "block px-4 py-2 transition-colors hover:bg-superficie hover:text-marca focus-visible:bg-superficie focus-visible:outline-none";

export function OpcionIniciarSesion() {
    return (
        <li>
            <Link href="/login" className={itemClassName}>
                Iniciar sesión
            </Link>
        </li>
    );
}

export default async function MenuPerfil() {
    const logueado = Boolean((await cookies()).get("token")?.value);

    if (!logueado) return <OpcionIniciarSesion />;

    return (
        <>
            <li>
                <Link href="/admin/contenedores" className={itemClassName}>
                    Panel de administración
                </Link>
            </li>
            <li>
                <form action={logout}>
                    <button type="submit" className={`${itemClassName} w-full text-left`}>
                        Cerrar sesión
                    </button>
                </form>
            </li>
        </>
    );
}
