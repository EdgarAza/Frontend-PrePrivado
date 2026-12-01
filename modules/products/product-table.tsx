"use client";

import { Badge } from "@/components/ui/badge";
import { EditIcon, PackageIcon, TrashIcon } from "@/components/ui/icons";
import type { Product } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils/format";

interface ProductTableProps {
  products: Product[];
  loading: boolean;
  busyProductId: number | null;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
}

const headerClasses =
  "px-6 py-3.5 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500";

export function ProductTable({
  products,
  loading,
  busyProductId,
  onEdit,
  onDelete,
  onToggleStatus,
}: ProductTableProps) {
  if (loading) {
    return (
      <div className="divide-y divide-slate-100">
        {Array.from({ length: 5 }).map((_, index) => (
          <div className="flex items-center gap-4 px-6 py-5" key={index}>
            <div className="flex-1 space-y-2">
              <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-slate-100" />
            </div>
            <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-16 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1040px] divide-y divide-slate-200">
        <thead className="bg-slate-50/70">
          <tr>
            <th className={headerClasses}>Producto</th>
            <th className={headerClasses}>Proveedor</th>
            <th className={cn(headerClasses, "text-right")}>Precio</th>
            <th className={cn(headerClasses, "text-right")}>Existencias</th>
            <th className={headerClasses}>Estado</th>
            <th className={headerClasses}>Registro</th>
            <th className={cn(headerClasses, "text-right")}>Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {products.map((product) => {
            const busy = busyProductId === product.id_producto;

            return (
              <tr
                className="transition hover:bg-nexari-50/40"
                key={product.id_producto}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-nexari-50 text-nexari-700">
                      <PackageIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="max-w-xs truncate text-sm font-semibold text-slate-900">
                        {product.nombre}
                      </p>
                      <p className="mt-0.5 max-w-xs truncate text-xs text-slate-500">
                        {product.descripcion || "Sin descripción"}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p
                    className={cn(
                      "max-w-[12rem] truncate text-sm",
                      product.proveedor_nombre
                        ? "text-slate-700"
                        : "text-slate-500",
                    )}
                    title={product.proveedor_nombre ?? "Sin proveedor"}
                  >
                    {product.proveedor_nombre ?? "Sin proveedor"}
                  </p>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-semibold text-slate-900">
                  {formatCurrency(product.precio)}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-slate-700">
                  {formatNumber(product.stock)}
                </td>
                <td className="px-6 py-4">
                  <button
                    aria-label={`Cambiar estado de ${product.nombre} (${product.estado})`}
                    className="rounded-full transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={busy}
                    onClick={() => onToggleStatus(product)}
                    title="Cambiar estado"
                    type="button"
                  >
                    <Badge
                      tone={product.estado === "ACTIVO" ? "success" : "neutral"}
                    >
                      {busy ? "Actualizando…" : product.estado}
                    </Badge>
                  </button>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-xs text-slate-500">
                  {formatDate(product.fecha_creacion)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-1">
                    <button
                      aria-label={`Editar ${product.nombre}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-nexari-50 hover:text-nexari-800"
                      onClick={() => onEdit(product)}
                      title="Editar producto"
                      type="button"
                    >
                      <EditIcon className="h-4 w-4" />
                    </button>
                    <button
                      aria-label={`Eliminar ${product.nombre}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                      onClick={() => onDelete(product)}
                      title="Eliminar producto"
                      type="button"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
