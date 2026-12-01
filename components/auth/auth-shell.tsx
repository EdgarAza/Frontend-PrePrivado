import Link from "next/link";
import type { ReactNode } from "react";
import { APP_NAME } from "@/lib/constants";
import { ShieldIcon, TrendingUpIcon, UserIcon } from "@/components/ui/icons";

const highlights = [
  {
    icon: UserIcon,
    title: "Usuarios centralizados",
    description: "Administra nombres, correos y estados desde un solo panel.",
  },
  {
    icon: ShieldIcon,
    title: "Acceso conectado",
    description: "El inicio de sesión valida las credenciales contra MySQL.",
  },
  {
    icon: TrendingUpIcon,
    title: "Gestión simple",
    description: "Crea, edita, activa o desactiva usuarios sin roles ni permisos.",
  },
];

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden bg-slate-950 px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"
          />

          <div className="relative flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
              <UserIcon className="h-6 w-6 text-indigo-300" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              {APP_NAME}
            </span>
          </div>

          <div className="relative max-w-lg">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight">
              Administra los usuarios de tu sistema con claridad y rapidez.
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Un panel conectado a tu API NestJS y a la base de datos MySQL.
            </p>

            <div className="mt-10 space-y-5">
              {highlights.map(({ icon: Icon, title, description }) => (
                <div className="flex gap-4" key={title}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-200 ring-1 ring-white/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-slate-400">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-xs text-slate-500">
            La información se obtiene desde la base de datos preprivado.
          </p>
        </section>

        <section className="flex items-center justify-center bg-white px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center gap-2 lg:hidden">
              <Link className="flex items-center gap-2" href="/login">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <UserIcon className="h-5 w-5" />
                </span>
                <span className="font-semibold text-slate-900">{APP_NAME}</span>
              </Link>
            </div>
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
