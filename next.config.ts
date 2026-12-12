import type { NextConfig } from "next";

// Las NEXT_PUBLIC_* se incrustan en el bundle al compilar: si faltan, /torneo
// termina llamando a una ruta relativa (quien-gana.app/rest/v1/...) y el sitio
// estático responde 405. Mejor que el build falle.
if (process.env.NODE_ENV === "production") {
  for (const k of ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"]) {
    if (!process.env[k]) throw new Error(`Falta ${k} (ver .env.production)`);
  }
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
