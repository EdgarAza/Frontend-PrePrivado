import type { Metadata } from "next";
import { ProductsView } from "@/modules/products/products-view";

// El listado se hidrata y consulta datos en el cliente; se excluye de la
// validación de navegación instantánea de Cache Components.
export const instant = false;

export const metadata: Metadata = {
  title: "Productos",
  description: "Gestión de productos registrados en la base de datos.",
};

export default function ProductsPage() {
  return <ProductsView />;
}
