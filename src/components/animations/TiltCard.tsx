"use client";

import type { PointerEvent, ReactNode } from "react";
import type { HTMLMotionProps } from "framer-motion";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type TiltCardProps = Omit<HTMLMotionProps<"div">, "style" | "onPointerMove" | "onPointerLeave"> & {
  children: ReactNode;
};

export function TiltCard({ children, className, ...props }: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.5 });
  const rotateY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.5 });
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientY - rect.top) / rect.height - 0.5) * -3.5);
    y.set(((event.clientX - rect.left) / rect.width - 0.5) * 3.5);
  };
  const reset = () => { x.set(0); y.set(0); };
  return <motion.div {...props} onPointerMove={move} onPointerLeave={reset} style={{ rotateX, rotateY, transformPerspective: 1000 }} className={cn("h-full", className)}>{children}</motion.div>;
}
