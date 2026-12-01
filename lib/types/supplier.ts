export const SUPPLIER_STATUSES = ["ACTIVO", "INACTIVO"] as const;

export type SupplierStatus = (typeof SUPPLIER_STATUSES)[number];

/** Refleja la tabla `proveedores` de MySQL. */
export interface Supplier {
  id_proveedor: number;
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
  estado: SupplierStatus;
}

export interface CreateSupplierInput {
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
  estado: SupplierStatus;
}

export interface UpdateSupplierInput {
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
}

export interface SupplierFormInput {
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
}

export interface SupplierService {
  list(): Promise<Supplier[]>;
  get(id: number): Promise<Supplier>;
  create(input: CreateSupplierInput): Promise<Supplier>;
  update(id: number, input: UpdateSupplierInput): Promise<Supplier>;
  remove(id: number): Promise<void>;
  setStatus(id: number, estado: SupplierStatus): Promise<Supplier>;
}
