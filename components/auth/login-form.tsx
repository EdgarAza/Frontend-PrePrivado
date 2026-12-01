"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
import { APP_NAME } from "@/lib/constants";
import type { LoginInput } from "@/lib/types/auth";
import { getErrorMessage } from "@/lib/utils/error";
import { validateLogin, type FieldErrors } from "@/lib/validation/auth";

export function LoginForm() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const [values, setValues] = useState<LoginInput>({ correo: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors<LoginInput>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: keyof LoginInput, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);

    try {
      await login(values);
      showToast({
        type: "success",
        title: "Sesión iniciada",
        description: "Bienvenido al panel administrativo.",
      });
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <p className="text-sm font-semibold text-indigo-600">Bienvenido de nuevo</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        Inicia sesión en {APP_NAME}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Ingresa tus credenciales para administrar el catálogo de productos.
      </p>

      <form className="mt-8 space-y-5" noValidate onSubmit={handleSubmit}>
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
          autoComplete="current-password"
          error={errors.password}
          label="Contraseña"
          onChange={(event) => handleChange("password", event.target.value)}
          placeholder="••••••••"
          type="password"
          value={values.password}
        />

        {formError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {formError}
          </div>
        ) : null}

        <Button className="w-full" loading={submitting} type="submit">
          {submitting ? "Ingresando…" : "Ingresar al panel"}
        </Button>
      </form>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-600">
        <p className="font-semibold text-slate-800">Modo demostración</p>
        <p className="mt-1">
          Usa cualquier correo y contraseña válidos. No se guardan credenciales
          en el navegador.
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        ¿No tienes una cuenta?{" "}
        <Link
          className="font-semibold text-slate-900 underline-offset-4 hover:underline"
          href="/register"
        >
          Crear cuenta
        </Link>
      </p>
    </div>
  );
}
