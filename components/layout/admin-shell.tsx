"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import {
  BoxesIcon,
  CloseIcon,
  DashboardIcon,
  LogoutIcon,
  MenuIcon,
  PackageIcon,
} from "@/components/ui/icons";
import { APP_NAME, DEMO_LABEL } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { getInitials } from "@/lib/utils/format";

const navigation = [
  { href: "/dashboard", label: "Panel", icon: DashboardIcon },
  { href: "/productos", label: "Productos", icon: PackageIcon },
];

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/productos")) return "Productos";
  return "Panel general";
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const displayName = user?.nombre ?? "Usuario";
  const displayEmail = user?.correo ?? "";
  const pageTitle = getPageTitle(pathname);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20">
          <BoxesIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">{APP_NAME}</p>
          <p className="text-[11px] text-slate-400">Administración</p>
        </div>
      </div>

      <nav aria-label="Navegación principal" className="flex-1 px-3 py-6">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Menú
        </p>
        <div className="space-y-1">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-indigo-500/15 text-white ring-1 ring-inset ring-indigo-400/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white",
                )}
                href={href}
                key={href}
                onClick={closeMobileMenu}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-slate-800 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-lg bg-slate-800/60 p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-200">
            {getInitials(displayName)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">
              {displayName}
            </p>
            <p className="truncate text-xs text-slate-400">{displayEmail}</p>
          </div>
        </div>
        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white"
          onClick={() => {
            closeMobileMenu();
            logout();
          }}
          type="button"
        >
          <LogoutIcon className="h-5 w-5" />
          Cerrar sesión
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-72 bg-slate-950 lg:block">
        {sidebar}
      </aside>

      {mobileMenuOpen ? (
        <>
          <button
            aria-label="Cerrar menú"
            className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            type="button"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-slate-950 shadow-2xl lg:hidden">
            <button
              aria-label="Cerrar menú"
              className="absolute right-3 top-4 z-10 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
              type="button"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </>
      ) : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            aria-label="Abrir menú"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
            onClick={() => setMobileMenuOpen(true)}
            type="button"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              {pageTitle}
            </p>
            <p className="hidden text-xs text-slate-400 sm:block">
              {APP_NAME} / {pageTitle}
            </p>
          </div>

          <span className="hidden rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20 sm:inline-flex">
            {DEMO_LABEL}
          </span>

          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white"
            title={displayName}
          >
            {getInitials(displayName)}
          </span>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
