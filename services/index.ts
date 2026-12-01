import type { AuthService } from "@/lib/types/auth";
import type { ProductService } from "@/lib/types/product";
import { isApiConfigured, isDemoMode } from "./api/config";
import { backendAuthService } from "./auth/backend-auth.service";
import { mockAuthService } from "./auth/mock-auth.service";
import { backendProductsService } from "./products/backend-products.service";
import { mockProductsService } from "./products/mock-products.service";

/**
 * Punto único de selección entre mocks de demostración y el backend real.
 * La decisión depende únicamente de NEXT_PUBLIC_API_URL.
 */
export const authService: AuthService = isApiConfigured
  ? backendAuthService
  : mockAuthService;

export const productsService: ProductService = isApiConfigured
  ? backendProductsService
  : mockProductsService;

export { isApiConfigured, isDemoMode };
