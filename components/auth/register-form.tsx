"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
import { APP_NAME } from "@/lib/constants";
import { getErrorMessage } from "@/lib/utils/error";
import {
  validateRegister,
  type FieldErrors,
  type RegisterFormValues,
} from "@/lib/validation/auth";

const initialValues: RegisterFormValues = {
  nombre: "",
  correo: "",
  password: "",
  confirmPassword: "",
};

export function RegisterForm() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const [values, setValues] = useState<RegisterFormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors<RegisterFormValues>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: keyof RegisterFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors = validateRegister(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);

    try {
      await register({
        nombre: values.nombre,
        correo: values.correo,
        password: values.password,
      });
      showToast({
        type: "success",
        title: "Cuenta creada",
        description: "Tu sesión de demostración está lista.",
      });
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <p className="text-sm font-semibold text-indigo-600">Comienza aquí</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        Crea tu cuenta
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Regístrate para acceder al panel de {APP_NAME}.
      </p>

      <form className="mt-7 space-y-4" noValidate onSubmit={handleSubmit}>
        <Input
          autoComplete="name"
          error={errors.nombre}
          label="Nombre completo"
          onChange={(event) => handleChange("nombre", event.target.value)}
          placeholder="Tu nombre"
          value={values.nombre}
        />

        <Input
          autoComplete="email"
          error={errors.correo}
          label="Correo electrónico"
          onChange={(event) => handleChange("correo", event.target.value)}
          placeholder="nombre@empresa.com"
          type="email"
          value={values.correo}
        />

        <Input
          autoComplete="new-password"
          error={errors.password}
          hint="Mínimo 8 caracteres."
          label="Contraseña"
          onChange={(event) => handleChange("password", event.target.value)}
          placeholder="••••••••"
          type="password"
          value={values.password}
        />

        <Input
          autoComplete="new-password"
          error={errors.confirmPassword}
          label="Confirmar contraseña"
          onChange={(event) =>
            handleChange("confirmPassword", event.target.value)
          }
          placeholder="••••••••"
          type="password"
          value={values.confirmPassword}
        />

        {formError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {formError}
          </div>
        ) : null}

        <Button className="w-full" loading={submitting} type="submit">
          {submitting ? "Creando cuenta…" : "Crear cuenta"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        ¿Ya tienes una cuenta?{" "}
        <Link
          className="font-semibold text-slate-900 underline-offset-4 hover:underline"
          href="/login"
        >
          Iniciar sesión
        </Link>
      </p>
    </div>
  );
}
