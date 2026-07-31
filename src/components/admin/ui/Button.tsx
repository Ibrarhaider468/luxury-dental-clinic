"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger" | "icon";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold font-body transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" &&
          "gradient-primary text-white shadow-sm shadow-primary/20 magnetic-btn hover:shadow-md hover:shadow-primary/30 hover:brightness-105 active:scale-[0.98]",
        variant === "ghost" &&
          "border border-slate-200 bg-white text-slate-600 hover:border-primary/25 hover:bg-sky-50/50 hover:text-primary",
        variant === "danger" &&
          "border border-red-100 bg-red-50 text-red-600 hover:bg-red-100",
        variant === "icon" &&
          "rounded-xl border border-slate-200 bg-white p-2.5 text-slate-400 hover:border-primary/25 hover:bg-sky-50/50 hover:text-primary hover:scale-105 active:scale-95",
        size === "sm" && variant !== "icon" && "px-4 py-2 text-xs",
        size === "md" && variant !== "icon" && "px-5 py-2.5 text-sm",
        size === "lg" && variant !== "icon" && "px-6 py-3 text-sm",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
