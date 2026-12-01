import type { LoginInput } from "@/lib/types/auth";

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(values: LoginInput): FieldErrors<LoginInput> {
  const errors: FieldErrors<LoginInput> = {};
  const correo = values.correo.trim();

  if (!correo) {
    errors.correo = "El correo es obligatorio.";
  } else if (correo.length > 150) {
    errors.correo = "El correo no puede superar 150 caracteres.";
  } else if (!EMAIL_PATTERN.test(correo)) {
    errors.correo = "Ingresa un correo electrónico válido.";
  }

  if (!values.password) {
    errors.password = "La contraseña es obligatoria.";
  }

  return errors;
}
