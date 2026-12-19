"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useReducedMotion, motion } from "framer-motion";

export function ParallaxElements() {
  const reduceMotion = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const x1 = useMotionValue(0), y1 = useMotionValue(0);
  const x2 = useMotionValue(0), y2 = useMotionValue(0);
  const x3 = useMotionValue(0), y3 = useMotionValue(0);
  useEffect(() => {
    const element = root.current;
    if (!element || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const setPosition = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
        x1.set(0); y1.set(0); x2.set(0); y2.set(0); x3.set(0); y3.set(0);
        return;
      }
      const dx = (event.clientX - bounds.left) / bounds.width - 0.5;
      const dy = (event.clientY - bounds.top) / bounds.height - 0.5;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        x1.set(dx * -10); y1.set(dy * -10);
        x2.set(dx * 18); y2.set(dy * 18);
        x3.set(dx * -28); y3.set(dy * -28);
        frame = 0;
      });
    };
    window.addEventListener("pointermove", setPosition, { passive: true });
    return () => { window.removeEventListener("pointermove", setPosition); if (frame) cancelAnimationFrame(frame); };
  }, [reduceMotion, x1, x2, x3, y1, y2, y3]);

  return <div ref={root} aria-hidden="true" className="hero-grid film-grain pointer-events-none absolute inset-0 overflow-hidden">
    <motion.div style={{ x: x1, y: y1 }} className="absolute left-[7%] top-[18%] h-56 w-56 rounded-full border border-flame/20" />
    <motion.div style={{ x: x2, y: y2 }} className="absolute right-[8%] top-[17%] h-3 w-3 rotate-45 border border-sun/70 bg-sun/10" />
    <motion.div style={{ x: x3, y: y3 }} className="absolute bottom-[12%] right-[31%] h-48 w-48 rounded-full border border-white/10" />
    <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 1200 800" preserveAspectRatio="none">
      <path d="M-40 640 C240 500 360 760 640 620 S1000 460 1240 600" fill="none" stroke="url(#trail)" strokeWidth="1" />
      <defs><linearGradient id="trail"><stop stopColor="#8b0000" stopOpacity="0"/><stop offset=".53" stopColor="#ff2525" stopOpacity=".72"/><stop offset="1" stopColor="#fff0a6" stopOpacity="0"/></linearGradient></defs>
    </svg>
  </div>;
}
