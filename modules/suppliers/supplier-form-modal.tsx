"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import type { Supplier, SupplierFormInput } from "@/lib/types/supplier";
import {
  validateSupplier,
  type SupplierFieldErrors,
} from "@/lib/validation/supplier";

interface SupplierFormModalProps {
  open: boolean;
  supplier: Supplier | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (input: SupplierFormInput) => void;
}

function initialValues(supplier: Supplier | null): SupplierFormInput {
  return {
    nombre: supplier?.nombre ?? "",
    telefono: supplier?.telefono ?? "",
    correo: supplier?.correo ?? "",
    direccion: supplier?.direccion ?? "",
  };
}

export function SupplierFormModal({
  open,
  supplier,
  submitting,
  onClose,
  onSubmit,
}: SupplierFormModalProps) {
  const [values, setValues] = useState<SupplierFormInput>(() =>
    initialValues(supplier),
  );
  const [errors, setErrors] = useState<SupplierFieldErrors>({});

  const updateField = <K extends keyof SupplierFormInput>(
    field: K,
    value: SupplierFormInput[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input: SupplierFormInput = {
      nombre: values.nombre.trim(),
      telefono: values.telefono.trim(),
      correo: values.correo.trim(),
      direccion: values.direccion.trim(),
    };

    const nextErrors = validateSupplier(input);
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
          <Button form="supplier-form" loading={submitting} type="submit">
            {supplier ? "Guardar cambios" : "Registrar proveedor"}
          </Button>
        </>
      }
      onClose={onClose}
      open={open}
      size="md"
      title={supplier ? "Editar proveedor" : "Registrar proveedor"}
      description={
        supplier
          ? "Actualiza los datos del proveedor seleccionado."
          : "Completa los datos para registrar un proveedor."
      }
    >
      <form
        className="space-y-5"
        id="supplier-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <Input
          autoFocus
          error={errors.nombre}
          label="Nombre"
          maxLength={150}
          onChange={(event) => updateField("nombre", event.target.value)}
          placeholder="Ej. Distribuidora Central"
          value={values.nombre}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            error={errors.telefono}
            hint="Opcional."
            inputMode="tel"
            label="Teléfono"
            maxLength={20}
            onChange={(event) => updateField("telefono", event.target.value)}
            placeholder="5555-1234"
            type="tel"
            value={values.telefono}
          />

          <Input
            autoComplete="email"
            error={errors.correo}
            hint="Opcional."
            label="Correo electrónico"
            maxLength={150}
            onChange={(event) => updateField("correo", event.target.value)}
            placeholder="ventas@proveedor.com"
            type="email"
            value={values.correo}
          />
        </div>

        <Textarea
          error={errors.direccion}
          hint="Opcional."
          label="Dirección"
          maxLength={255}
          onChange={(event) => updateField("direccion", event.target.value)}
          placeholder="Dirección del proveedor…"
          rows={3}
          value={values.direccion}
        />
      </form>
    </Modal>
  );
}
