import { Suspense, type ReactNode } from "react";
import FooterComponents from "@/components/Footer";
import HeaderComponents from "@/components/Header";
import BotonWhatsAppFlotante from "@/components/BotonWhatsAppFlotante";

export function MarcoSitio({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <HeaderComponents />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6">
        {children}
      </main>
      <Suspense fallback={null}>
        <FooterComponents />
      </Suspense>
      <Suspense fallback={null}>
        <BotonWhatsAppFlotante />
      </Suspense>
    </>
  );
}
