import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Crear cuenta",
  description: "Registra una cuenta para acceder a Product Manager.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
