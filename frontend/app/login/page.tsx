import { Suspense } from "react";
import { FormularioInicioSesion } from "@/src/login";

export default function PaginaLogin({ searchParams }: PageProps<"/login">) {
  return (
    <Suspense fallback={<FormularioInicioSesion />}>
      <ConDestino searchParams={searchParams} />
    </Suspense>
  );
}

async function ConDestino({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const { volver } = await searchParams;
  return <FormularioInicioSesion volver={typeof volver === "string" ? volver : ""} />;
}
