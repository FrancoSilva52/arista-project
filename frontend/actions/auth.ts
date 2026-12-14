"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080/api";
const ERROR_CREDENCIALES = "Credenciales inválidas.";
const ERROR_GENERAL = "No se pudo iniciar sesión. Probá de nuevo.";

export type EstadoInicioSesion = { error?: string; email?: string };

function destinoSeguro(valor: FormDataEntryValue | null) {
  const destino = typeof valor === "string" ? valor : "";
  return destino.startsWith("/admin") && !destino.startsWith("//")
    ? destino
    : "/admin/contenedores";
}

type RespuestaInicioSesion = {
  token: string;
  expiraEn: string;
};

function esRespuestaInicioSesion(
  valor: unknown,
): valor is RespuestaInicioSesion {
  if (
    typeof valor !== "object" ||
    valor === null ||
    !("token" in valor) ||
    !("expiraEn" in valor) ||
    typeof valor.token !== "string" ||
    !valor.token ||
    typeof valor.expiraEn !== "string"
  ) {
    return false;
  }

  const vencimiento = Date.parse(valor.expiraEn);
  return Number.isFinite(vencimiento) && vencimiento > Date.now();
}

export async function iniciarSesion(
  _estadoAnterior: EstadoInicioSesion,
  datosFormulario: FormData,
): Promise<EstadoInicioSesion> {
  const valorEmail = datosFormulario.get("email");
  const valorContrasena = datosFormulario.get("password");
  const email =
    typeof valorEmail === "string" ? valorEmail.trim() : "";
  const contrasena =
    typeof valorContrasena === "string" ? valorContrasena : "";

  const destino = destinoSeguro(datosFormulario.get("volver"));

  if (!email || !contrasena) {
    return { error: "Completá email y contraseña.", email };
  }

  let respuesta: Response;
  try {
    respuesta = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: contrasena }),
      cache: "no-store",
    });
  } catch {
    return { error: "No se pudo conectar con el servidor.", email };
  }

  if (respuesta.status === 401) {
    return { error: ERROR_CREDENCIALES, email };
  }

  if (!respuesta.ok) {
    return { error: ERROR_GENERAL, email };
  }

  let cuerpo: unknown;
  try {
    cuerpo = await respuesta.json();
  } catch {
    return { error: ERROR_GENERAL, email };
  }

  if (!esRespuestaInicioSesion(cuerpo)) {
    return { error: ERROR_GENERAL, email };
  }

  (await cookies()).set("token", cuerpo.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(cuerpo.expiraEn),
  });

  redirect(destino);
}
