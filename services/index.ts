import type { AuthService } from "@/lib/types/auth";
import type { ProductService } from "@/lib/types/product";
import type { SupplierService } from "@/lib/types/supplier";
import type { UserService } from "@/lib/types/user";
import { backendAuthService } from "./auth/backend-auth.service";
import { backendProductsService } from "./products/backend-products.service";
import { backendSuppliersService } from "./suppliers/backend-suppliers.service";
import { backendUsersService } from "./users/backend-users.service";

export const authService: AuthService = backendAuthService;

export const usersService: UserService = backendUsersService;

export const productsService: ProductService = backendProductsService;

export const suppliersService: SupplierService = backendSuppliersService;
