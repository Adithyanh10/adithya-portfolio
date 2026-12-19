import type { HTMLAttributes } from "react";
import type { ProjectStatus } from "@/types";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "status" | "tech";
  status?: ProjectStatus;
};

export function Badge({ variant = "default", status, className, children, ...props }: BadgeProps) {
  const colors = status === "Ongoing"
    ? "border-amber-400/30 bg-amber-400/10 text-amber-200"
    : status === "Experimental"
      ? "border-violet-400/30 bg-violet-400/10 text-violet-200"
      : status === "Completed"
        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
        : "border-white/15 bg-white/5 text-neutral-300";

  return <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs", variant === "tech" && "border-white/10 bg-white/[0.03] text-neutral-400", (variant === "status" || status) && colors, className)} {...props}>{children}</span>;
}
