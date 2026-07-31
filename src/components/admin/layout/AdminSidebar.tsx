"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck,
  Stethoscope,
  MessageSquareQuote,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdminLayout } from "./AdminLayoutContext";

const mainNavItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/admin/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
];

const systemNavItems = [
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

interface AdminSidebarProps {
  userName?: string;
  userEmail?: string;
}

function SidebarContent({
  collapsed,
  userName,
  userEmail,
  onNavigate,
  onLogout,
  onToggleCollapse,
  showCollapseButton,
}: {
  collapsed: boolean;
  userName: string;
  userEmail?: string;
  onNavigate?: () => void;
  onLogout: () => void;
  onToggleCollapse?: () => void;
  showCollapseButton?: boolean;
}) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  const renderNavGroup = (items: typeof mainNavItems, label: string) => (
    <>
      {!collapsed && (
        <p className="mb-2 mt-4 px-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500 font-body first:mt-0">
          {label}
        </p>
      )}
      <div className="space-y-0.5 px-3">
        {items.map((item) => {
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 font-body",
                collapsed && "justify-center px-2",
                active
                  ? "bg-gradient-to-r from-primary/15 to-accent/10 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon
                className={cn(
                  "h-[18px] w-[18px] flex-shrink-0",
                  active ? "text-primary-light" : "text-slate-500"
                )}
              />
              {!collapsed && (
                <span className={cn("text-sm font-medium", active && "text-white")}>
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </>
  );

  return (
    <>
      <div className={cn("border-b border-white/8 px-5 py-5", collapsed && "px-3 py-4")}>
        <Link href="/admin" onClick={onNavigate} className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl gradient-primary shadow-md shadow-primary/25">
            <span className="text-lg">🦷</span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-heading text-base font-bold text-white truncate">LuxeDental</p>
              <p className="text-[11px] font-body text-slate-500">Admin Panel</p>
            </div>
          )}
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto admin-sidebar-scroll py-2">
        {renderNavGroup(mainNavItems, "Main Menu")}
        {renderNavGroup(systemNavItems, "System")}
      </nav>

      <div className="border-t border-white/8 p-3 space-y-1">
        {!collapsed && (
          <div className="mb-2 rounded-xl bg-white/5 px-4 py-3">
            <p className="truncate text-sm font-semibold font-heading text-white">{userName}</p>
            <p className="truncate text-xs font-body text-slate-500">
              {userEmail ?? "Administrator"}
            </p>
          </div>
        )}
        <button
          onClick={onLogout}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-200 font-body",
            collapsed && "justify-center"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="h-[18px] w-[18px] flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
        {showCollapseButton && onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex w-full items-center justify-center rounded-xl py-2 text-slate-600 transition-colors hover:bg-white/5 hover:text-slate-400"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>
    </>
  );
}

export function AdminSidebar({ userName = "Admin", userEmail }: AdminSidebarProps) {
  const router = useRouter();
  const { collapsed, toggleCollapsed, mobileOpen, setMobileOpen, sidebarWidth } =
    useAdminLayout();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const closeMobile = () => setMobileOpen(false);

  const sidebarShell = "flex flex-col gradient-dark text-white border-r border-white/8";

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={closeMobile}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          sidebarShell,
          "fixed inset-y-0 left-0 z-50 w-[260px] transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <button
          onClick={closeMobile}
          className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-slate-400 hover:text-white"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
        <SidebarContent
          collapsed={false}
          userName={userName}
          userEmail={userEmail}
          onNavigate={closeMobile}
          onLogout={handleLogout}
        />
      </aside>

      <aside
        style={{ width: sidebarWidth }}
        className="hidden lg:block flex-shrink-0 transition-[width] duration-300"
        aria-hidden
      />

      <aside
        style={{ width: sidebarWidth }}
        className={cn(sidebarShell, "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex transition-[width] duration-300")}
      >
        <SidebarContent
          collapsed={collapsed}
          userName={userName}
          userEmail={userEmail}
          onLogout={handleLogout}
          onToggleCollapse={toggleCollapsed}
          showCollapseButton
        />
      </aside>
    </>
  );
}
