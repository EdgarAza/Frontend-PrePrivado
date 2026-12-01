import type { Metadata } from "next";
import { ProductsView } from "@/modules/products/products-view";

// El listado se hidrata y consulta datos en el cliente; se excluye de la
// validación de navegación instantánea hasta conectar la API real.
export const instant = false;

export const metadata: Metadata = {
  title: "Productos",
  description: "Gestión del catálogo de productos.",
};

export default function ProductsPage() {
  return <ProductsView />;
}
