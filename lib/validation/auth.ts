import type { LoginInput, RegisterInput } from "@/lib/types/auth";

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export type RegisterFormValues = RegisterInput & { confirmPassword: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCorreo(correo: string): string | undefined {
  const value = correo.trim();

  if (!value) return "El correo es obligatorio.";
  if (value.length > 150) return "El correo no puede superar 150 caracteres.";
  if (!EMAIL_PATTERN.test(value)) return "Ingresa un correo electrónico válido.";

  return undefined;
}

export function validateLogin(values: LoginInput): FieldErrors<LoginInput> {
  const errors: FieldErrors<LoginInput> = {};

  const correoError = validateCorreo(values.correo);
  if (correoError) errors.correo = correoError;

  if (!values.password) {
    errors.password = "La contraseña es obligatoria.";
  } else if (values.password.length < 6) {
    errors.password = "Debe tener al menos 6 caracteres.";
  }

  return errors;
}

export function validateRegister(
  values: RegisterFormValues,
): FieldErrors<RegisterFormValues> {
  const errors: FieldErrors<RegisterFormValues> = {};

  const nombre = values.nombre.trim();
  if (!nombre) {
    errors.nombre = "El nombre es obligatorio.";
  } else if (nombre.length < 2) {
    errors.nombre = "Debe tener al menos 2 caracteres.";
  } else if (nombre.length > 100) {
    errors.nombre = "No puede superar 100 caracteres.";
  }

  const correoError = validateCorreo(values.correo);
  if (correoError) errors.correo = correoError;

  if (!values.password) {
    errors.password = "La contraseña es obligatoria.";
  } else if (values.password.length < 8) {
    errors.password = "Debe tener al menos 8 caracteres.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirma tu contraseña.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Las contraseñas no coinciden.";
  }

  return errors;
}
