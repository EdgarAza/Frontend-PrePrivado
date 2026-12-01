"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertIcon,
  BoxesIcon,
  ChevronRightIcon,
  PackageIcon,
  RefreshIcon,
  TrendingUpIcon,
  WalletIcon,
} from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";
import type { Product } from "@/lib/types/product";
import { getErrorMessage } from "@/lib/utils/error";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils/format";
import { productsService } from "@/services";

interface Metric {
  label: string;
  value: string;
  detail: string;
  icon: typeof BoxesIcon;
  tone: string;
}

export function DashboardView() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      const data = await productsService.list();
      setProducts(data);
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

  const refreshProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    await fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (active) void fetchProducts();
    });

    return () => {
      active = false;
    };
  }, [fetchProducts]);

  const metrics = useMemo(() => {
    const active = products.filter((product) => product.estado === "ACTIVO");
    const outOfStock = products.filter((product) => product.stock === 0);
    const lowStock = products.filter(
      (product) => product.stock > 0 && product.stock < LOW_STOCK_THRESHOLD,
    );
    const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
    const inventoryValue = products.reduce(
      (sum, product) => sum + product.precio * product.stock,
      0,
    );

    return {
      total: products.length,
      active: active.length,
      inactive: products.length - active.length,
      outOfStock: outOfStock.length,
      lowStock: lowStock.length,
      critical: outOfStock.length + lowStock.length,
      totalStock,
      inventoryValue,
    };
  }, [products]);

  const metricCards: Metric[] = [
    {
      label: "Total de productos",
      value: formatNumber(metrics.total),
      detail: `${metrics.active} activos · ${metrics.inactive} inactivos`,
      icon: BoxesIcon,
      tone: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Unidades en stock",
      value: formatNumber(metrics.totalStock),
      detail: `Umbral bajo: ${LOW_STOCK_THRESHOLD} unidades`,
      icon: PackageIcon,
      tone: "bg-blue-50 text-blue-600",
    },
    {
      label: "Valor del inventario",
      value: formatCurrency(metrics.inventoryValue),
      detail: "Precio × stock de todos los productos",
      icon: WalletIcon,
      tone: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Productos críticos",
      value: formatNumber(metrics.critical),
      detail: `${metrics.outOfStock} agotados · ${metrics.lowStock} con stock bajo`,
      icon: AlertIcon,
      tone: "bg-amber-50 text-amber-600",
    },
  ];

  const recentProducts = products.slice(0, 5);

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Hola, {user?.nombre.split(" ")[0] ?? "administrador"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Este es el resumen de tu catálogo de productos.
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={() => void refreshProducts()}
            type="button"
            variant="secondary"
          >
            <RefreshIcon className="h-4 w-4" />
            Actualizar
          </Button>
          <Link href="/productos">
            <Button type="button">
              <PackageIcon className="h-4 w-4" />
              Gestionar productos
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
          <Button onClick={() => void refreshProducts()} size="sm" variant="secondary">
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
                <p className="mt-3 text-xs text-slate-400">{metric.detail}</p>
              )}
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Productos recientes
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Últimos registros del catálogo.
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              href="/productos"
            >
              Ver todos
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500">
              <Spinner className="h-5 w-5" />
              Cargando productos…
            </div>
          ) : recentProducts.length === 0 ? (
            <p className="px-6 py-14 text-center text-sm text-slate-500">
              No hay productos registrados.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentProducts.map((product) => (
                <div
                  className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                  key={product.id_producto}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {product.nombre}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatDate(product.fecha_creacion)} ·{" "}
                      {formatNumber(product.stock)} unidades
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-900">
                      {formatCurrency(product.precio)}
                    </span>
                    <Badge
                      tone={
                        product.estado === "ACTIVO" ? "success" : "neutral"
                      }
                    >
                      {product.estado}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <TrendingUpIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Estado del catálogo
              </h2>
              <p className="text-xs text-slate-500">Resumen rápido</p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <SummaryBar
              label="Productos activos"
              value={metrics.active}
              total={metrics.total}
              color="bg-emerald-500"
              loading={loading}
            />
            <SummaryBar
              label="Stock disponible"
              value={metrics.totalStock - metrics.outOfStock}
              total={metrics.totalStock}
              color="bg-indigo-500"
              loading={loading}
            />
            <SummaryBar
              label="Requieren atención"
              value={metrics.critical}
              total={metrics.total}
              color="bg-amber-500"
              loading={loading}
            />
          </div>

          <div className="mt-7 rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              Fuente de datos
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              Datos de demostración
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Cuando configures <code>NEXT_PUBLIC_API_URL</code>, el panel
              consumirá los servicios reales.
            </p>
          </div>
        </Card>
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
