"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertIcon,
  ChevronRightIcon,
  PackageIcon,
  RefreshIcon,
  ShieldIcon,
  TrendingUpIcon,
  UserIcon,
} from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
import type { User } from "@/lib/types/user";
import { getErrorMessage } from "@/lib/utils/error";
import { formatDate, formatNumber, getInitials } from "@/lib/utils/format";
import { usersService } from "@/services";

interface Metric {
  label: string;
  value: string;
  detail: string;
  icon: typeof UserIcon;
  tone: string;
}

function isCurrentMonth(value: string): boolean {
  const date = new Date(value.replace(" ", "T"));
  const now = new Date();

  return (
    !Number.isNaN(date.getTime()) &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
}

export function DashboardView() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      const data = await usersService.list();
      setUsers(data);
      setError(null);
    } catch (caught) {
      const message = getErrorMessage(
        caught,
        "No se pudo cargar la información del panel.",
      );
      setError(message);
      showToast({
        type: "error",
        title: "Error al cargar el panel",
        description: message,
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const refreshUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    await fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (active) void fetchUsers();
    });

    return () => {
      active = false;
    };
  }, [fetchUsers]);

  const metrics = useMemo(() => {
    const active = users.filter((item) => item.estado === "ACTIVO");
    const thisMonth = users.filter((item) =>
      isCurrentMonth(item.fecha_creacion),
    );

    return {
      total: users.length,
      active: active.length,
      inactive: users.length - active.length,
      thisMonth: thisMonth.length,
    };
  }, [users]);

  const metricCards: Metric[] = [
    {
      label: "Total de usuarios",
      value: formatNumber(metrics.total),
      detail: `${metrics.active} activos · ${metrics.inactive} inactivos`,
      icon: UserIcon,
      tone: "bg-nexari-50 text-nexari-700",
    },
    {
      label: "Usuarios activos",
      value: formatNumber(metrics.active),
      detail: "Pueden iniciar sesión",
      icon: ShieldIcon,
      tone: "bg-nexari-100 text-nexari-800",
    },
    {
      label: "Usuarios inactivos",
      value: formatNumber(metrics.inactive),
      detail: "Tienen el acceso bloqueado",
      icon: AlertIcon,
      tone: "bg-slate-100 text-slate-500",
    },
    {
      label: "Registrados este mes",
      value: formatNumber(metrics.thisMonth),
      detail: "Según la fecha de creación",
      icon: TrendingUpIcon,
      tone: "bg-nexari-50 text-nexari-600",
    },
  ];

  const recentUsers = users.slice(0, 5);

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Hola, {user?.nombre.split(" ")[0] ?? "administrador"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Este es el resumen de los usuarios registrados.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => void refreshUsers()}
            type="button"
            variant="secondary"
          >
            <RefreshIcon className="h-4 w-4" />
            Actualizar
          </Button>
          <Link href="/usuarios">
            <Button type="button">
              <UserIcon className="h-4 w-4" />
              Gestionar usuarios
            </Button>
          </Link>
        </div>
      </section>

      {error ? (
        <Card className="flex flex-col gap-3 border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3 text-sm text-red-700">
            <AlertIcon className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
          <Button
            onClick={() => void refreshUsers()}
            size="sm"
            variant="secondary"
          >
            Reintentar
          </Button>
        </Card>
      ) : null}

      <section
        aria-label="Indicadores principales"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metricCards.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card className="p-5" key={metric.label}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-500">
                    {metric.label}
                  </p>
                  {loading ? (
                    <div className="mt-3 h-8 w-24 animate-pulse rounded bg-slate-100" />
                  ) : (
                    <p className="mt-2 truncate text-2xl font-semibold tracking-tight text-slate-900">
                      {metric.value}
                    </p>
                  )}
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${metric.tone}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              {loading ? (
                <div className="mt-4 h-3 w-32 animate-pulse rounded bg-slate-100" />
              ) : (
                <p className="mt-3 text-xs text-slate-500">{metric.detail}</p>
              )}
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Usuarios recientes
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Últimos registros de la base de datos.
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-1 text-xs font-semibold text-nexari-700 transition hover:text-nexari-900"
              href="/usuarios"
            >
              Ver todos
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500">
              <Spinner className="h-5 w-5 text-nexari-700" />
              Cargando usuarios…
            </div>
          ) : recentUsers.length === 0 ? (
            <p className="px-6 py-14 text-center text-sm text-slate-500">
              No hay usuarios registrados.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentUsers.map((item) => (
                <div
                  className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                  key={item.id_usuario}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-nexari-50 text-xs font-semibold text-nexari-700">
                      {getInitials(item.nombre)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {item.nombre}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {item.correo}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pl-12 sm:pl-0">
                    <span className="text-xs text-slate-500">
                      {formatDate(item.fecha_creacion)}
                    </span>
                    <Badge
                      tone={item.estado === "ACTIVO" ? "success" : "neutral"}
                    >
                      {item.estado}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-nexari-50 text-nexari-700">
                <ShieldIcon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Estado de los usuarios
                </h2>
                <p className="text-xs text-slate-500">Resumen rápido</p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <SummaryBar
                label="Usuarios activos"
                value={metrics.active}
                total={metrics.total}
                color="bg-nexari-600"
                loading={loading}
              />
              <SummaryBar
                label="Usuarios inactivos"
                value={metrics.inactive}
                total={metrics.total}
                color="bg-slate-300"
                loading={loading}
              />
            </div>

            <div className="mt-7 rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-600">
                Fuente de datos
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                MySQL · preprivado
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Los indicadores se consultan desde la tabla{" "}
                <code>usuarios</code>.
              </p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-nexari-50 text-nexari-700">
                <PackageIcon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Gestión de productos
                </h2>
                <p className="text-xs text-slate-500">
                  Inventario y precios en quetzales
                </p>
              </div>
            </div>
            <Link
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-nexari-700 transition hover:text-nexari-900"
              href="/productos"
            >
              Ir a productos
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}

function SummaryBar({
  label,
  value,
  total,
  color,
  loading,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
  loading: boolean;
}) {
  const percentage = total > 0 ? Math.min(100, (value / total) * 100) : 0;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-600">{label}</span>
        <span className="font-semibold text-slate-900">
          {loading ? "—" : formatNumber(value)}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: loading ? "0%" : `${percentage}%` }}
        />
      </div>
    </div>
  );
}
