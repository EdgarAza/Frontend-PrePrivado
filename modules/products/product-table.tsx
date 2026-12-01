"use client";

import { Badge } from "@/components/ui/badge";
import { EditIcon, TrashIcon } from "@/components/ui/icons";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";
import type { Product } from "@/lib/types/product";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface ProductTableProps {
  products: Product[];
  loading: boolean;
  busyProductId: number | null;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
}

function stockTone(stock: number): "danger" | "warning" | "success" {
  if (stock === 0) return "danger";
  if (stock < LOW_STOCK_THRESHOLD) return "warning";
  return "success";
}

function stockLabel(stock: number): string {
  if (stock === 0) return "Agotado";
  if (stock < LOW_STOCK_THRESHOLD) return "Stock bajo";
  return "Disponible";
}

const headerClasses =
  "px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500";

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
            <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-16 animate-pulse rounded bg-slate-100" />
            <div className="ml-auto h-4 w-20 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[760px] w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className={headerClasses}>Producto</th>
            <th className={headerClasses}>Estado</th>
            <th className={headerClasses}>Precio</th>
            <th className={headerClasses}>Stock</th>
            <th className={headerClasses}>Registro</th>
            <th className={cn(headerClasses, "text-right")}>Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {products.map((product) => {
            const busy = busyProductId === product.id_producto;

            return (
              <tr className="transition hover:bg-slate-50/70" key={product.id_producto}>
                <td className="px-6 py-4">
                  <p className="max-w-xs truncate text-sm font-semibold text-slate-900">
                    {product.nombre}
                  </p>
                  <p className="mt-0.5 max-w-xs truncate text-xs text-slate-500">
                    {product.descripcion}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <button
                    aria-label={`Cambiar estado de ${product.nombre}`}
                    className="rounded-full transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={busy}
                    onClick={() => onToggleStatus(product)}
                    title="Cambiar estado"
                    type="button"
                  >
                    <Badge
                      tone={
                        product.estado === "ACTIVO" ? "success" : "neutral"
                      }
                    >
                      {busy ? "Actualizando…" : product.estado}
                    </Badge>
                  </button>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-800">
                  {formatCurrency(product.precio)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col items-start gap-1">
                    <span className="text-sm font-medium text-slate-800">
                      {formatNumber(product.stock)} uds.
                    </span>
                    <Badge tone={stockTone(product.stock)}>
                      {stockLabel(product.stock)}
                    </Badge>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-xs text-slate-500">
                  {formatDate(product.fecha_creacion)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-1">
                    <button
                      aria-label={`Editar ${product.nombre}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-700"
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
