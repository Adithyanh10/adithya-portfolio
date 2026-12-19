"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, GitBranch, ExternalLink, Mail } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Button, ButtonLink } from "@/components/ui/Button";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { ParallaxElements } from "@/components/graphics/ParallaxElements";

const AvatarScene = dynamic(() => import("@/components/3d/AvatarScene"), {
  ssr: false,
  loading: () => <div className="h-[340px] animate-pulse rounded-full bg-white/[0.03] sm:h-[440px]" role="img" aria-label="Loading 3D scene" />,
});

const socials = [
  { label: "GitHub", href: portfolioConfig.social.github, icon: GitBranch },
  { label: "LinkedIn", href: portfolioConfig.social.linkedin, icon: ExternalLink },
  { label: "Email", href: `mailto:${portfolioConfig.social.email}`, icon: Mail },
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const enter = reduceMotion ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
  return <section id="hero" aria-labelledby="hero-title" className="hero-section film-grain relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] items-center gap-8 overflow-hidden px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-10 md:py-10">
    <ParallaxElements />
    <div className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-blood/25 blur-[120px]" />
    <div aria-hidden="true" className="pointer-events-none absolute left-6 top-1/3 hidden h-48 w-px bg-gradient-to-b from-transparent via-flame to-transparent md:block" />
    <motion.div {...enter} transition={{ duration: 0.7 }} className="hero-copy relative z-10">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-sun"><span className="h-px w-10 bg-flame" />Portfolio / 2026</p>
      <h1 id="hero-title" data-cursor="interactive" className="hero-title relative w-full text-center text-sun">
        <span className="hero-name-neon inline-block max-w-full">{portfolioConfig.personal.name}</span>
      </h1>
      <div className="hero-role mt-5 flex flex-col gap-1 text-sm font-semibold uppercase tracking-[0.22em] sm:flex-row sm:gap-4 sm:text-base"><span className="text-flame">Software Developer</span><span className="hidden text-sun/50 sm:inline">/</span><span className="text-sun">AI/ML Engineer</span></div>
      <p className="hero-intro mt-6 max-w-xl text-lg leading-relaxed text-neutral-300 sm:text-xl">{portfolioConfig.personal.introduction}</p>
      <div className="hero-actions mt-9 flex flex-wrap gap-3">
        <MagneticButton><ButtonLink href="#projects" icon={<ArrowDown size={17} />}>View Projects</ButtonLink></MagneticButton>
        {portfolioConfig.resume.filePath === "/resume/adithya-nh-resume.pdf"
          ? <Button variant="outline" disabled title="Resume file not configured" icon={<ArrowUpRight size={17} />}>Download Resume</Button>
          : <MagneticButton><ButtonLink href={portfolioConfig.resume.filePath} variant="outline" download="adithya-nh-resume.pdf" icon={<ArrowUpRight size={17} />}>Download Resume</ButtonLink></MagneticButton>}
      </div>
      <div className="hero-socials mt-8 flex gap-5">{socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} aria-label={label} className="text-neutral-400 transition hover:text-electric" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}><Icon size={20} /></a>)}</div>
    </motion.div>
    <motion.div {...(reduceMotion ? {} : { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } })} transition={{ delay: 0.2, duration: 0.9 }} className="hero-visual relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-8 rounded-full border border-flame/20 shadow-ember" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-full border border-sun/[0.08]" />
      <div className="hero-scene relative h-[340px] sm:h-[440px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-8 rounded-full border border-flame/30" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-16 rotate-45 rounded-[28%] border border-sun/20" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-28 rounded-full bg-flame/20 blur-xl" />
        <Suspense fallback={<div className="h-[340px] animate-pulse rounded-full bg-white/[0.03] sm:h-[440px]" role="img" aria-label="Loading 3D scene" />}>
          <AvatarScene modelPath={portfolioConfig.avatar.modelPath} />
        </Suspense>
      </div>
    </motion.div>
  </section>;
}
