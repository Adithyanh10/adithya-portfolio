import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SharedProps = { variant?: "primary" | "secondary" | "outline"; size?: "sm" | "md" | "lg"; icon?: ReactNode; className?: string; children: ReactNode };
type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkButtonProps = SharedProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

const styles = {
  base: "inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:pointer-events-none disabled:opacity-50",
  variant: {
    primary: "bg-electric text-black motion-safe:hover:-translate-y-0.5 hover:shadow-glow",
    secondary: "bg-white text-black motion-safe:hover:-translate-y-0.5 hover:bg-neutral-200",
    outline: "border border-white/20 text-sun hover:border-electric hover:bg-electric hover:text-black",
  },
  size: { sm: "px-4 py-2 text-sm", md: "px-6 py-3 text-sm", lg: "px-8 py-4 text-base" },
};

export function Button({ variant = "primary", size = "md", icon, className, children, ...props }: ButtonProps) {
  return <button className={cn(styles.base, styles.variant[variant], styles.size[size], className)} {...props}>{children}{icon}</button>;
}

export function ButtonLink({ href, variant = "primary", size = "md", icon, className, children, ...props }: LinkButtonProps) {
  return <Link href={href} className={cn(styles.base, styles.variant[variant], styles.size[size], className)} {...props}>{children}{icon}</Link>;
}
