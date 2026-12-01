import type {
  CreateSupplierInput,
  Supplier,
  SupplierService,
  SupplierStatus,
  UpdateSupplierInput,
} from "@/lib/types/supplier";
import { apiRequest } from "@/services/api/client";
import { getEndpoint } from "@/services/api/endpoints";

export const backendSuppliersService: SupplierService = {
  list() {
    return apiRequest<Supplier[]>(getEndpoint("suppliers.list"));
  },

  get(id: number) {
    return apiRequest<Supplier>(getEndpoint("suppliers.get", { id }));
  },

  create(input: CreateSupplierInput) {
    return apiRequest<Supplier>(getEndpoint("suppliers.create"), {
      method: "POST",
      body: input,
    });
  },

  update(id: number, input: UpdateSupplierInput) {
    return apiRequest<Supplier>(getEndpoint("suppliers.update", { id }), {
      method: "PATCH",
      body: input,
    });
  },

  async remove(id: number): Promise<void> {
    await apiRequest<void>(getEndpoint("suppliers.delete", { id }), {
      method: "DELETE",
    });
  },

  setStatus(id: number, estado: SupplierStatus) {
    return apiRequest<Supplier>(getEndpoint("suppliers.status", { id }), {
      method: "PATCH",
      body: { estado },
    });
  },
};
