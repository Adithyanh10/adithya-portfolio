"use client";

import type { RefObject } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

export function TimelineProgress({ target, className }: { target: RefObject<HTMLElement | null>; className?: string }) {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start 75%", "end 35%"] });
  return <motion.span aria-hidden="true" className={cn("pointer-events-none block origin-top bg-flame shadow-[0_0_12px_rgba(255,37,37,.45)]", className)} style={{ scaleY: reducedMotion ? 1 : scrollYProgress }} />;
}
