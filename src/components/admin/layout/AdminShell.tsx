import { getSessionUser } from "@/lib/auth/session";
import { AdminShellClient } from "./AdminShellClient";

export async function AdminShell({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();

  return (
    <AdminShellClient userName={user?.name} userEmail={user?.email}>
      {children}
    </AdminShellClient>
  );
}
