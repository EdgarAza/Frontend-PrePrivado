import type {
  CreateProductInput,
  Product,
  ProductService,
  ProductStatus,
  UpdateProductInput,
} from "@/lib/types/product";
import { apiRequest } from "@/services/api/client";
import { getEndpoint } from "@/services/api/endpoints";

export const backendProductsService: ProductService = {
  list() {
    return apiRequest<Product[]>(getEndpoint("products.list"));
  },

  get(id: number) {
    return apiRequest<Product>(getEndpoint("products.get", { id }));
  },

  create(input: CreateProductInput) {
    return apiRequest<Product>(getEndpoint("products.create"), {
      method: "POST",
      body: input,
    });
  },

  update(id: number, input: UpdateProductInput) {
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
