"use client";

import { SearchIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

interface SupplierFiltersBarProps {
  search: string;
  resultCount: number;
  onChange: (search: string) => void;
  onClear: () => void;
}

export function SupplierFiltersBar({
  search,
  resultCount,
  onChange,
  onClear,
}: SupplierFiltersBarProps) {
  const hasSearch = Boolean(search);

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="relative w-full lg:max-w-sm">
        <label className="sr-only" htmlFor="supplier-search">
          Buscar proveedores
        </label>
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-nexari-700 focus:ring-2 focus:ring-nexari-700/10"
          id="supplier-search"
          onChange={(event) => onChange(event.target.value)}
          placeholder="Buscar por nombre…"
          type="search"
          value={search}
        />
      </div>

      <div className="flex items-center justify-between gap-4 lg:justify-end">
        <p className="text-xs text-slate-500">
          <span className="font-semibold text-slate-800">{resultCount}</span>{" "}
          {resultCount === 1 ? "resultado" : "resultados"}
        </p>
        <button
          className={cn(
            "text-sm font-semibold transition",
            hasSearch
              ? "text-nexari-700 hover:text-nexari-900"
              : "cursor-not-allowed text-slate-300",
          )}
          disabled={!hasSearch}
          onClick={onClear}
          type="button"
        >
          Limpiar búsqueda
        </button>
      </div>
    </div>
  );
}
