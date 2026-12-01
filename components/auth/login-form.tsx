"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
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
        description: "Bienvenido a Nexari Lite.",
      });
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-lg font-semibold tracking-tight text-slate-900">
        Iniciar sesión
      </h1>

      <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit}>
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
          {submitting ? "Ingresando…" : "Iniciar sesión"}
        </Button>
      </form>
    </div>
  );
}
