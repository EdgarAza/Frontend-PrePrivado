"use client";

import { Badge } from "@/components/ui/badge";
import { EditIcon, TrashIcon, TruckIcon } from "@/components/ui/icons";
import type { Supplier } from "@/lib/types/supplier";
import { cn } from "@/lib/utils/cn";

interface SupplierTableProps {
  suppliers: Supplier[];
  loading: boolean;
  busySupplierId: number | null;
  onEdit: (supplier: Supplier) => void;
  onDelete: (supplier: Supplier) => void;
  onToggleStatus: (supplier: Supplier) => void;
}

const headerClasses =
  "px-6 py-3.5 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500";

export function SupplierTable({
  suppliers,
  loading,
  busySupplierId,
  onEdit,
  onDelete,
  onToggleStatus,
}: SupplierTableProps) {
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
      <table className="w-full min-w-[980px] divide-y divide-slate-200">
        <thead className="bg-slate-50/70">
          <tr>
            <th className={headerClasses}>Proveedor</th>
            <th className={headerClasses}>Teléfono</th>
            <th className={headerClasses}>Correo</th>
            <th className={headerClasses}>Dirección</th>
            <th className={headerClasses}>Estado</th>
            <th className={cn(headerClasses, "text-right")}>Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {suppliers.map((supplier) => {
            const busy = busySupplierId === supplier.id_proveedor;

            return (
              <tr
                className="transition hover:bg-nexari-50/40"
                key={supplier.id_proveedor}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-nexari-50 text-nexari-700">
                      <TruckIcon className="h-4 w-4" />
                    </span>
                    <p className="max-w-xs truncate text-sm font-semibold text-slate-900">
                      {supplier.nombre}
                    </p>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">
                  {supplier.telefono || "—"}
                </td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  <p className="max-w-[14rem] truncate" title={supplier.correo}>
                    {supplier.correo || "—"}
                  </p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  <p
                    className="max-w-[16rem] truncate"
                    title={supplier.direccion}
                  >
                    {supplier.direccion || "—"}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <button
                    aria-label={`Cambiar estado de ${supplier.nombre} (${supplier.estado})`}
                    className="rounded-full transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={busy}
                    onClick={() => onToggleStatus(supplier)}
                    title="Cambiar estado"
                    type="button"
                  >
                    <Badge
                      tone={supplier.estado === "ACTIVO" ? "success" : "neutral"}
                    >
                      {busy ? "Actualizando…" : supplier.estado}
                    </Badge>
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-1">
                    <button
                      aria-label={`Editar ${supplier.nombre}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-nexari-50 hover:text-nexari-800"
                      onClick={() => onEdit(supplier)}
                      title="Editar proveedor"
                      type="button"
                    >
                      <EditIcon className="h-4 w-4" />
                    </button>
                    <button
                      aria-label={`Eliminar ${supplier.nombre}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                      onClick={() => onDelete(supplier)}
                      title="Eliminar proveedor"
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
