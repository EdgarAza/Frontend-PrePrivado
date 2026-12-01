import { ApiError } from "./errors";

export type BackendEndpoint =
  | "auth.login"
  | "users.list"
  | "users.create"
  | "users.update"
  | "users.delete"
  | "users.status"
  | "products.list"
  | "products.get"
  | "products.create"
  | "products.update"
  | "products.delete"
  | "products.status";

const configuredEndpoints: Record<BackendEndpoint, string> = {
  "auth.login": "/auth/login",
  "users.list": "/usuarios",
  "users.create": "/usuarios",
  "users.update": "/usuarios/{id}",
  "users.delete": "/usuarios/{id}",
  "users.status": "/usuarios/{id}/estado",
  "products.list": "/productos",
  "products.get": "/productos/{id}",
  "products.create": "/productos",
  "products.update": "/productos/{id}",
  "products.delete": "/productos/{id}",
  "products.status": "/productos/{id}/estado",
};

export function getEndpoint(
  name: BackendEndpoint,
  params: Record<string, string | number> = {},
): string {
  const template = configuredEndpoints[name];

  if (!template) {
    throw new ApiError(`El endpoint "${name}" no está definido.`, 0);
  }

  return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    return encodeURIComponent(String(params[key] ?? ""));
  });
}
