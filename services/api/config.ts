/**
 * Next.js inlines variables con prefijo NEXT_PUBLIC_ durante el build.
 * Si no hay URL configurada, la aplicación usa los mocks de demostración.
 */
const rawApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim() ?? "";

export const API_BASE_URL = rawApiUrl.replace(/\/+$/, "");

export const isApiConfigured = API_BASE_URL.length > 0;

export const isDemoMode = !isApiConfigured;
