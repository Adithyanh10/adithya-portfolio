"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const previousPath = useRef(pathname);
  const transitionIndex = useRef(0);
  const [routeTransition, setRouteTransition] = useState(0);
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: "auto" });
      previousPath.current = pathname;
      transitionIndex.current = (transitionIndex.current + 1) % 4;
      setRouteTransition(transitionIndex.current);
      setHasNavigated(true);
    }

    const hash = window.location.hash;
    if (hash) {
      const sectionId = decodeURIComponent(hash.slice(1));
      let frame = 0;
      const scrollToSection = () => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "auto", block: "start" });
          return;
        }
        frame = window.requestAnimationFrame(scrollToSection);
      };
      frame = window.requestAnimationFrame(scrollToSection);
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  if (reduceMotion) {
    return <>{children}</>;
  }

  if (!hasNavigated) {
    return <>{children}</>;
  }

  const transitions = [
    {
      initial: { clipPath: "inset(0 100% 0 0)", x: 18 },
      animate: { clipPath: "inset(0 0 0 0)", x: 0 },
    },
    {
      initial: { clipPath: "inset(0 0 0 100%)", x: -18 },
      animate: { clipPath: "inset(0 0 0 0)", x: 0 },
    },
    {
      initial: { clipPath: "inset(100% 0 0 0)", y: 24 },
      animate: { clipPath: "inset(0 0 0 0)", y: 0 },
    },
    {
      initial: { clipPath: "inset(0 50% 0 50%)", scale: 0.98 },
      animate: { clipPath: "inset(0 0 0 0)", scale: 1 },
    },
  ];
  const transition = transitions[routeTransition];

  return (
    <motion.div
      key={pathname}
      initial={transition.initial}
      animate={transition.animate}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
