import { ApiError } from "./errors";

/**
 * Catálogo de operaciones que el frontend espera del backend.
 *
 * IMPORTANTE: no hay rutas escritas aquí. Cuando el backend exista, completa
 * este mapa con las rutas reales acordadas. Así evitamos inventar endpoints.
 *
 * Ejemplo cuando exista el contrato:
 *   "products.list": "/productos",
 *   "products.update": "/productos/{id}",
 */
export type BackendEndpoint =
  | "auth.login"
  | "auth.register"
  | "products.list"
  | "products.create"
  | "products.update"
  | "products.delete"
  | "products.status";

const configuredEndpoints: Partial<Record<BackendEndpoint, string>> = {};

export function getEndpoint(
  name: BackendEndpoint,
  params: Record<string, string | number> = {},
): string {
  const template = configuredEndpoints[name];

  if (!template) {
    throw new ApiError(
      `El endpoint "${name}" todavía no está definido. Completa services/api/endpoints.ts cuando el backend esté listo.`,
      0,
    );
  }

  return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    return encodeURIComponent(String(params[key] ?? ""));
  });
}
