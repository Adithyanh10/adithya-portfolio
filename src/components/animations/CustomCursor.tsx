"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 320, damping: 38, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 320, damping: 38, mass: 0.35 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (reduceMotion || !media.matches) return;
    setEnabled(true);
    let frame = 0;
    let pointX = -100;
    let pointY = -100;
    const onMove = (event: PointerEvent) => {
      pointX = event.clientX;
      pointY = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        x.set(pointX);
        y.set(pointY);
        frame = 0;
      });
    };
    const onOver = (event: PointerEvent) => setActive(Boolean((event.target as Element | null)?.closest("a,button,[data-cursor='interactive']")));
    const onLeave = () => setActive(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerout", onLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerout", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduceMotion, x, y]);

  if (!enabled) return null;
  return <motion.div aria-hidden="true" className="cursor-halo pointer-events-none fixed left-0 top-0 z-[100] hidden md:block" style={{ x: springX, y: springY }}>
    <motion.div animate={{ width: active ? 42 : 24, height: active ? 42 : 24, opacity: active ? 0.72 : 0.4 }} transition={{ type: "spring", stiffness: 260, damping: 34 }} className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-flame/70 bg-flame/10" />
    <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun" />
  </motion.div>;
}
