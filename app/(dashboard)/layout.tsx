import type { ReactNode } from "react";
import { RequireAuth } from "@/components/auth/require-auth";
import { AdminShell } from "@/components/layout/admin-shell";

// La sesión de demostración vive en memoria y se resuelve en el cliente,
// por lo que estas rutas no pueden validar navegación instantánea en el servidor.
export const instant = false;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <AdminShell>{children}</AdminShell>
    </RequireAuth>
  );
}
