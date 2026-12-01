export const PRODUCT_STATUSES = ["ACTIVO", "INACTIVO"] as const;

export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export const STOCK_FILTERS = ["TODOS", "BAJO", "AGOTADO", "DISPONIBLE"] as const;

export type StockFilter = (typeof STOCK_FILTERS)[number];

/** Refleja la tabla `productos` de la base de datos de referencia. */
export interface Product {
  id_producto: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  fecha_creacion: string;
  estado: ProductStatus;
}

/** Campos editables por el formulario; los ids y fechas los gestiona el backend. */
export interface ProductInput {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  estado: ProductStatus;
}

export interface ProductFilters {
  search?: string;
  estado?: ProductStatus | "TODOS";
  stock?: StockFilter;
}

export interface ProductService {
  list(filters?: ProductFilters): Promise<Product[]>;
  create(input: ProductInput): Promise<Product>;
  update(id: number, input: ProductInput): Promise<Product>;
  remove(id: number): Promise<void>;
  setStatus(id: number, estado: ProductStatus): Promise<Product>;
}
