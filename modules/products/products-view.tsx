"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertIcon, PlusIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/providers/toast-provider";
import type {
  Product,
  ProductFormInput,
  ProductStatus,
  UpdateProductInput,
} from "@/lib/types/product";
import type { Supplier } from "@/lib/types/supplier";
import { getErrorMessage } from "@/lib/utils/error";
import { productsService, suppliersService } from "@/services";
import { ProductFiltersBar } from "./product-filters-bar";
import { ProductFormModal } from "./product-form-modal";
import { ProductTable } from "./product-table";

type DialogState =
  | { type: "create" }
  | { type: "edit"; product: Product }
  | { type: "delete"; product: Product }
  | null;

export function ProductsView() {
  const { showToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProductStatus | "TODOS">(
    "TODOS",
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [submitting, setSubmitting] = useState(false);
  const [busyProductId, setBusyProductId] = useState<number | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      const [productData, supplierData] = await Promise.all([
        productsService.list(),
        suppliersService.list(),
      ]);
      setProducts(productData);
      setSuppliers(supplierData);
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

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !term || product.nombre.toLowerCase().includes(term);
      const matchesStatus =
        statusFilter === "TODOS" || product.estado === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter, products]);

  const handleSave = async (input: ProductFormInput) => {
    const activeDialog = dialog;
    if (!activeDialog || activeDialog.type === "delete") return;

    setSubmitting(true);

    try {
      if (activeDialog.type === "edit") {
        const updateInput: UpdateProductInput = {
          nombre: input.nombre,
          descripcion: input.descripcion,
          precio: Number(input.precio),
          stock: Number(input.stock),
          id_proveedor: input.id_proveedor
            ? Number(input.id_proveedor)
            : null,
        };

        await productsService.update(
          activeDialog.product.id_producto,
          updateInput,
        );
        showToast({
          type: "success",
          title: "Producto actualizado",
          description: "Los cambios se guardaron correctamente.",
        });
      } else {
        await productsService.create({
          nombre: input.nombre,
          descripcion: input.descripcion,
          precio: Number(input.precio),
          stock: Number(input.stock),
          estado: input.estado,
          id_proveedor: input.id_proveedor
            ? Number(input.id_proveedor)
            : null,
        });
        showToast({
          type: "success",
          title: "Producto registrado",
          description: "El producto se registró correctamente.",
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
        description: `"${product.nombre}" se eliminó correctamente.`,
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

  const handleClearFilters = () => {
    setSearch("");
    setStatusFilter("TODOS");
  };

  const formDialog = dialog && dialog.type !== "delete" ? dialog : null;
  const deletingProduct = dialog?.type === "delete" ? dialog.product : null;
  const hasActiveFilters = Boolean(search) || statusFilter !== "TODOS";

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-nexari-600">
            Gestión
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
            Productos
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Registra, edita, elimina y controla el estado de los productos.
          </p>
        </div>
        <Button onClick={() => setDialog({ type: "create" })} type="button">
          <PlusIcon className="h-4 w-4" />
          Registrar producto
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

      <Card className="p-4 sm:p-5">
        <ProductFiltersBar
          estado={statusFilter}
          onChange={(changes) => {
            if (changes.search !== undefined) setSearch(changes.search);
            if (changes.estado !== undefined) setStatusFilter(changes.estado);
          }}
          onClear={handleClearFilters}
          resultCount={filteredProducts.length}
          search={search}
        />
      </Card>

      <Card className="overflow-hidden">
        {!loading && filteredProducts.length === 0 ? (
          <EmptyState
            action={
              hasActiveFilters ? (
                <Button
                  onClick={handleClearFilters}
                  type="button"
                  variant="secondary"
                >
                  Limpiar filtros
                </Button>
              ) : (
                <Button onClick={() => setDialog({ type: "create" })} type="button">
                  <PlusIcon className="h-4 w-4" />
                  Registrar primer producto
                </Button>
              )
            }
            description={
              hasActiveFilters
                ? "No encontramos productos con los filtros seleccionados."
                : "Todavía no hay productos registrados."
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
            products={filteredProducts}
          />
        )}
      </Card>

      {formDialog ? (
        <ProductFormModal
          key={
            formDialog.type === "edit"
              ? formDialog.product.id_producto
              : "create"
          }
          onClose={() => setDialog(null)}
          onSubmit={(input) => void handleSave(input)}
          open
          product={formDialog.type === "edit" ? formDialog.product : null}
          submitting={submitting}
          suppliers={suppliers}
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
