import type { User } from "./user";

export interface LoginInput {
  correo: string;
  password: string;
}

/** Sin JWT: el backend devuelve el usuario autenticado. */
export interface AuthService {
  login(input: LoginInput): Promise<User>;
}
