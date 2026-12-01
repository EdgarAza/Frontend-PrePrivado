"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  PRODUCT_STATUSES,
  type Product,
  type ProductFormInput,
} from "@/lib/types/product";
import type { Supplier } from "@/lib/types/supplier";
import {
  validateProduct,
  type ProductFieldErrors,
} from "@/lib/validation/product";

interface ProductFormModalProps {
  open: boolean;
  product: Product | null;
  suppliers: Supplier[];
  submitting: boolean;
  onClose: () => void;
  onSubmit: (input: ProductFormInput) => void;
}

const statusOptions = PRODUCT_STATUSES.map((status) => ({
  value: status,
  label: status,
}));

function initialValues(product: Product | null): ProductFormInput {
  return {
    nombre: product?.nombre ?? "",
    descripcion: product?.descripcion ?? "",
    precio: product ? String(product.precio) : "",
    stock: product ? String(product.stock) : "0",
    estado: product?.estado ?? "ACTIVO",
    id_proveedor: product?.id_proveedor
      ? String(product.id_proveedor)
      : "",
  };
}

export function ProductFormModal({
  open,
  product,
  suppliers,
  submitting,
  onClose,
  onSubmit,
}: ProductFormModalProps) {
  const [values, setValues] = useState<ProductFormInput>(() =>
    initialValues(product),
  );
  const [errors, setErrors] = useState<ProductFieldErrors>({});

  const supplierOptions = useMemo(() => {
    const active = suppliers.filter(
      (supplier) => supplier.estado === "ACTIVO",
    );

    const current = suppliers.find(
      (supplier) => supplier.id_proveedor === product?.id_proveedor,
    );

    const options = active.map((supplier) => ({
      value: String(supplier.id_proveedor),
      label: supplier.nombre,
    }));

    if (current && current.estado !== "ACTIVO") {
      options.push({
        value: String(current.id_proveedor),
        label: `${current.nombre} (INACTIVO)`,
      });
    }

    return [{ value: "", label: "Sin proveedor" }, ...options];
  }, [suppliers, product]);

  const currentSupplierInactive =
    product?.id_proveedor != null &&
    suppliers.some(
      (supplier) =>
        supplier.id_proveedor === product.id_proveedor &&
        supplier.estado !== "ACTIVO",
    );

  const updateField = <K extends keyof ProductFormInput>(
    field: K,
    value: ProductFormInput[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input: ProductFormInput = {
      nombre: values.nombre.trim(),
      descripcion: values.descripcion.trim(),
      precio: values.precio.trim(),
      stock: values.stock.trim(),
      estado: values.estado,
      id_proveedor: values.id_proveedor,
    };

    const nextErrors = validateProduct(input);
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
          <Button form="product-form" loading={submitting} type="submit">
            {product ? "Guardar cambios" : "Registrar producto"}
          </Button>
        </>
      }
      onClose={onClose}
      open={open}
      size="md"
      title={product ? "Editar producto" : "Registrar producto"}
      description={
        product
          ? "Actualiza los datos del producto seleccionado."
          : "Completa los datos para registrar un producto."
      }
    >
      <form
        className="space-y-5"
        id="product-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <Input
          autoFocus
          error={errors.nombre}
          label="Nombre"
          maxLength={150}
          onChange={(event) => updateField("nombre", event.target.value)}
          placeholder="Ej. Café molido"
          value={values.nombre}
        />

        <Textarea
          error={errors.descripcion}
          hint="Opcional."
          label="Descripción"
          maxLength={1000}
          onChange={(event) => updateField("descripcion", event.target.value)}
          placeholder="Detalles del producto…"
          rows={4}
          value={values.descripcion}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            error={errors.precio}
            hint="Monto en quetzales (GTQ)."
            inputMode="decimal"
            label="Precio"
            min={0}
            onChange={(event) => updateField("precio", event.target.value)}
            placeholder="0.00"
            step="0.01"
            type="number"
            value={values.precio}
          />

          <Input
            error={errors.stock}
            hint="Unidades disponibles."
            inputMode="numeric"
            label="Existencias"
            min={0}
            onChange={(event) => updateField("stock", event.target.value)}
            placeholder="0"
            step="1"
            type="number"
            value={values.stock}
          />
        </div>

        <div className="space-y-1.5">
          <Select
            error={errors.id_proveedor}
            label="Proveedor"
            onChange={(event) =>
              updateField("id_proveedor", event.target.value)
            }
            options={supplierOptions}
            value={values.id_proveedor}
          />
          {currentSupplierInactive ? (
            <p className="text-xs font-medium text-amber-700">
              El proveedor actual está inactivo; selecciona uno activo o «Sin
              proveedor».
            </p>
          ) : null}
        </div>

        {!product ? (
          <Select
            error={errors.estado}
            label="Estado"
            onChange={(event) =>
              updateField(
                "estado",
                event.target.value as ProductFormInput["estado"],
              )
            }
            options={statusOptions}
            value={values.estado}
          />
        ) : null}
      </form>
    </Modal>
  );
}
