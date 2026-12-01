import {
  PRODUCT_STATUSES,
  type ProductFormInput,
} from "@/lib/types/product";

export type ProductFieldErrors = Partial<
  Record<keyof ProductFormInput, string>
>;

const MAX_PRICE = 99999999.99;
const MAX_STOCK = 2147483647;
const PRICE_PATTERN = /^\d+(\.\d{1,2})?$/;

export function validateProduct(
  values: ProductFormInput,
): ProductFieldErrors {
  const errors: ProductFieldErrors = {};

  const nombre = values.nombre.trim();
  if (!nombre) {
    errors.nombre = "El nombre es obligatorio.";
  } else if (nombre.length > 150) {
    errors.nombre = "No puede superar 150 caracteres.";
  }

  const descripcion = values.descripcion.trim();
  if (descripcion.length > 1000) {
    errors.descripcion = "No puede superar 1000 caracteres.";
  }

  const precio = values.precio.trim();
  if (!precio) {
    errors.precio = "El precio es obligatorio.";
  } else {
    const parsedPrecio = Number(precio);

    if (Number.isNaN(parsedPrecio)) {
      errors.precio = "Ingresa un precio válido.";
    } else if (parsedPrecio < 0) {
      errors.precio = "El precio no puede ser negativo.";
    } else if (parsedPrecio > MAX_PRICE) {
      errors.precio = "El precio no puede superar Q 99,999,999.99.";
    } else if (!PRICE_PATTERN.test(precio)) {
      errors.precio = "Usa como máximo 2 decimales.";
    }
  }

  const stock = values.stock.trim();
  if (!stock) {
    errors.stock = "Las existencias son obligatorias.";
  } else if (!/^\d+$/.test(stock)) {
    errors.stock = "Ingresa un número entero válido.";
  } else if (Number(stock) > MAX_STOCK) {
    errors.stock = "Las existencias superan el límite permitido.";
  }

  if (!PRODUCT_STATUSES.includes(values.estado)) {
    errors.estado = "Selecciona un estado válido.";
  }

  if (values.id_proveedor && !/^\d+$/.test(values.id_proveedor)) {
    errors.id_proveedor = "Selecciona un proveedor válido.";
  }

  return errors;
}
