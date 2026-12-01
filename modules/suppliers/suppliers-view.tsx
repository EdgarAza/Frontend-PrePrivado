"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertIcon, PlusIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/providers/toast-provider";
import type {
  Supplier,
  SupplierFormInput,
  UpdateSupplierInput,
} from "@/lib/types/supplier";
import { getErrorMessage } from "@/lib/utils/error";
import { suppliersService } from "@/services";
import { SupplierFiltersBar } from "./supplier-filters-bar";
import { SupplierFormModal } from "./supplier-form-modal";
import { SupplierTable } from "./supplier-table";

type DialogState =
  | { type: "create" }
  | { type: "edit"; supplier: Supplier }
  | { type: "delete"; supplier: Supplier }
  | null;

export function SuppliersView() {
  const { showToast } = useToast();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [submitting, setSubmitting] = useState(false);
  const [busySupplierId, setBusySupplierId] = useState<number | null>(null);

  const fetchSuppliers = useCallback(async () => {
    try {
      const data = await suppliersService.list();
      setSuppliers(data);
      setError(null);
    } catch (caught) {
      const message = getErrorMessage(
        caught,
        "No se pudo cargar el listado de proveedores.",
      );
      setError(message);
      showToast({
        type: "error",
        title: "Error al cargar proveedores",
        description: message,
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const refreshSuppliers = useCallback(async () => {
    setLoading(true);
    setError(null);
    await fetchSuppliers();
  }, [fetchSuppliers]);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (active) void fetchSuppliers();
    });

    return () => {
      active = false;
    };
  }, [fetchSuppliers]);

  const filteredSuppliers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return suppliers.filter(
      (supplier) =>
        !term || supplier.nombre.toLowerCase().includes(term),
    );
  }, [search, suppliers]);

  const handleSave = async (input: SupplierFormInput) => {
    const activeDialog = dialog;
    if (!activeDialog || activeDialog.type === "delete") return;

    setSubmitting(true);

    try {
      if (activeDialog.type === "edit") {
        const updateInput: UpdateSupplierInput = {
          nombre: input.nombre,
          telefono: input.telefono,
          correo: input.correo,
          direccion: input.direccion,
        };

        await suppliersService.update(
          activeDialog.supplier.id_proveedor,
          updateInput,
        );
        showToast({
          type: "success",
          title: "Proveedor actualizado",
          description: "Los cambios se guardaron correctamente.",
        });
      } else {
        await suppliersService.create({
          nombre: input.nombre,
          telefono: input.telefono,
          correo: input.correo,
          direccion: input.direccion,
          estado: "ACTIVO",
        });
        showToast({
          type: "success",
          title: "Proveedor registrado",
          description: "El proveedor se registró correctamente.",
        });
      }

      setDialog(null);
      await refreshSuppliers();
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

    const supplier = dialog.supplier;
    setSubmitting(true);

    try {
      await suppliersService.remove(supplier.id_proveedor);
      showToast({
        type: "success",
        title: "Proveedor eliminado",
        description: `"${supplier.nombre}" se eliminó correctamente.`,
      });
      setDialog(null);
      await refreshSuppliers();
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

  const handleToggleStatus = async (supplier: Supplier) => {
    setBusySupplierId(supplier.id_proveedor);

    try {
      const nextStatus =
        supplier.estado === "ACTIVO" ? "INACTIVO" : "ACTIVO";
      await suppliersService.setStatus(supplier.id_proveedor, nextStatus);
      showToast({
        type: "success",
        title: "Estado actualizado",
        description: `"${supplier.nombre}" ahora está ${nextStatus}.`,
      });
      await refreshSuppliers();
    } catch (caught) {
      showToast({
        type: "error",
        title: "No se pudo cambiar el estado",
        description: getErrorMessage(caught),
      });
    } finally {
      setBusySupplierId(null);
    }
  };

  const formDialog = dialog && dialog.type !== "delete" ? dialog : null;
  const deletingSupplier =
    dialog?.type === "delete" ? dialog.supplier : null;

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-nexari-600">
            Gestión
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
            Proveedores
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Registra, edita, elimina y controla el estado de los proveedores.
          </p>
        </div>
        <Button onClick={() => setDialog({ type: "create" })} type="button">
          <PlusIcon className="h-4 w-4" />
          Registrar proveedor
        </Button>
      </section>

      {error ? (
        <Card className="flex flex-col gap-3 border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3 text-sm text-red-700">
            <AlertIcon className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
          <Button
            onClick={() => void refreshSuppliers()}
            size="sm"
            type="button"
            variant="secondary"
          >
            Reintentar
          </Button>
        </Card>
      ) : null}

      <Card className="p-4 sm:p-5">
        <SupplierFiltersBar
          onChange={setSearch}
          onClear={() => setSearch("")}
          resultCount={filteredSuppliers.length}
          search={search}
        />
      </Card>

      <Card className="overflow-hidden">
        {!loading && filteredSuppliers.length === 0 ? (
          <EmptyState
            action={
              search ? (
                <Button
                  onClick={() => setSearch("")}
                  type="button"
                  variant="secondary"
                >
                  Limpiar búsqueda
                </Button>
              ) : (
                <Button onClick={() => setDialog({ type: "create" })} type="button">
                  <PlusIcon className="h-4 w-4" />
                  Registrar primer proveedor
                </Button>
              )
            }
            description={
              search
                ? "No encontramos proveedores con ese nombre."
                : "Todavía no hay proveedores registrados."
            }
            title="Sin resultados"
          />
        ) : (
          <SupplierTable
            busySupplierId={busySupplierId}
            loading={loading}
            onDelete={(supplier) => setDialog({ type: "delete", supplier })}
            onEdit={(supplier) => setDialog({ type: "edit", supplier })}
            onToggleStatus={(supplier) => void handleToggleStatus(supplier)}
            suppliers={filteredSuppliers}
          />
        )}
      </Card>

      {formDialog ? (
        <SupplierFormModal
          key={
            formDialog.type === "edit"
              ? formDialog.supplier.id_proveedor
              : "create"
          }
          onClose={() => setDialog(null)}
          onSubmit={(input) => void handleSave(input)}
          open
          submitting={submitting}
          supplier={formDialog.type === "edit" ? formDialog.supplier : null}
        />
      ) : null}

      <ConfirmDialog
        confirmLabel="Eliminar proveedor"
        danger
        description={
          deletingSupplier
            ? `¿Estás seguro de eliminar "${deletingSupplier.nombre}"? Si tiene productos asociados, primero deberás reasignarlos.`
            : ""
        }
        loading={submitting}
        onClose={() => setDialog(null)}
        onConfirm={() => void handleDelete()}
        open={deletingSupplier !== null}
        title="Eliminar proveedor"
      />
    </div>
  );
}
