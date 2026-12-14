"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  iniciarSesion,
  type EstadoInicioSesion,
} from "@/actions/auth";
import estilos from "../estilos.module.css";

export function FormularioInicioSesion({ volver = "" }: { volver?: string }) {
  const [estado, accionFormulario, pendiente] =
    useActionState<EstadoInicioSesion, FormData>(iniciarSesion, {});

  return (
    <section className={estilos.pantalla}>
      <div className={estilos.tarjeta}>
        <div aria-hidden="true" className={estilos.acento} />
        <Link
          aria-label="Volver a la página principal"
          className={estilos.volver}
          href="/"
        >
          <span aria-hidden="true">‹</span>
          Volver
        </Link>
        <div className={estilos.encabezado}>
          <div aria-hidden="true" className={estilos.marca}>
            A
          </div>
          <p className={estilos.nombreMarca}>
            ARISTA<span>.</span>
          </p>
          <h1 id="titulo-login">Ingreso de administrador</h1>
          <p className={estilos.descripcion}>
            Accedé para gestionar el catálogo.
          </p>
        </div>

        <form
          action={accionFormulario}
          aria-busy={pendiente}
          aria-labelledby="titulo-login"
          className={estilos.formulario}
        >
          <input type="hidden" name="volver" value={volver} />
          <label className={estilos.etiqueta}>
            Email
            <input
              autoComplete="username"
              className={estilos.campo}
              defaultValue={estado.email}
              name="email"
              placeholder="admin@contenedores.test"
              required
              type="email"
            />
          </label>

          <label className={estilos.etiqueta}>
            Contraseña
            <input
              autoComplete="current-password"
              className={estilos.campo}
              name="password"
              placeholder="Ingresá tu contraseña"
              required
              type="password"
            />
          </label>

          {estado.error && (
            <p className={estilos.error} role="alert">
              {estado.error}
            </p>
          )}

          <button
            className={estilos.boton}
            disabled={pendiente}
            type="submit"
          >
            {pendiente ? "Ingresando…" : "Ingresar al panel"}
          </button>
        </form>

        <p className={estilos.nota}>Acceso exclusivo para administración.</p>
      </div>
    </section>
  );
}
