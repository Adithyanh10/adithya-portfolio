"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function TextReveal({ text, className = "", by = "character" }: { text: string; className?: string; by?: "word" | "character" }) {
  const reduceMotion = useReducedMotion();
  const revealRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (reduceMotion) {
      setVisible(true);
      return;
    }
    const target = revealRef.current;
    if (!target) return;
    let observer: IntersectionObserver | undefined;
    const observeAtViewportLine = () => {
      observer?.disconnect();
      const bottomMargin = Math.ceil(window.innerHeight / 3);
      observer = new IntersectionObserver((entries) => {
        setVisible(entries.some((entry) => entry.isIntersecting));
      }, { rootMargin: `0px 0px -${bottomMargin}px 0px`, threshold: 0 });
      observer.observe(target);
    };
    observeAtViewportLine();
    window.addEventListener("resize", observeAtViewportLine);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeAtViewportLine);
    };
  }, [reduceMotion]);
  if (reduceMotion) return <span className={className}>{text}</span>;
  const pieces =
    by === "word"
      ? text.split(/\s+/).filter(Boolean)
      : Array.from(text);
  return <span ref={revealRef} className={className}><span className="sr-only">{text}</span><motion.span aria-hidden="true" className="inline-block" initial="hidden" animate={visible ? "visible" : "hidden"} variants={{ visible: { transition: { staggerChildren: by === "word" ? 0.065 : 0.035 } } }}>
    {pieces.map((piece, index) => (
      <motion.span
        key={`${piece}-${index}`}
        className={
          by === "word" && index < pieces.length - 1
            ? "inline-block mr-[0.28em]"
            : "inline-block"
        }
        variants={{
          hidden: { opacity: 0, y: 22, filter: "blur(5px)" },
          visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        {piece}
      </motion.span>
    ))}
  </motion.span></span>;
}
