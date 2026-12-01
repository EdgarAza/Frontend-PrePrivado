"use client";

import { Select } from "@/components/ui/select";
import { SearchIcon } from "@/components/ui/icons";
import { PRODUCT_STATUSES } from "@/lib/types/product";
import type { ProductFilters } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";

interface ProductFiltersBarProps {
  filters: Required<ProductFilters>;
  resultCount: number;
  onChange: (changes: Partial<Required<ProductFilters>>) => void;
  onClear: () => void;
}

const statusOptions = [
  { value: "TODOS", label: "Todos los estados" },
  ...PRODUCT_STATUSES.map((status) => ({ value: status, label: status })),
];

const stockOptions = [
  { value: "TODOS", label: "Todo el stock" },
  { value: "DISPONIBLE", label: "Disponible" },
  { value: "BAJO", label: "Stock bajo" },
  { value: "AGOTADO", label: "Agotado" },
];

export function ProductFiltersBar({
  filters,
  resultCount,
  onChange,
  onClear,
}: ProductFiltersBarProps) {
  const hasFilters =
    Boolean(filters.search) ||
    filters.estado !== "TODOS" ||
    filters.stock !== "TODOS";

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:flex-1">
        <div className="relative sm:col-span-2 lg:w-72">
          <label className="sr-only" htmlFor="product-search">
            Buscar productos
          </label>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            id="product-search"
            onChange={(event) => onChange({ search: event.target.value })}
            placeholder="Buscar por nombre o descripción…"
            type="search"
            value={filters.search}
          />
        </div>

        <div className="lg:w-52">
          <Select
            label="Estado"
            onChange={(event) =>
              onChange({
                estado: event.target.value as Required<ProductFilters>["estado"],
              })
            }
            options={statusOptions}
            value={filters.estado}
          />
        </div>

        <div className="lg:w-52">
          <Select
            label="Stock"
            onChange={(event) =>
              onChange({
                stock: event.target.value as Required<ProductFilters>["stock"],
              })
            }
            options={stockOptions}
            value={filters.stock}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 lg:justify-end">
        <p className="text-xs text-slate-500">
          <span className="font-semibold text-slate-800">{resultCount}</span>{" "}
          {resultCount === 1 ? "resultado" : "resultados"}
        </p>
        <button
          className={cn(
            "text-sm font-semibold transition",
            hasFilters
              ? "text-indigo-600 hover:text-indigo-800"
              : "cursor-not-allowed text-slate-300",
          )}
          disabled={!hasFilters}
          onClick={onClear}
          type="button"
        >
          Limpiar filtros
        </button>
      </div>
    </div>
  );
}
