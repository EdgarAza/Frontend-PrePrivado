import type { ApiRequestOptions, QueryValue } from "@/lib/types/api";
import { API_BASE_URL } from "./config";
import { ApiError } from "./errors";

let authToken: string | null = null;

/** El token se guarda solo en memoria; nunca se escribe en almacenamiento web. */
export function setAuthToken(token: string | null): void {
  authToken = token;
}

function buildQuery(query?: Record<string, QueryValue>): string {
  if (!query) return "";

  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const text = await response.text();

    if (!text) {
      return `Error ${response.status}: ${response.statusText}`;
    }

    const parsed: unknown = JSON.parse(text);

    if (parsed && typeof parsed === "object") {
      const record = parsed as Record<string, unknown>;
      const message = record.message ?? record.error ?? record.detail;

      if (typeof message === "string" && message.trim()) {
        return message;
      }
    }

    return text;
  } catch {
    return `Error ${response.status}: ${response.statusText}`;
  }
}

export async function apiRequest<TResponse>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<TResponse> {
  if (!API_BASE_URL) {
    throw new ApiError(
      "NEXT_PUBLIC_API_URL no está configurada. Usa los mocks o define la URL del backend.",
      0,
    );
  }

  const headers = new Headers({ Accept: "application/json" });

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (authToken) {
    headers.set("Authorization", `Bearer ${authToken}`);
  }

  const response = await fetch(
    `${API_BASE_URL}${path}${buildQuery(options.query)}`,
    {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    },
  );

  if (!response.ok) {
    throw new ApiError(await readErrorMessage(response), response.status);
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  const text = await response.text();

  if (!text) {
    return undefined as TResponse;
  }

  try {
    return JSON.parse(text) as TResponse;
  } catch {
    throw new ApiError(
      "La API devolvió una respuesta JSON inválida.",
      response.status,
    );
  }
}
