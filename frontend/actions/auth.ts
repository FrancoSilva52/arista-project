"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080/api";
const ERROR_CREDENCIALES = "Credenciales inválidas.";
const ERROR_GENERAL = "No se pudo iniciar sesión. Probá de nuevo.";

export type EstadoInicioSesion = { error?: string };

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

  if (!email || !contrasena) {
    return { error: "Completá email y contraseña." };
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
    return { error: "No se pudo conectar con el servidor." };
  }

  if (respuesta.status === 401) {
    return { error: ERROR_CREDENCIALES };
  }

  if (!respuesta.ok) {
    return { error: ERROR_GENERAL };
  }

  let cuerpo: unknown;
  try {
    cuerpo = await respuesta.json();
  } catch {
    return { error: ERROR_GENERAL };
  }

  if (!esRespuestaInicioSesion(cuerpo)) {
    return { error: ERROR_GENERAL };
  }

  (await cookies()).set("token", cuerpo.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(cuerpo.expiraEn),
  });

  redirect("/admin/contenedores");
}
