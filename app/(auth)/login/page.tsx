import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Iniciar sesión",
  description: "Accede al panel administrativo de Product Manager.",
};

export default function LoginPage() {
  return <LoginForm />;
}
