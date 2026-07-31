"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Shared admin card shell — consistent radius, shadow, padding */
export const adminCardClass =
  "rounded-2xl border border-slate-100 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_16px_rgba(15,23,42,0.04)]";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = false,
  padding = true,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        adminCardClass,
        "relative overflow-hidden",
        padding && "p-6",
        hover && "transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(14,165,233,0.08)]",
        className
      )}
    >
      {children}
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  accent?: "primary" | "accent" | "sky" | "teal";
  index?: number;
}

const iconBoxStyles = {
  primary: "bg-sky-50 text-primary",
  accent: "bg-teal-50 text-accent",
  sky: "bg-sky-50 text-primary",
  teal: "bg-teal-50 text-accent",
};

export function StatCard({
  title,
  value,
  icon,
  trend,
  trendUp = true,
  accent = "primary",
  index = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      className={cn(adminCardClass, "p-6")}
    >
      <div
        className={cn(
          "mb-5 flex h-11 w-11 items-center justify-center rounded-xl",
          iconBoxStyles[accent]
        )}
      >
        {icon}
      </div>

      <p className="text-sm font-medium font-body text-slate-500">{title}</p>
      <p className="mt-1 font-heading text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>

      {trend && (
        <p className="mt-3 flex items-center gap-1.5 text-xs font-body">
          <span className={cn("font-semibold", trendUp ? "text-emerald-600" : "text-slate-400")}>
            {trendUp ? "↑" : "—"}
          </span>
          <span className="text-slate-400">{trend}</span>
        </p>
      )}
    </motion.div>
  );
}

interface QuickActionProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  index?: number;
}

export function QuickAction({ href, icon, label, index = 0 }: QuickActionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.2 + index * 0.05 }}
    >
      <Link
        href={href}
        className={cn(
          adminCardClass,
          "flex flex-col items-center justify-center gap-2.5 p-5 text-center",
          "transition-all duration-300 hover:border-primary/20 hover:shadow-[0_8px_24px_rgba(14,165,233,0.1)] hover:-translate-y-0.5"
        )}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary">
          {icon}
        </span>
        <span className="text-xs font-semibold font-body text-slate-600">{label}</span>
      </Link>
    </motion.div>
  );
}
