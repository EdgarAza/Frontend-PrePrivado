"use client";

import { SearchIcon } from "@/components/ui/icons";
import { Select } from "@/components/ui/select";
import { PRODUCT_STATUSES, type ProductStatus } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";

interface ProductFiltersBarProps {
  search: string;
  estado: ProductStatus | "TODOS";
  resultCount: number;
  onChange: (changes: {
    search?: string;
    estado?: ProductStatus | "TODOS";
  }) => void;
  onClear: () => void;
}

const statusOptions = [
  { value: "TODOS", label: "Todos los estados" },
  ...PRODUCT_STATUSES.map((status) => ({ value: status, label: status })),
];

export function ProductFiltersBar({
  search,
  estado,
  resultCount,
  onChange,
  onClear,
}: ProductFiltersBarProps) {
  const hasFilters = Boolean(search) || estado !== "TODOS";

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_13rem] lg:flex lg:flex-1">
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="product-search"
          >
            Buscar productos
          </label>
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-nexari-700 focus:ring-2 focus:ring-nexari-700/10"
              id="product-search"
              onChange={(event) => onChange({ search: event.target.value })}
              placeholder="Buscar por nombre…"
              type="search"
              value={search}
            />
          </div>
        </div>

        <div className="lg:w-52">
          <Select
            label="Estado"
            onChange={(event) =>
              onChange({
                estado: event.target.value as ProductStatus | "TODOS",
              })
            }
            options={statusOptions}
            value={estado}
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
              ? "text-nexari-700 hover:text-nexari-900"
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
