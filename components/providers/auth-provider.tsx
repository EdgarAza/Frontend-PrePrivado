"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { LoginInput, RegisterInput, User } from "@/lib/types/auth";
import { setAuthToken } from "@/services/api/client";
import { authService } from "@/services";

type AuthStatus = "authenticated" | "unauthenticated";

interface AuthContextValue {
  user: User | null;
  status: AuthStatus;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(
    async (input: LoginInput) => {
      const session = await authService.login(input);
      setAuthToken(session.accessToken);
      setUser(session.user);
      router.replace("/dashboard");
    },
    [router],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const session = await authService.register(input);
      setAuthToken(session.accessToken);
      setUser(session.user);
      router.replace("/dashboard");
    },
    [router],
  );

  const logout = useCallback(() => {
    setAuthToken(null);
    setUser(null);
    router.replace("/login");
  }, [router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status: user ? "authenticated" : "unauthenticated",
      login,
      register,
      logout,
    }),
    [login, logout, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }

  return context;
}
