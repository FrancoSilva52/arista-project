import type { ReactNode } from "react";
import { MarcoSitio } from "@/components/MarcoSitio";

export default function DisenoSitio({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <MarcoSitio>{children}</MarcoSitio>;
}
