"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertIcon, PlusIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/providers/toast-provider";
import type {
  UpdateUserInput,
  User,
  UserFormInput,
  UserStatus,
} from "@/lib/types/user";
import { getErrorMessage } from "@/lib/utils/error";
import { usersService } from "@/services";
import { UserFiltersBar } from "./user-filters-bar";
import { UserFormModal } from "./user-form-modal";
import { UserTable } from "./user-table";

type DialogState =
  | { type: "create" }
  | { type: "edit"; user: User }
  | { type: "delete"; user: User }
  | null;

export function UsersView() {
  const { showToast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "TODOS">(
    "TODOS",
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [submitting, setSubmitting] = useState(false);
  const [busyUserId, setBusyUserId] = useState<number | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      const data = await usersService.list();
      setUsers(data);
      setError(null);
    } catch (caught) {
      const message = getErrorMessage(
        caught,
        "No se pudo cargar el listado de usuarios.",
      );
      setError(message);
      showToast({
        type: "error",
        title: "Error al cargar usuarios",
        description: message,
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const refreshUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    await fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (active) void fetchUsers();
    });

    return () => {
      active = false;
    };
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        !term ||
        user.nombre.toLowerCase().includes(term) ||
        user.correo.toLowerCase().includes(term);
      const matchesStatus =
        statusFilter === "TODOS" || user.estado === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter, users]);

  const handleSave = async (input: UserFormInput) => {
    const activeDialog = dialog;
    if (!activeDialog || activeDialog.type === "delete") return;

    setSubmitting(true);

    try {
      if (activeDialog.type === "edit") {
        const updateInput: UpdateUserInput = {
          nombre: input.nombre,
          correo: input.correo,
          ...(input.password ? { password: input.password } : {}),
        };

        await usersService.update(activeDialog.user.id_usuario, updateInput);
        showToast({
          type: "success",
          title: "Usuario actualizado",
          description: "Los cambios se guardaron correctamente.",
        });
      } else {
        await usersService.create(input);
        showToast({
          type: "success",
          title: "Usuario creado",
          description: "El usuario se registró correctamente.",
        });
      }

      setDialog(null);
      await refreshUsers();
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

    const user = dialog.user;
    setSubmitting(true);

    try {
      await usersService.remove(user.id_usuario);
      showToast({
        type: "success",
        title: "Usuario eliminado",
        description: `"${user.nombre}" se eliminó correctamente.`,
      });
      setDialog(null);
      await refreshUsers();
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

  const handleToggleStatus = async (user: User) => {
    setBusyUserId(user.id_usuario);

    try {
      const nextStatus = user.estado === "ACTIVO" ? "INACTIVO" : "ACTIVO";
      await usersService.setStatus(user.id_usuario, nextStatus);
      showToast({
        type: "success",
        title: "Estado actualizado",
        description: `"${user.nombre}" ahora está ${nextStatus}.`,
      });
      await refreshUsers();
    } catch (caught) {
      showToast({
        type: "error",
        title: "No se pudo cambiar el estado",
        description: getErrorMessage(caught),
      });
    } finally {
      setBusyUserId(null);
    }
  };

  const handleClearFilters = () => {
    setSearch("");
    setStatusFilter("TODOS");
  };

  const formDialog = dialog && dialog.type !== "delete" ? dialog : null;
  const deletingUser = dialog?.type === "delete" ? dialog.user : null;
  const hasActiveFilters = Boolean(search) || statusFilter !== "TODOS";

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-nexari-600">
            Gestión
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
            Usuarios
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Crea, edita, elimina y controla el estado de los usuarios.
          </p>
        </div>
        <Button onClick={() => setDialog({ type: "create" })} type="button">
          <PlusIcon className="h-4 w-4" />
          Nuevo usuario
        </Button>
      </section>

      {error ? (
        <Card className="flex flex-col gap-3 border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3 text-sm text-red-700">
            <AlertIcon className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
          <Button
            onClick={() => void refreshUsers()}
            size="sm"
            type="button"
            variant="secondary"
          >
            Reintentar
          </Button>
        </Card>
      ) : null}

      <Card className="p-4 sm:p-5">
        <UserFiltersBar
          estado={statusFilter}
          onChange={(changes) => {
            if (changes.search !== undefined) setSearch(changes.search);
            if (changes.estado !== undefined) setStatusFilter(changes.estado);
          }}
          onClear={handleClearFilters}
          resultCount={filteredUsers.length}
          search={search}
        />
      </Card>

      <Card className="overflow-hidden">
        {!loading && filteredUsers.length === 0 ? (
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
                  Crear primer usuario
                </Button>
              )
            }
            description={
              hasActiveFilters
                ? "No encontramos usuarios con los filtros seleccionados."
                : "Todavía no hay usuarios registrados."
            }
            title="Sin resultados"
          />
        ) : (
          <UserTable
            busyUserId={busyUserId}
            loading={loading}
            onDelete={(user) => setDialog({ type: "delete", user })}
            onEdit={(user) => setDialog({ type: "edit", user })}
            onToggleStatus={(user) => void handleToggleStatus(user)}
            users={filteredUsers}
          />
        )}
      </Card>

      {formDialog ? (
        <UserFormModal
          key={
            formDialog.type === "edit"
              ? formDialog.user.id_usuario
              : "create"
          }
          onClose={() => setDialog(null)}
          onSubmit={(input) => void handleSave(input)}
          open
          submitting={submitting}
          user={formDialog.type === "edit" ? formDialog.user : null}
        />
      ) : null}

      <ConfirmDialog
        confirmLabel="Eliminar usuario"
        danger
        description={
          deletingUser
            ? `¿Estás seguro de eliminar a "${deletingUser.nombre}"? Esta acción no se puede deshacer.`
            : ""
        }
        loading={submitting}
        onClose={() => setDialog(null)}
        onConfirm={() => void handleDelete()}
        open={deletingUser !== null}
        title="Eliminar usuario"
      />
    </div>
  );
}
