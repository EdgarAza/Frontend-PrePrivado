import { PRODUCT_STATUSES, type ProductInput } from "@/lib/types/product";

export type ProductFieldErrors = Partial<Record<keyof ProductInput, string>>;

const MAX_PRECIO = 99_999_999.99;

export function validateProduct(values: ProductInput): ProductFieldErrors {
  const errors: ProductFieldErrors = {};

  const nombre = values.nombre.trim();
  if (!nombre) {
    errors.nombre = "El nombre es obligatorio.";
  } else if (nombre.length > 150) {
    errors.nombre = "No puede superar 150 caracteres.";
  }

  const descripcion = values.descripcion.trim();
  if (!descripcion) {
    errors.descripcion = "La descripción es obligatoria.";
  } else if (descripcion.length > 500) {
    errors.descripcion = "No puede superar 500 caracteres.";
  }

  if (!Number.isFinite(values.precio) || values.precio <= 0) {
    errors.precio = "Ingresa un precio mayor a 0.";
  } else if (values.precio > MAX_PRECIO) {
    errors.precio = "El precio excede el formato DECIMAL(10,2).";
  }

  if (!Number.isInteger(values.stock) || values.stock < 0) {
    errors.stock = "Ingresa un entero mayor o igual a 0.";
  }

  if (!PRODUCT_STATUSES.includes(values.estado)) {
    errors.estado = "Selecciona un estado válido.";
  }

  return errors;
}
