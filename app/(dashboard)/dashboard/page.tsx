import type { Metadata } from "next";
import { DashboardView } from "@/modules/dashboard/dashboard-view";

// El panel consulta datos en el cliente; se excluye de la validación de
// navegación instantánea de Cache Components.
export const instant = false;

export const metadata: Metadata = {
  title: "Panel general",
  description: "Resumen de los usuarios registrados.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
