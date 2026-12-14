import type { ReactNode } from "react";

export default function DisenoLogin({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <main className="flex flex-1 flex-col">{children}</main>;
}
