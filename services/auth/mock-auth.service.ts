import type { AuthService, User } from "@/lib/types/auth";
import { delay } from "@/services/api/delay";

/**
 * Datos temporales SOLO para demostración.
 * No se almacena ninguna contraseña: el mock valida únicamente el formulario.
 */
const demoUser: User = {
  id_usuario: 1,
  nombre: "Administrador Demo",
  correo: "admin@productmanager.demo",
  fecha_creacion: "2026-01-05T08:00:00.000Z",
  estado: "ACTIVO",
};

export const mockAuthService: AuthService = {
  async login(input) {
    await delay(450);

    return {
      user: { ...demoUser, correo: input.correo.trim() },
      accessToken: null,
    };
  },

  async register(input) {
    await delay(600);

    return {
      user: {
        ...demoUser,
        nombre: input.nombre.trim(),
        correo: input.correo.trim(),
      },
      accessToken: null,
    };
  },
};
