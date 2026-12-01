export const USER_STATUSES = ["ACTIVO", "INACTIVO"] as const;

export type UserStatus = (typeof USER_STATUSES)[number];

/** Refleja la tabla `usuarios` de la base de datos de referencia. */
export interface User {
  id_usuario: number;
  nombre: string;
  correo: string;
  fecha_creacion: string;
  estado: UserStatus;
}

export interface LoginInput {
  correo: string;
  password: string;
}

export interface RegisterInput {
  nombre: string;
  correo: string;
  password: string;
}

/**
 * El token se mantiene solo en memoria mientras la pestaña esté abierta.
 * No se persiste en localStorage ni se envía a ningún destino externo.
 */
export interface AuthSession {
  user: User;
  accessToken: string | null;
}

export interface AuthService {
  login(input: LoginInput): Promise<AuthSession>;
  register(input: RegisterInput): Promise<AuthSession>;
}
