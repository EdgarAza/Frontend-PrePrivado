export const PRODUCT_STATUSES = ["ACTIVO", "INACTIVO"] as const;

export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

/** Refleja la tabla `productos` de MySQL, incluido su proveedor. */
export interface Product {
  id_producto: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  fecha_creacion: string | null;
  estado: ProductStatus;
  id_proveedor: number | null;
  proveedor_nombre: string | null;
}

export interface CreateProductInput {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  estado: ProductStatus;
  id_proveedor: number | null;
}

export interface UpdateProductInput {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  id_proveedor: number | null;
}

/** Valores del formulario; precio y existencias se editan como texto. */
export interface ProductFormInput {
  nombre: string;
  descripcion: string;
  precio: string;
  stock: string;
  estado: ProductStatus;
  id_proveedor: string;
}

export interface ProductService {
  list(): Promise<Product[]>;
  get(id: number): Promise<Product>;
  create(input: CreateProductInput): Promise<Product>;
  update(id: number, input: UpdateProductInput): Promise<Product>;
  remove(id: number): Promise<void>;
  setStatus(id: number, estado: ProductStatus): Promise<Product>;
}
