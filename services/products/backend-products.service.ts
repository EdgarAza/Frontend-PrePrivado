import type {
  Product,
  ProductFilters,
  ProductInput,
  ProductService,
  ProductStatus,
} from "@/lib/types/product";
import type { QueryValue } from "@/lib/types/api";
import { apiRequest } from "@/services/api/client";
import { getEndpoint } from "@/services/api/endpoints";

function toQuery(filters?: ProductFilters): Record<string, QueryValue> {
  const query: Record<string, QueryValue> = {};

  if (filters?.search?.trim()) query.search = filters.search.trim();
  if (filters?.estado && filters.estado !== "TODOS") {
    query.estado = filters.estado;
  }
  if (filters?.stock && filters.stock !== "TODOS") {
    query.stock = filters.stock;
  }

  return query;
}

export const backendProductsService: ProductService = {
  list(filters) {
    return apiRequest<Product[]>(getEndpoint("products.list"), {
      query: toQuery(filters),
    });
  },

  create(input: ProductInput) {
    return apiRequest<Product>(getEndpoint("products.create"), {
      method: "POST",
      body: input,
    });
  },

  update(id: number, input: ProductInput) {
    return apiRequest<Product>(getEndpoint("products.update", { id }), {
      method: "PATCH",
      body: input,
    });
  },

  async remove(id: number): Promise<void> {
    await apiRequest<void>(getEndpoint("products.delete", { id }), {
      method: "DELETE",
    });
  },

  setStatus(id: number, estado: ProductStatus) {
    return apiRequest<Product>(getEndpoint("products.status", { id }), {
      method: "PATCH",
      body: { estado },
    });
  },
};
