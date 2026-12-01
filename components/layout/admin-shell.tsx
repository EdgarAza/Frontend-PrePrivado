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
  TruckIcon,
  UserIcon,
} from "@/components/ui/icons";
import { APP_NAME, APP_SUBTITLE } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { getInitials } from "@/lib/utils/format";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/usuarios", label: "Usuarios", icon: UserIcon },
  { href: "/productos", label: "Productos", icon: PackageIcon },
  { href: "/proveedores", label: "Proveedores", icon: TruckIcon },
];

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/proveedores")) return "Proveedores";
  if (pathname.startsWith("/productos")) return "Productos";
  if (pathname.startsWith("/usuarios")) return "Usuarios";
  return "Dashboard";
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
      <div className="flex h-16 items-center gap-3 px-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-nexari-800 text-white shadow-sm">
          <BoxesIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight text-slate-900">
            {APP_NAME}
          </p>
          <p className="truncate text-[11px] text-slate-500">{APP_SUBTITLE}</p>
        </div>
      </div>

      <nav aria-label="Navegación principal" className="flex-1 px-3 py-5">
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          Menú
        </p>
        <div className="space-y-1">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-nexari-50 text-nexari-800"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                )}
                href={href}
                key={href}
                onClick={closeMobileMenu}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition",
                    active
                      ? "text-nexari-700"
                      : "text-slate-400 group-hover:text-slate-500",
                  )}
                />
                {label}
                {active ? (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-nexari-600" />
                ) : null}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-slate-200/80 p-3">
        <div className="mb-2 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-nexari-100 text-xs font-semibold text-nexari-800">
            {getInitials(displayName)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">
              {displayName}
            </p>
            <p className="truncate text-xs text-slate-600">{displayEmail}</p>
          </div>
        </div>
        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
          onClick={() => {
            closeMobileMenu();
            logout();
          }}
          type="button"
        >
          <LogoutIcon className="h-5 w-5 text-slate-400" />
          Cerrar sesión
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f7f6f9]">
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 border-r border-slate-200/80 bg-white lg:block">
        {sidebar}
      </aside>

      {mobileMenuOpen ? (
        <>
          <button
            aria-label="Cerrar menú"
            className="fixed inset-0 z-40 bg-nexari-950/40 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            type="button"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] border-r border-slate-200/80 bg-white shadow-2xl lg:hidden">
            <button
              aria-label="Cerrar menú"
              className="absolute right-3 top-4 z-10 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              onClick={() => setMobileMenuOpen(false)}
              type="button"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            aria-label="Abrir menú"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 lg:hidden"
            onClick={() => setMobileMenuOpen(true)}
            type="button"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              {pageTitle}
            </p>
            <p className="hidden text-xs text-slate-500 sm:block">
              {APP_NAME} / {pageTitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="max-w-[12rem] truncate text-sm font-medium text-slate-800">
                {displayName}
              </p>
              <p className="max-w-[12rem] truncate text-xs text-slate-500">
                {displayEmail}
              </p>
            </div>
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-nexari-100 text-xs font-semibold text-nexari-800 ring-1 ring-nexari-700/10"
              title={displayName}
            >
              {getInitials(displayName)}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
