"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, ExternalLink, Menu, Bell } from "lucide-react";
import { useAdminLayout } from "./AdminLayoutContext";

const routeLabels: Record<string, string> = {
  admin: "Dashboard",
  appointments: "Appointments",
  doctors: "Doctors",
  testimonials: "Testimonials",
  settings: "Settings",
};

interface AdminHeaderProps {
  userName?: string;
}

export function AdminHeader({ userName = "Admin" }: AdminHeaderProps) {
  const pathname = usePathname();
  const { toggleMobile } = useAdminLayout();
  const segments = pathname.split("/").filter(Boolean);

  const crumbs = segments.map((seg, i) => ({
    label: routeLabels[seg] ?? seg,
    href: "/" + segments.slice(0, i + 1).join("/"),
    isLast: i === segments.length - 1,
  }));

  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="flex h-[4.25rem] items-center justify-between gap-4 px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={toggleMobile}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-primary/30 hover:text-primary lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <nav className="hidden items-center gap-1 text-sm font-body sm:flex">
            {crumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-300" />}
                {crumb.isLast ? (
                  <span className="font-medium text-slate-700">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="text-slate-400 hover:text-primary transition-colors">
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>

          <h1 className="truncate font-heading text-base font-bold text-slate-900 sm:hidden">
            {crumbs[crumbs.length - 1]?.label ?? "Admin"}
          </h1>
        </div>

        <div className="flex flex-shrink-0 items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-body text-slate-500 transition-colors hover:border-primary/30 hover:text-primary md:inline-flex"
          >
            View Website
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition-colors hover:border-primary/30 hover:text-primary"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
          </button>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary text-xs font-bold font-heading text-white shadow-sm shadow-primary/20">
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
}
