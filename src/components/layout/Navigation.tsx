"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { usePathname, useRouter } from "next/navigation";

const links = [
  ["Hero", "hero"], ["About", "about"], ["Education", "education"], ["Skills", "skills"],
  ["Projects", "projects"], ["Experience", "experience"], ["Achievements", "achievements"],
  ["Certifications", "certifications"], ["GitHub", "github"], ["Resume", "resume"], ["Contact", "contact"],
] as const;

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 80],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.78)"]
  );

  useEffect(() => {
    if (pathname !== "/") {
      setActive("hero");
      return;
    }

    const updateActiveSection = () => {
      let current = "hero";
      for (const [, id] of links) {
        const section = document.getElementById(id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) current = id;
      }
      setActive(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    const timer = window.setTimeout(updateActiveSection, 500);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const focusable = () => drawer.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [];
    focusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
      if (event.key === "Tab") {
        const nodes = focusable();
        if (!nodes.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.removeEventListener("keydown", onKeyDown); previous?.focus(); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = () => setOpen(false);
  const navigateTo = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    const wasOpen = open;
    close();
    event.preventDefault();
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const section = document.getElementById(id);
    if (!section) return;
    window.history.replaceState(null, "", `/#${id}`);
    const scroll = () => {
      section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      setActive(id);
    };
    if (wasOpen) requestAnimationFrame(() => requestAnimationFrame(scroll));
    else scroll();
  };
  return <>
    <motion.header style={reduceMotion ? { backgroundColor: "rgba(8,8,8,0.92)" } : { backgroundColor: background }} className="fixed inset-x-4 top-4 z-40 mx-auto w-[calc(100%-2rem)] max-w-[1380px] rounded-full border border-white/10 px-5 py-3 backdrop-blur-2xl">
      {!reduceMotion && <motion.div aria-hidden="true" className="redline absolute bottom-0 left-5 right-5 h-px origin-left" style={{ scaleX: scrollYProgress }} />}
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-5">
        <a href="/#hero" onClick={navigateTo("hero")} className="text-sm font-semibold tracking-[0.16em]">{portfolioConfig.personal.name}</a>
        <div className="hidden items-center gap-4 xl:flex">
          {links.map(([label, id]) => <a key={id} href={`/#${id}`} onClick={navigateTo(id)} aria-current={active === id ? "location" : undefined} className={`group relative py-2 text-xs transition hover:text-white ${active === id ? "text-sun" : "text-neutral-400"}`}>
            {label}
            {active === id && <motion.span layoutId="active-navigation-indicator" className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-flame" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
          </a>)}
        </div>
        <button ref={trigger} type="button" className="rounded-lg p-2 text-white focus-visible:ring-2 focus-visible:ring-electric xl:hidden" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</button>
      </nav>
    </motion.header>
    {open && <div className="fixed inset-0 z-50 bg-black/95 px-8 pb-10 pt-24 backdrop-blur-2xl xl:hidden" ref={drawer} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button type="button" aria-label="Close navigation menu" onClick={() => { close(); trigger.current?.focus(); }} className="absolute right-6 top-4 rounded-lg p-2"><X /></button>
      <nav aria-label="Mobile navigation" className="flex max-h-[calc(100vh-9rem)] flex-col gap-4 overflow-y-auto">
        {links.map(([label, id]) => <a key={id} href={`/#${id}`} onClick={navigateTo(id)} className={`text-2xl font-medium ${active === id ? "text-sun" : "text-white"}`}>{label}</a>)}
      </nav>
    </div>}
  </>;
}
