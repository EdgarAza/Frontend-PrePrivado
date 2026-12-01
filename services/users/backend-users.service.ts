import type {
  CreateUserInput,
  UpdateUserInput,
  User,
  UserService,
  UserStatus,
} from "@/lib/types/user";
import { apiRequest } from "@/services/api/client";
import { getEndpoint } from "@/services/api/endpoints";

export const backendUsersService: UserService = {
  list() {
    return apiRequest<User[]>(getEndpoint("users.list"));
  },

  create(input: CreateUserInput) {
    return apiRequest<User>(getEndpoint("users.create"), {
      method: "POST",
      body: input,
    });
  },

  update(id: number, input: UpdateUserInput) {
    return apiRequest<User>(getEndpoint("users.update", { id }), {
      method: "PATCH",
      body: input,
    });
  },

  async remove(id: number): Promise<void> {
    await apiRequest<void>(getEndpoint("users.delete", { id }), {
      method: "DELETE",
    });
  },

  setStatus(id: number, estado: UserStatus) {
    return apiRequest<User>(getEndpoint("users.status", { id }), {
      method: "PATCH",
      body: { estado },
    });
  },
};
