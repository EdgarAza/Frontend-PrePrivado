import Link from "next/link";
import type { ReactNode } from "react";
import { APP_NAME, DEMO_LABEL } from "@/lib/constants";
import { BoxesIcon, ShieldIcon, TrendingUpIcon } from "@/components/ui/icons";

const highlights = [
  {
    icon: BoxesIcon,
    title: "Inventario centralizado",
    description: "Controla precios, stock y estados desde un solo lugar.",
  },
  {
    icon: TrendingUpIcon,
    title: "Indicadores claros",
    description: "Visualiza el valor del inventario y los productos críticos.",
  },
  {
    icon: ShieldIcon,
    title: "Listo para tu API",
    description: "La capa de servicios está preparada para el backend NestJS.",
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
              <BoxesIcon className="h-6 w-6 text-indigo-300" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              {APP_NAME}
            </span>
          </div>

          <div className="relative max-w-lg">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-indigo-200 ring-1 ring-white/15">
              {DEMO_LABEL}
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight">
              Administra tus productos con claridad y rapidez.
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Un panel administrativo responsive, preparado para conectarse a tu
              API NestJS cuando esté lista.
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
            Los datos mostrados en esta etapa son de demostración.
          </p>
        </section>

        <section className="flex items-center justify-center bg-white px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <Link className="flex items-center gap-2" href="/login">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <BoxesIcon className="h-5 w-5" />
                </span>
                <span className="font-semibold text-slate-900">{APP_NAME}</span>
              </Link>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                {DEMO_LABEL}
              </span>
            </div>
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
