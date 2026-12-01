import { LOCALE, LOW_STOCK_THRESHOLD } from "@/lib/constants";
import type {
  Product,
  ProductFilters,
  ProductInput,
  ProductService,
} from "@/lib/types/product";
import { delay } from "@/services/api/delay";
import { ApiError } from "@/services/api/errors";

/** Datos temporales SOLO para demostración. Se eliminan al conectar el backend. */
const seedProducts: Product[] = [
  {
    id_producto: 1,
    nombre: 'Laptop Pro 15"',
    descripcion: "Estación de trabajo para desarrollo y diseño.",
    precio: 1299.99,
    stock: 8,
    fecha_creacion: "2026-01-15T09:30:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 2,
    nombre: 'Monitor UltraWide 34"',
    descripcion: "Pantalla panorámica para espacios de trabajo amplios.",
    precio: 549.5,
    stock: 15,
    fecha_creacion: "2026-01-18T11:10:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 3,
    nombre: "Teclado Mecánico RGB",
    descripcion: "Teclado con interruptores mecánicos y retroiluminación.",
    precio: 89.9,
    stock: 42,
    fecha_creacion: "2026-01-22T16:45:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 4,
    nombre: "Mouse Inalámbrico",
    descripcion: "Ratón ergonómico con conexión inalámbrica.",
    precio: 29.5,
    stock: 0,
    fecha_creacion: "2026-02-01T10:00:00.000Z",
    estado: "INACTIVO",
  },
  {
    id_producto: 5,
    nombre: "Silla Ergonómica",
    descripcion: "Silla de oficina con soporte lumbar ajustable.",
    precio: 219,
    stock: 6,
    fecha_creacion: "2026-02-04T13:20:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 6,
    nombre: "Escritorio Ajustable",
    descripcion: "Mesa de altura regulable para trabajo de pie o sentado.",
    precio: 389.99,
    stock: 3,
    fecha_creacion: "2026-02-08T08:15:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 7,
    nombre: "Notebook Térmica 14",
    descripcion: "Cuaderno de papel térmico para registro rápido.",
    precio: 14,
    stock: 120,
    fecha_creacion: "2026-02-11T12:05:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 8,
    nombre: "Hub USB-C 8 en 1",
    descripcion: "Concentrador de puertos para laptops modernas.",
    precio: 45.8,
    stock: 24,
    fecha_creacion: "2026-02-14T17:40:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 9,
    nombre: "Lámpara de Escritorio",
    descripcion: "Iluminación LED con brazo articulado.",
    precio: 34.9,
    stock: 9,
    fecha_creacion: "2026-02-19T09:55:00.000Z",
    estado: "INACTIVO",
  },
  {
    id_producto: 10,
    nombre: "Disco SSD 1 TB",
    descripcion: "Almacenamiento sólido de alta velocidad.",
    precio: 109,
    stock: 18,
    fecha_creacion: "2026-02-23T14:30:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 11,
    nombre: "Audífonos Noise Cancelling",
    descripcion: "Cancelación activa de ruido para concentración.",
    precio: 159.99,
    stock: 2,
    fecha_creacion: "2026-02-27T10:25:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 12,
    nombre: 'Tablet 11"',
    descripcion: "Tablet para notas y presentaciones.",
    precio: 429,
    stock: 0,
    fecha_creacion: "2026-03-02T15:00:00.000Z",
    estado: "INACTIVO",
  },
  {
    id_producto: 13,
    nombre: "Impresora Láser",
    descripcion: "Impresora monocroma para oficina.",
    precio: 299,
    stock: 7,
    fecha_creacion: "2026-03-06T08:45:00.000Z",
    estado: "ACTIVO",
  },
  {
    id_producto: 14,
    nombre: "Soporte para Monitor",
    descripcion: "Brazo articulado para pantallas de hasta 32 pulgadas.",
    precio: 59,
    stock: 31,
    fecha_creacion: "2026-03-10T18:10:00.000Z",
    estado: "ACTIVO",
  },
];

let products: Product[] = seedProducts.map((product) => ({ ...product }));

function clone(product: Product): Product {
  return { ...product };
}

function findProduct(id: number): Product {
  const product = products.find((item) => item.id_producto === id);

  if (!product) {
    throw new ApiError("No se encontró el producto solicitado.", 404);
  }

  return product;
}

function matchesStockFilter(product: Product, filter: ProductFilters["stock"]): boolean {
  if (!filter || filter === "TODOS") return true;

  if (filter === "AGOTADO") return product.stock === 0;
  if (filter === "BAJO") {
    return product.stock > 0 && product.stock < LOW_STOCK_THRESHOLD;
  }

  return product.stock >= LOW_STOCK_THRESHOLD;
}

export const mockProductsService: ProductService = {
  async list(filters) {
    await delay(350);

    const search = filters?.search?.trim().toLocaleLowerCase(LOCALE);

    return products
      .filter((product) => {
        if (
          filters?.estado &&
          filters.estado !== "TODOS" &&
          product.estado !== filters.estado
        ) {
          return false;
        }

        if (!matchesStockFilter(product, filters?.stock)) {
          return false;
        }

        if (search) {
          const haystack = `${product.nombre} ${product.descripcion}`;
          if (!haystack.toLocaleLowerCase(LOCALE).includes(search)) {
            return false;
          }
        }

        return true;
      })
      .sort(
        (a, b) =>
          new Date(b.fecha_creacion).getTime() -
          new Date(a.fecha_creacion).getTime(),
      )
      .map(clone);
  },

  async create(input: ProductInput) {
    await delay(400);

    const nextId =
      products.reduce((max, product) => Math.max(max, product.id_producto), 0) + 1;

    const created: Product = {
      id_producto: nextId,
      ...input,
      nombre: input.nombre.trim(),
      descripcion: input.descripcion.trim(),
      fecha_creacion: new Date().toISOString(),
    };

    products = [created, ...products];
    return clone(created);
  },

  async update(id: number, input: ProductInput) {
    await delay(400);

    const existing = findProduct(id);
    const updated: Product = {
      ...existing,
      ...input,
      nombre: input.nombre.trim(),
      descripcion: input.descripcion.trim(),
    };

    products = products.map((product) =>
      product.id_producto === id ? updated : product,
    );

    return clone(updated);
  },

  async remove(id: number) {
    await delay(350);

    findProduct(id);
    products = products.filter((product) => product.id_producto !== id);
  },

  async setStatus(id, estado) {
    await delay(250);

    const existing = findProduct(id);
    const updated: Product = { ...existing, estado };

    products = products.map((product) =>
      product.id_producto === id ? updated : product,
    );

    return clone(updated);
  },
};
