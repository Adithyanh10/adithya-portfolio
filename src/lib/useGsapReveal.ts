"use client";

import { useEffect, type RefObject } from "react";

type RevealStyle =
  | "rise"
  | "clip"
  | "left"
  | "scale"
  | "story"
  | "band"
  | "orbit"
  | "unfold"
  | "frame"
  | "expose"
  | "split"
  | "sweep"
  | "portal"
  | "directionalCards";

const styles = {
  rise: { from: { autoAlpha: 0, y: 28 }, to: { autoAlpha: 1, y: 0 } },
  clip: { from: { clipPath: "inset(0 0 100% 0)", y: 16 }, to: { clipPath: "inset(0 0 0% 0)", y: 0 } },
  left: { from: { autoAlpha: 0, x: -34 }, to: { autoAlpha: 1, x: 0 } },
  scale: { from: { autoAlpha: 0, scale: 0.92 }, to: { autoAlpha: 1, scale: 1 } },
  story: { from: { autoAlpha: 0, y: 18, filter: "blur(8px)" }, to: { autoAlpha: 1, y: 0, filter: "blur(0px)" } },
  band: { from: { clipPath: "inset(100% 0 0 0)", y: 20 }, to: { clipPath: "inset(0 0 0% 0)", y: 0 } },
  orbit: { from: { autoAlpha: 0, x: 34, rotate: -4, scale: 0.94 }, to: { autoAlpha: 1, x: 0, rotate: 0, scale: 1 } },
  unfold: { from: { autoAlpha: 0, rotateX: 14, y: 18, transformOrigin: "top center" }, to: { autoAlpha: 1, rotateX: 0, y: 0 } },
  frame: { from: { autoAlpha: 0, scaleX: 0.35, scaleY: 0.94, transformOrigin: "left center" }, to: { autoAlpha: 1, scaleX: 1, scaleY: 1 } },
  expose: { from: { clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)", y: 10 }, to: { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", y: 0 } },
  split: { from: { clipPath: "inset(0 50% 0 50%)", x: 18 }, to: { clipPath: "inset(0 0 0 0)", x: 0 } },
  sweep: { from: { clipPath: "inset(0 100% 0 0)", x: 26 }, to: { clipPath: "inset(0 0 0 0)", x: 0 } },
  portal: { from: { clipPath: "circle(0% at 50% 50%)", scale: 0.96 }, to: { clipPath: "circle(75% at 50% 50%)", scale: 1 } },
} as const;

export function useGsapReveal(scope: RefObject<HTMLElement | null>, selector = ".gsap-reveal", style: RevealStyle = "rise") {
  useEffect(() => {
    const root = scope.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let context: { revert: () => void } | undefined;
    let loading = false;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting) || loading) return;
      loading = true;
      observer.disconnect();
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, triggerModule]) => {
        if (cancelled) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = triggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        context = gsap.context(() => {
          const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
          if (targets.length === 0) return;
          if (style === "directionalCards") {
            const directions = [
              { x: -48, y: 0 },
              { x: 48, y: 0 },
              { x: 0, y: -38 },
              { x: 0, y: 38 },
            ];
            targets.forEach((card, index) => {
              const content = Array.from(card.querySelectorAll<HTMLElement>(".about-card-content"));
              gsap.set(card, { autoAlpha: 0, ...directions[index % directions.length] });
              gsap.set(content, { autoAlpha: 0, y: 12 });
              const timeline = gsap.timeline({
                scrollTrigger: { trigger: card, start: "top 66.667%", toggleActions: "play none none reverse" },
              });
              timeline.to(card, { autoAlpha: 1, x: 0, y: 0, duration: 0.72, ease: "power3.out" });
              timeline.to(content, { autoAlpha: 1, y: 0, duration: 0.48, stagger: 0.06, ease: "power2.out" }, "-=0.32");
            });
            return;
          }
          targets.forEach((target) => {
            gsap.fromTo(target, styles[style].from, {
              ...styles[style].to,
              duration: style === "story" ? 0.9 : 0.7,
              ease: style === "scale" ? "back.out(1.4)" : "power3.out",
              immediateRender: false,
              scrollTrigger: { trigger: target, start: "top 66.667%", toggleActions: "play none none reverse" },
            });
          });
        }, root);
      }).catch((error: unknown) => {
        console.error("Section reveal animation failed to load", error);
      });
    }, { rootMargin: "0px", threshold: 0 });
    observer.observe(root);
    return () => { cancelled = true; observer.disconnect(); context?.revert(); };
  }, [scope, selector, style]);
}
