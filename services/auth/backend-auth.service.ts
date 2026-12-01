import type { AuthService } from "@/lib/types/auth";
import type { User } from "@/lib/types/user";
import { apiRequest } from "@/services/api/client";
import { getEndpoint } from "@/services/api/endpoints";

export const backendAuthService: AuthService = {
  login(input) {
    return apiRequest<User>(getEndpoint("auth.login"), {
      method: "POST",
      body: input,
    });
  },
};
