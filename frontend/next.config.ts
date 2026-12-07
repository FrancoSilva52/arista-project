import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

// Variables de entorno locales: .env.dev en la raíz del repo (una carpeta arriba de frontend/).
// Si no existe (por ejemplo, en Vercel), se usan las variables que cargues en la plataforma.
const envFile = resolve(process.cwd(), "..", ".env.dev");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
