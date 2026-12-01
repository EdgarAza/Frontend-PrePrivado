import type { AuthService } from "@/lib/types/auth";
import type { UserService } from "@/lib/types/user";
import { backendAuthService } from "./auth/backend-auth.service";
import { backendUsersService } from "./users/backend-users.service";

export const authService: AuthService = backendAuthService;

export const usersService: UserService = backendUsersService;
