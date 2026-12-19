import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  hoverable?: boolean;
  glowOnHover?: boolean;
};

export function Card({ hoverable = false, glowOnHover = false, className, ...props }: CardProps) {
  return <div className={cn("rounded-3xl border border-white/10 bg-charcoal p-6", hoverable && "transition duration-300 motion-safe:hover:-translate-y-1", glowOnHover && "hover:border-electric/40 motion-safe:hover:shadow-glow", className)} {...props} />;
}
