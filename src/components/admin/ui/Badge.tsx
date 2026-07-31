import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "pending" | "confirmed" | "cancelled" | "completed" | "default";
  className?: string;
}

const variants = {
  pending: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",
  confirmed: "bg-sky-50 text-sky-700 ring-1 ring-sky-100",
  cancelled: "bg-red-50 text-red-600 ring-1 ring-red-100",
  completed: "bg-teal-50 text-teal-700 ring-1 ring-teal-100",
  default: "bg-slate-100 text-slate-600 ring-1 ring-slate-100",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize font-body",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
