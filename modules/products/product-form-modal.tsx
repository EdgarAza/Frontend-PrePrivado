"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  PRODUCT_STATUSES,
  type Product,
  type ProductInput,
} from "@/lib/types/product";
import {
  validateProduct,
  type ProductFieldErrors,
} from "@/lib/validation/product";

interface ProductFormModalProps {
  open: boolean;
  product: Product | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (input: ProductInput) => void;
}

interface FormValues {
  nombre: string;
  descripcion: string;
  precio: string;
  stock: string;
  estado: ProductInput["estado"];
}

const statusOptions = PRODUCT_STATUSES.map((status) => ({
  value: status,
  label: status,
}));

function initialValues(product: Product | null): FormValues {
  return {
    nombre: product?.nombre ?? "",
    descripcion: product?.descripcion ?? "",
    precio: product ? String(product.precio) : "",
    stock: product ? String(product.stock) : "0",
    estado: product?.estado ?? "ACTIVO",
  };
}

export function ProductFormModal({
  open,
  product,
  submitting,
  onClose,
  onSubmit,
}: ProductFormModalProps) {
  const [values, setValues] = useState<FormValues>(() => initialValues(product));
  const [errors, setErrors] = useState<ProductFieldErrors>({});

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const priceText = values.precio.trim();
    const stockText = values.stock.trim();
    const input: ProductInput = {
      nombre: values.nombre,
      descripcion: values.descripcion,
      precio: Number(priceText),
      stock: Number(stockText),
      estado: values.estado,
    };

    const nextErrors = validateProduct(input);
    if (!priceText) nextErrors.precio = "Ingresa un precio.";
    if (!stockText) nextErrors.stock = "Ingresa el stock.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit(input);
  };

  return (
    <Modal
      footer={
        <>
          <Button onClick={onClose} type="button" variant="secondary">
            Cancelar
          </Button>
          <Button
            form="product-form"
            loading={submitting}
            type="submit"
          >
            {product ? "Guardar cambios" : "Crear producto"}
          </Button>
        </>
      }
      onClose={onClose}
      open={open}
      size="lg"
      title={product ? "Editar producto" : "Nuevo producto"}
      description={
        product
          ? "Actualiza la información del producto seleccionado."
          : "Completa los datos para agregar un producto al catálogo."
      }
    >
      <form className="space-y-5" id="product-form" noValidate onSubmit={handleSubmit}>
        <Input
          autoFocus
          error={errors.nombre}
          label="Nombre"
          maxLength={150}
          onChange={(event) => updateField("nombre", event.target.value)}
          placeholder="Ej. Teclado Mecánico RGB"
          value={values.nombre}
        />

        <Textarea
          error={errors.descripcion}
          hint={`${values.descripcion.length}/500 caracteres`}
          label="Descripción"
          maxLength={500}
          onChange={(event) => updateField("descripcion", event.target.value)}
          placeholder="Describe las características principales del producto."
          value={values.descripcion}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            error={errors.precio}
            inputMode="decimal"
            label="Precio"
            min="0.01"
            onChange={(event) => updateField("precio", event.target.value)}
            placeholder="0.00"
            step="0.01"
            type="number"
            value={values.precio}
          />

          <Input
            error={errors.stock}
            inputMode="numeric"
            label="Stock"
            min="0"
            onChange={(event) => updateField("stock", event.target.value)}
            placeholder="0"
            step="1"
            type="number"
            value={values.stock}
          />
        </div>

        <Select
          error={errors.estado}
          label="Estado"
          onChange={(event) =>
            updateField("estado", event.target.value as ProductInput["estado"])
          }
          options={statusOptions}
          value={values.estado}
        />
      </form>
    </Modal>
  );
}
