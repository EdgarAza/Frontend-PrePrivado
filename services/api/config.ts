/**
 * Next.js inlines variables con prefijo NEXT_PUBLIC_ durante el build.
 * Si no se define, se usa el backend local en el puerto 3001.
 */
const rawApiUrl =
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:3001";

export const API_BASE_URL = rawApiUrl.replace(/\/+$/, "");
