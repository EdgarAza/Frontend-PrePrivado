import type { SupplierFormInput } from "@/lib/types/supplier";

export type SupplierFieldErrors = Partial<
  Record<keyof SupplierFormInput, string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSupplier(
  values: SupplierFormInput,
): SupplierFieldErrors {
  const errors: SupplierFieldErrors = {};

  const nombre = values.nombre.trim();
  if (!nombre) {
    errors.nombre = "El nombre es obligatorio.";
  } else if (nombre.length > 150) {
    errors.nombre = "No puede superar 150 caracteres.";
  }

  const telefono = values.telefono.trim();
  if (telefono.length > 20) {
    errors.telefono = "No puede superar 20 caracteres.";
  }

  const correo = values.correo.trim();
  if (correo.length > 150) {
    errors.correo = "No puede superar 150 caracteres.";
  } else if (correo && !EMAIL_PATTERN.test(correo)) {
    errors.correo = "Ingresa un correo electrónico válido.";
  }

  const direccion = values.direccion.trim();
  if (direccion.length > 255) {
    errors.direccion = "No puede superar 255 caracteres.";
  }

  return errors;
}
