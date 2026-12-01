import type { Metadata } from "next";
import { SuppliersView } from "@/modules/suppliers/suppliers-view";

// El listado se hidrata y consulta datos en el cliente; se excluye de la
// validación de navegación instantánea de Cache Components.
export const instant = false;

export const metadata: Metadata = {
  title: "Proveedores",
  description: "Gestión de proveedores registrados en la base de datos.",
};

export default function SuppliersPage() {
  return <SuppliersView />;
}
