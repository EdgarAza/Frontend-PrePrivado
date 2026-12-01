"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertIcon, PlusIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/providers/toast-provider";
import type {
  Product,
  ProductFilters,
  ProductInput,
} from "@/lib/types/product";
import { DEMO_LABEL } from "@/lib/constants";
import { getErrorMessage } from "@/lib/utils/error";
import { productsService } from "@/services";
import { ProductFiltersBar } from "./product-filters-bar";
import { ProductFormModal } from "./product-form-modal";
import { ProductTable } from "./product-table";

type DialogState =
  | { type: "create" }
  | { type: "edit"; product: Product }
  | { type: "delete"; product: Product }
  | null;

const initialFilters: Required<ProductFilters> = {
  search: "",
  estado: "TODOS",
  stock: "TODOS",
};

export function ProductsView() {
  const { showToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] =
    useState<Required<ProductFilters>>(initialFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [submitting, setSubmitting] = useState(false);
  const [busyProductId, setBusyProductId] = useState<number | null>(null);

  const fetchProducts = useCallback(
    async (currentFilters: Required<ProductFilters>) => {
      try {
        const data = await productsService.list(currentFilters);
        setProducts(data);
        setError(null);
      } catch (caught) {
        const message = getErrorMessage(
          caught,
          "No se pudo cargar el listado de productos.",
        );
        setError(message);
        showToast({
          type: "error",
          title: "Error al cargar productos",
          description: message,
        });
      } finally {
        setLoading(false);
      }
    },
    [showToast],
  );

  const refreshProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    await fetchProducts(filters);
  }, [fetchProducts, filters]);

  useEffect(() => {
    let active = true;
    const debounce = filters.search ? 300 : 0;

    const timer = window.setTimeout(() => {
      if (active) void fetchProducts(filters);
    }, debounce);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [fetchProducts, filters]);

  const handleFilterChange = (
    changes: Partial<Required<ProductFilters>>,
  ) => {
    setFilters((current) => ({ ...current, ...changes }));
    setLoading(true);
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
    setLoading(true);
  };

  const handleSave = async (input: ProductInput) => {
    const activeDialog = dialog;
    if (!activeDialog || activeDialog.type === "delete") return;

    setSubmitting(true);

    try {
      if (activeDialog.type === "edit") {
        await productsService.update(activeDialog.product.id_producto, input);
        showToast({
          type: "success",
          title: "Producto actualizado",
          description: "Los cambios se guardaron correctamente.",
        });
      } else {
        await productsService.create(input);
        showToast({
          type: "success",
          title: "Producto creado",
          description: "El producto se agregó al catálogo.",
        });
      }

      setDialog(null);
      await refreshProducts();
    } catch (caught) {
      showToast({
        type: "error",
        title: "No se pudo guardar",
        description: getErrorMessage(caught),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!dialog || dialog.type !== "delete") return;

    const product = dialog.product;
    setSubmitting(true);

    try {
      await productsService.remove(product.id_producto);
      showToast({
        type: "success",
        title: "Producto eliminado",
        description: `"${product.nombre}" se eliminó del catálogo.`,
      });
      setDialog(null);
      await refreshProducts();
    } catch (caught) {
      showToast({
        type: "error",
        title: "No se pudo eliminar",
        description: getErrorMessage(caught),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (product: Product) => {
    setBusyProductId(product.id_producto);

    try {
      const nextStatus = product.estado === "ACTIVO" ? "INACTIVO" : "ACTIVO";
      await productsService.setStatus(product.id_producto, nextStatus);
      showToast({
        type: "success",
        title: "Estado actualizado",
        description: `"${product.nombre}" ahora está ${nextStatus}.`,
      });
      await refreshProducts();
    } catch (caught) {
      showToast({
        type: "error",
        title: "No se pudo cambiar el estado",
        description: getErrorMessage(caught),
      });
    } finally {
      setBusyProductId(null);
    }
  };

  const formDialog = dialog && dialog.type !== "delete" ? dialog : null;
  const deletingProduct = dialog?.type === "delete" ? dialog.product : null;
  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.estado !== "TODOS" ||
    filters.stock !== "TODOS";

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Productos
            </h1>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
              {DEMO_LABEL}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Crea, edita, elimina y controla el estado de tus productos.
          </p>
        </div>
        <Button onClick={() => setDialog({ type: "create" })} type="button">
          <PlusIcon className="h-4 w-4" />
          Nuevo producto
        </Button>
      </section>

      {error ? (
        <Card className="flex flex-col gap-3 border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3 text-sm text-red-700">
            <AlertIcon className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
          <Button
            onClick={() => void refreshProducts()}
            size="sm"
            type="button"
            variant="secondary"
          >
            Reintentar
          </Button>
        </Card>
      ) : null}

      <Card className="p-5">
        <ProductFiltersBar
          filters={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
          resultCount={products.length}
        />
      </Card>

      <Card className="overflow-hidden">
        {!loading && products.length === 0 ? (
          <EmptyState
            action={
              hasActiveFilters ? (
                <Button onClick={handleClearFilters} type="button" variant="secondary">
                  Limpiar filtros
                </Button>
              ) : (
                <Button onClick={() => setDialog({ type: "create" })} type="button">
                  <PlusIcon className="h-4 w-4" />
                  Crear primer producto
                </Button>
              )
            }
            description={
              hasActiveFilters
                ? "No encontramos productos con los filtros seleccionados."
                : "Todavía no hay productos registrados en el catálogo."
            }
            title="Sin resultados"
          />
        ) : (
          <ProductTable
            busyProductId={busyProductId}
            loading={loading}
            onDelete={(product) => setDialog({ type: "delete", product })}
            onEdit={(product) => setDialog({ type: "edit", product })}
            onToggleStatus={(product) => void handleToggleStatus(product)}
            products={products}
          />
        )}
      </Card>

      {formDialog ? (
        <ProductFormModal
          key={formDialog.type === "edit" ? formDialog.product.id_producto : "create"}
          onClose={() => setDialog(null)}
          onSubmit={(input) => void handleSave(input)}
          open
          product={formDialog.type === "edit" ? formDialog.product : null}
          submitting={submitting}
        />
      ) : null}

      <ConfirmDialog
        confirmLabel="Eliminar producto"
        danger
        description={
          deletingProduct
            ? `¿Estás seguro de eliminar "${deletingProduct.nombre}"? Esta acción no se puede deshacer.`
            : ""
        }
        loading={submitting}
        onClose={() => setDialog(null)}
        onConfirm={() => void handleDelete()}
        open={deletingProduct !== null}
        title="Eliminar producto"
      />
    </div>
  );
}
