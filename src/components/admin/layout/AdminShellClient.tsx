"use client";

import { AdminLayoutProvider } from "./AdminLayoutContext";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

interface AdminShellClientProps {
  children: React.ReactNode;
  userName?: string;
  userEmail?: string;
}

export function AdminShellClient({
  children,
  userName = "Admin",
  userEmail,
}: AdminShellClientProps) {
  return (
    <AdminLayoutProvider>
      <div className="admin-shell min-h-screen bg-[#F4F7FB]">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-primary/[0.04] blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-accent/[0.03] blur-3xl" />
        </div>

        <div className="relative flex min-h-screen">
          <AdminSidebar userName={userName} userEmail={userEmail} />

          <div className="admin-main flex min-w-0 flex-1 flex-col">
            <AdminHeader userName={userName} />
            <main className="admin-content flex-1 px-6 py-8 lg:px-8 lg:py-10">
              <div className="mx-auto w-full max-w-[1400px]">{children}</div>
            </main>
          </div>
        </div>
      </div>
    </AdminLayoutProvider>
  );
}
