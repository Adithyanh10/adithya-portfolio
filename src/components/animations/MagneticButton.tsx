"use client";

import type { ReactNode, PointerEvent } from "react";
import { useMotionValue, useReducedMotion, useSpring, motion } from "framer-motion";

export function MagneticButton({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  const move = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.12);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.12);
  };
  const reset = () => { x.set(0); y.set(0); };

  return <motion.span className="inline-flex" style={{ x: springX, y: springY }} onPointerMove={move} onPointerLeave={reset} data-cursor="interactive">{children}</motion.span>;
}
