"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import {
  USER_STATUSES,
  type User,
  type UserFormInput,
} from "@/lib/types/user";
import {
  validateUser,
  type UserFieldErrors,
} from "@/lib/validation/user";

interface UserFormModalProps {
  open: boolean;
  user: User | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (input: UserFormInput) => void;
}

interface FormValues {
  nombre: string;
  correo: string;
  password: string;
  estado: UserFormInput["estado"];
}

const statusOptions = USER_STATUSES.map((status) => ({
  value: status,
  label: status,
}));

function initialValues(user: User | null): FormValues {
  return {
    nombre: user?.nombre ?? "",
    correo: user?.correo ?? "",
    password: "",
    estado: user?.estado ?? "ACTIVO",
  };
}

export function UserFormModal({
  open,
  user,
  submitting,
  onClose,
  onSubmit,
}: UserFormModalProps) {
  const [values, setValues] = useState<FormValues>(() => initialValues(user));
  const [errors, setErrors] = useState<UserFieldErrors>({});

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input: UserFormInput = {
      nombre: values.nombre.trim(),
      correo: values.correo.trim(),
      password: values.password,
      estado: values.estado,
    };

    const nextErrors = validateUser(input, { requirePassword: !user });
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
          <Button form="user-form" loading={submitting} type="submit">
            {user ? "Guardar cambios" : "Crear usuario"}
          </Button>
        </>
      }
      onClose={onClose}
      open={open}
      size="md"
      title={user ? "Editar usuario" : "Nuevo usuario"}
      description={
        user
          ? "Actualiza los datos del usuario seleccionado."
          : "Completa los datos para registrar un usuario."
      }
    >
      <form className="space-y-5" id="user-form" noValidate onSubmit={handleSubmit}>
        <Input
          autoFocus
          error={errors.nombre}
          label="Nombre"
          maxLength={100}
          onChange={(event) => updateField("nombre", event.target.value)}
          placeholder="Ej. Edgar Escobar"
          value={values.nombre}
        />

        <Input
          autoComplete="email"
          error={errors.correo}
          label="Correo electrónico"
          maxLength={150}
          onChange={(event) => updateField("correo", event.target.value)}
          placeholder="nombre@empresa.com"
          type="email"
          value={values.correo}
        />

        <Input
          autoComplete="new-password"
          error={errors.password}
          hint={
            user
              ? "Déjala vacía para conservar la contraseña actual."
              : "Mínimo 6 caracteres."
          }
          label={user ? "Nueva contraseña" : "Contraseña"}
          onChange={(event) => updateField("password", event.target.value)}
          placeholder="••••••••"
          type="password"
          value={values.password}
        />

        {!user ? (
          <Select
            error={errors.estado}
            label="Estado"
            onChange={(event) =>
              updateField(
                "estado",
                event.target.value as UserFormInput["estado"],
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
