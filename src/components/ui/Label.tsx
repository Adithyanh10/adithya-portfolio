import type { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & { required?: boolean; children: ReactNode };

export function Label({ required, className, children, ...props }: LabelProps) {
  return <label className={cn("mb-2 block text-sm font-medium text-neutral-200", className)} {...props}>{children}{required && <span aria-hidden="true" className="ml-1 text-electric">*</span>}</label>;
}
