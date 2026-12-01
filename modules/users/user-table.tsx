"use client";

import { Badge } from "@/components/ui/badge";
import { EditIcon, TrashIcon } from "@/components/ui/icons";
import type { User } from "@/lib/types/user";
import { formatDate, getInitials } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

interface UserTableProps {
  users: User[];
  loading: boolean;
  busyUserId: number | null;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onToggleStatus: (user: User) => void;
}

const headerClasses =
  "px-6 py-3.5 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500";

export function UserTable({
  users,
  loading,
  busyUserId,
  onEdit,
  onDelete,
  onToggleStatus,
}: UserTableProps) {
  if (loading) {
    return (
      <div className="divide-y divide-slate-100">
        {Array.from({ length: 5 }).map((_, index) => (
          <div className="flex items-center gap-4 px-6 py-5" key={index}>
            <div className="h-10 w-10 animate-pulse rounded-full bg-slate-100" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-slate-100" />
            </div>
            <div className="h-4 w-20 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[680px] w-full divide-y divide-slate-200">
        <thead className="bg-slate-50/70">
          <tr>
            <th className={headerClasses}>Usuario</th>
            <th className={headerClasses}>Estado</th>
            <th className={headerClasses}>Registro</th>
            <th className={cn(headerClasses, "text-right")}>Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {users.map((user) => {
            const busy = busyUserId === user.id_usuario;

            return (
              <tr
                className="transition hover:bg-nexari-50/40"
                key={user.id_usuario}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-nexari-50 text-xs font-semibold text-nexari-700">
                      {getInitials(user.nombre)}
                    </span>
                    <div className="min-w-0">
                      <p className="max-w-xs truncate text-sm font-semibold text-slate-900">
                        {user.nombre}
                      </p>
                      <p className="mt-0.5 max-w-xs truncate text-xs text-slate-500">
                        {user.correo}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button
                    aria-label={`Cambiar estado de ${user.nombre} (${user.estado})`}
                    className="rounded-full transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={busy}
                    onClick={() => onToggleStatus(user)}
                    title="Cambiar estado"
                    type="button"
                  >
                    <Badge
                      tone={user.estado === "ACTIVO" ? "success" : "neutral"}
                    >
                      {busy ? "Actualizando…" : user.estado}
                    </Badge>
                  </button>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-xs text-slate-500">
                  {formatDate(user.fecha_creacion)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-1">
                    <button
                      aria-label={`Editar ${user.nombre}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-nexari-50 hover:text-nexari-800"
                      onClick={() => onEdit(user)}
                      title="Editar usuario"
                      type="button"
                    >
                      <EditIcon className="h-4 w-4" />
                    </button>
                    <button
                      aria-label={`Eliminar ${user.nombre}`}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                      onClick={() => onDelete(user)}
                      title="Eliminar usuario"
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
