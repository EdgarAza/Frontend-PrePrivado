import type { AuthService, AuthSession, User } from "@/lib/types/auth";
import { apiRequest } from "@/services/api/client";
import { getEndpoint } from "@/services/api/endpoints";
import { ApiError } from "@/services/api/errors";

interface BackendAuthResponse {
  accessToken?: string;
  access_token?: string;
  user?: User;
  usuario?: User;
}

function toSession(response: BackendAuthResponse): AuthSession {
  const user = response.user ?? response.usuario;

  if (!user) {
    throw new ApiError(
      "El backend no devolvió los datos del usuario autenticado.",
      0,
    );
  }

  return {
    user,
    accessToken: response.accessToken ?? response.access_token ?? null,
  };
}

export const backendAuthService: AuthService = {
  async login(input) {
    const response = await apiRequest<BackendAuthResponse>(
      getEndpoint("auth.login"),
      { method: "POST", body: input },
    );

    return toSession(response);
  },

  async register(input) {
    const response = await apiRequest<BackendAuthResponse>(
      getEndpoint("auth.register"),
      { method: "POST", body: input },
    );

    return toSession(response);
  },
};
