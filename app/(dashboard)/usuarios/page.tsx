import type { Metadata } from "next";
import { UsersView } from "@/modules/users/users-view";

// El listado se hidrata y consulta datos en el cliente; se excluye de la
// validación de navegación instantánea de Cache Components.
export const instant = false;

export const metadata: Metadata = {
  title: "Usuarios",
  description: "Gestión de usuarios registrados en la base de datos.",
};

export default function UsersPage() {
  return <UsersView />;
}
