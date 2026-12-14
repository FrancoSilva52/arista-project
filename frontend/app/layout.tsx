import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import FooterComponents from "@/components/Footer";
import HeaderComponents from "@/components/Header";
import "./globals.css";
import { Suspense } from "react";
import BotonWhatsAppFlotante from "@/components/BotonWhatsAppFlotante";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Arista | Containers",
    template: "%s | Arista",
  },
  description: "Venta y alquiler de containers para cada proyecto.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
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
      </body>
    </html>
  );
}
