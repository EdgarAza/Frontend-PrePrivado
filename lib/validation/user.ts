import {
  USER_STATUSES,
  type UserFormInput,
} from "@/lib/types/user";

export type UserFieldErrors = Partial<Record<keyof UserFormInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateUser(
  values: UserFormInput,
  options: { requirePassword: boolean },
): UserFieldErrors {
  const errors: UserFieldErrors = {};

  const nombre = values.nombre.trim();
  if (!nombre) {
    errors.nombre = "El nombre es obligatorio.";
  } else if (nombre.length < 2) {
    errors.nombre = "Debe tener al menos 2 caracteres.";
  } else if (nombre.length > 100) {
    errors.nombre = "No puede superar 100 caracteres.";
  }

  const correo = values.correo.trim();
  if (!correo) {
    errors.correo = "El correo es obligatorio.";
  } else if (correo.length > 150) {
    errors.correo = "No puede superar 150 caracteres.";
  } else if (!EMAIL_PATTERN.test(correo)) {
    errors.correo = "Ingresa un correo electrónico válido.";
  }

  if (options.requirePassword) {
    if (!values.password) {
      errors.password = "La contraseña es obligatoria.";
    } else if (values.password.length < 6) {
      errors.password = "Debe tener al menos 6 caracteres.";
    }
  } else if (values.password && values.password.length < 6) {
    errors.password = "Debe tener al menos 6 caracteres.";
  }

  if (!USER_STATUSES.includes(values.estado)) {
    errors.estado = "Selecciona un estado válido.";
  }

  return errors;
}
