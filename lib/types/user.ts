export const USER_STATUSES = ["ACTIVO", "INACTIVO"] as const;

export type UserStatus = (typeof USER_STATUSES)[number];

/** Refleja la tabla `usuarios` de MySQL; nunca incluye la contraseña. */
export interface User {
  id_usuario: number;
  nombre: string;
  correo: string;
  fecha_creacion: string;
  estado: UserStatus;
}

export interface CreateUserInput {
  nombre: string;
  correo: string;
  password: string;
  estado: UserStatus;
}

export interface UpdateUserInput {
  nombre: string;
  correo: string;
  password?: string;
}

export interface UserFormInput {
  nombre: string;
  correo: string;
  password: string;
  estado: UserStatus;
}

export interface UserService {
  list(): Promise<User[]>;
  create(input: CreateUserInput): Promise<User>;
  update(id: number, input: UpdateUserInput): Promise<User>;
  remove(id: number): Promise<void>;
  setStatus(id: number, estado: UserStatus): Promise<User>;
}
