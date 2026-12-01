import type { ReactNode } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { GuestOnly } from "@/components/auth/guest-only";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <GuestOnly>
      <AuthShell>{children}</AuthShell>
    </GuestOnly>
  );
}
