import Link from "next/link";
import type { ReactNode } from "react";
import { BoxesIcon } from "@/components/ui/icons";
import { APP_NAME } from "@/lib/constants";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#f7f6f9] px-6 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(61,37,84,0.08),transparent_70%)]"
      />

      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link className="flex flex-col items-center gap-3" href="/login">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-nexari-800 text-white shadow-sm">
              <BoxesIcon className="h-6 w-6" />
            </span>
            <span className="text-xl font-semibold tracking-tight text-slate-900">
              {APP_NAME}
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-600">
            Bienvenido. Ingresa tus credenciales para continuar.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_40px_rgba(61,37,84,0.07)] sm:p-8">
          {children}
        </div>
      </div>
    </main>
  );
}
