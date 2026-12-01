import { redirect } from "next/navigation";

// Esta ruta solo redirige; no produce una UI navegable que validar.
export const instant = false;

export default function Home() {
  redirect("/login");
}
