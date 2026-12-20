"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, BrainCircuit, Code2, Database, ExternalLink, GitBranch, GraduationCap, Mail, Monitor, Rocket, Server, Terminal, Wrench } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import { skillCategories } from "@/data/skills";
import { experience } from "@/data/experience";
import { useGsapReveal } from "@/lib/useGsapReveal";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { ProjectCategory } from "@/types";
import { CategoryFilter } from "@/components/projects/CategoryFilter";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectArtwork } from "@/components/graphics/ProjectArtwork";
import { GitHubRepositories } from "@/components/projects/GitHubRepositories";
import { ContactForm } from "@/components/ui/ContactForm";
import { TextReveal } from "@/components/animations/TextReveal";
import { TimelineProgress } from "@/components/animations/TimelineProgress";

const sectionClass = "mx-auto max-w-7xl scroll-mt-24 px-6 py-section";
const skillSphereLaunchVectors = [
  { x: -110, y: -90 },
  { x: 0, y: -140 },
  { x: 110, y: -80 },
  { x: 120, y: 100 },
  { x: -100, y: 120 },
  { x: -10, y: 150 },
];
const skillOrbitDurationMs = 18_000;
const skillWaveDuration = 1.05;
const skillWaveRepeats = 3;
const skillWavePhaseDurationMs = skillWaveDuration * 1000 * (skillWaveRepeats + 1) + 600;
const skillReturnDurationMs = 850;
type SkillOrbitPhase = "clockwise" | "wave" | "return" | "counterclockwise";
const ExperienceIconScene = dynamic(() => import("@/components/3d/ExperienceIconScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 animate-pulse rounded-full bg-white/[0.03]" aria-hidden="true" />,
});
function Heading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="mb-10 max-w-2xl"><p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-flame"><span className="h-px w-8 bg-flame" />{eyebrow}</p><h2 data-cursor="interactive" className="text-balance text-h2 font-semibold leading-[1.12] tracking-normal text-sun"><TextReveal text={title} by="word" /></h2>{description && <p className="mt-4 max-w-xl text-neutral-400">{description}</p>}</div>;
}

export function About() {
  const root = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  useGsapReveal(root, ".about-heading-reveal", "clip");
  useGsapReveal(root, ".about-card-reveal", "directionalCards");
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const visionProjectCount = projects.filter((project) => project.category === "Computer Vision").length;
  const points = [
    {
      title: "Academic background",
      body: "I am pursuing a B.Tech in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning at REVA University in Bengaluru. My studies connect software engineering fundamentals with intelligent systems.",
      icon: GraduationCap,
      accent: { border: "border-cyan-300/25", glow: "from-cyan-400/10 via-sky-500/[0.03]", color: "#22d3ee", glowColor: "rgba(34,211,238,.34)", surface: "from-[#041820] via-[#08232b] to-[#03090d]", icon: "text-cyan-200", chip: "border-cyan-200/20 bg-cyan-300/10 text-cyan-100", pattern: "constellation" },
      logos: ["REVA", "B.Tech", "AI / ML"],
      code: [["degree", "B.Tech · CSE"], ["focus", "AI + ML"], ["campus", "Bengaluru"]],
    },
    {
      title: "AI, machine learning & vision",
      body: "I explore machine learning, deep learning, and computer vision through hands-on projects, including wildlife monitoring, image recognition, and prediction systems.",
      icon: BrainCircuit,
      accent: { border: "border-violet-300/25", glow: "from-violet-400/10 via-fuchsia-500/[0.03]", color: "#a78bfa", glowColor: "rgba(167,139,250,.34)", surface: "from-[#120b21] via-[#211337] to-[#09060f]", icon: "text-violet-200", chip: "border-violet-200/20 bg-violet-300/10 text-violet-100", pattern: "ice" },
      logos: ["Python", "OpenCV", "TensorFlow"],
      code: [["domain", "vision + ML"], ["visionProjects", String(visionProjectCount).padStart(2, "0")], ["approach", "learn → test"]],
    },
    {
      title: "Building useful software",
      body: "I enjoy turning ideas into working applications, combining user-facing interfaces, backend APIs, and data-driven features with tools such as React, Next.js, Python, and FastAPI.",
      icon: Code2,
      accent: { border: "border-amber-200/25", glow: "from-amber-300/10 via-orange-500/[0.03]", color: "#fbbf24", glowColor: "rgba(251,191,36,.32)", surface: "from-[#201407] via-[#2b1b09] to-[#0d0803]", icon: "text-amber-200", chip: "border-amber-200/20 bg-amber-300/10 text-amber-100", pattern: "embers" },
      logos: ["React", "Next.js", "FastAPI"],
      code: [["frontend", "React + Next.js"], ["backend", "Python + FastAPI"], ["style", "build clean"]],
    },
    {
      title: "Learning through projects",
      body: "From full-stack applications to AI and IoT monitoring projects, I keep developing practical skills, collaborating with others, and growing toward a career in software development and AI/ML.",
      icon: Rocket,
      accent: { border: "border-emerald-200/25", glow: "from-emerald-300/10 via-teal-500/[0.03]", color: "#34d399", glowColor: "rgba(52,211,153,.32)", surface: "from-[#041b13] via-[#08251b] to-[#030c08]", icon: "text-emerald-200", chip: "border-emerald-200/20 bg-emerald-300/10 text-emerald-100", pattern: "orbit" },
      logos: ["Full-stack", "AI / ML", "IoT"],
      code: [["projectCount", String(projects.length).padStart(2, "0")], ["workflow", "build → test"], ["next", "keep learning"]],
    },
  ];
  return <section ref={root} id="about" className={`${sectionClass} relative isolate overflow-hidden`}>
    <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full border border-flame/10 shadow-ember" />
    <div className="about-heading-reveal">
      <Heading eyebrow="About" title="More About Me" description="I am a Computer Science and Engineering student specializing in AI/ML at REVA University, Bengaluru, interested in building practical software and intelligent solutions." />
    </div>
    <p className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
      <Terminal aria-hidden="true" className="h-4 w-4 text-sun/80" />
      Select a card to flip it and explore its code notes
    </p>
    <div className="grid gap-4 sm:grid-cols-2">
      {points.map((point, index) => {
        const Icon = point.icon;
        const isFlipped = flippedCards.includes(index);
        const cardStyle: CSSProperties & { "--about-accent": string; "--about-glow": string } = {
          "--about-accent": point.accent.color,
          "--about-glow": point.accent.glowColor,
        };
        const sprinklePoints = Array.from({ length: 10 }, (_, particleIndex) => {
          const angle = particleIndex * (Math.PI * 2 / 10);
          const orbit = point.accent.pattern === "orbit";
          return {
            left: orbit ? `${83 + Math.cos(angle) * 11}%` : `${70 + ((particleIndex * 17) % 25)}%`,
            top: orbit ? `${50 + Math.sin(angle) * 32}%` : `${12 + ((particleIndex * 23) % 76)}%`,
            delay: particleIndex * 0.12,
          };
        });
        return <button
          key={point.title}
          type="button"
          data-cursor="interactive"
          aria-label={`${isFlipped ? "Show front of" : "Show code notes for"} ${point.title}`}
          aria-pressed={isFlipped}
          onClick={() => setFlippedCards((current) => current.includes(index) ? current.filter((card) => card !== index) : [...current, index])}
          style={cardStyle}
          className={`about-card-reveal group relative w-full overflow-hidden rounded-3xl border bg-gradient-to-br p-0 text-left shadow-[0_12px_42px_rgba(0,0,0,.38)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--about-accent)] hover:shadow-[0_0_0_1px_var(--about-accent),0_0_30px_var(--about-glow)] focus-visible:border-[var(--about-accent)] focus-visible:shadow-[0_0_0_1px_var(--about-accent),0_0_30px_var(--about-glow)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun [perspective:1200px] ${point.accent.surface} ${point.accent.border}`}
        >
          <span aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${point.accent.glow} to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100`} />
          {sprinklePoints.map((particle, particleIndex) => <motion.span
            key={`sprinkle-${particleIndex}`}
            aria-hidden="true"
            className="pointer-events-none absolute z-0 h-1 w-1 rounded-full"
            style={{ left: particle.left, top: particle.top, backgroundColor: point.accent.color, boxShadow: `0 0 9px ${point.accent.glowColor}`, opacity: 0.42 }}
            animate={reducedMotion ? undefined : point.accent.pattern === "embers"
              ? { opacity: [0.2, 0.75, 0.35, 0.2], y: [0, -8, 0] }
              : point.accent.pattern === "ice"
                ? { opacity: [0.2, 0.65, 0.2], scale: [0.7, 1.35, 0.7], rotate: [0, 90, 180] }
                : point.accent.pattern === "orbit"
                  ? { opacity: [0.25, 0.75, 0.25], scale: [0.7, 1.2, 0.7] }
                  : { opacity: [0.2, 0.75, 0.2], scale: [0.75, 1.3, 0.75] }}
            transition={{ duration: point.accent.pattern === "ice" ? 3.2 : 2.4 + (particleIndex % 4) * 0.25, repeat: Infinity, ease: "easeInOut", delay: particle.delay }}
          />)}
          <span aria-hidden="true" className="pointer-events-none absolute -right-5 -top-12 font-mono text-[10rem] font-black leading-none text-white/[0.035]">{String(index + 1).padStart(2, "0")}</span>
          <div className={`relative grid [transform-style:preserve-3d] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${isFlipped ? "[transform:rotateY(180deg)]" : ""}`}>
            <div aria-hidden={isFlipped} className="about-card-content relative col-start-1 row-start-1 flex min-h-64 flex-col p-7 [backface-visibility:hidden]">
              <div className="mb-6 flex items-start justify-between gap-4">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl border ${point.accent.border} ${point.accent.chip}`}>
                  <Icon aria-hidden="true" className={`h-6 w-6 ${point.accent.icon}`} />
                </span>
                <span className="font-mono text-xs tracking-[0.18em] text-neutral-500">0{index + 1} / 04</span>
              </div>
              <h3 className="font-mono text-lg font-semibold tracking-tight text-white sm:text-xl">{point.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-neutral-300">{point.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {point.logos.map((logo) => <span key={logo} className={`rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wide ${point.accent.chip}`}>{logo}</span>)}
              </div>
              <span className={`mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] ${point.accent.icon}`}>
                <Code2 aria-hidden="true" className="h-3.5 w-3.5" /> Flip for code notes
              </span>
            </div>
            <div aria-hidden={!isFlipped} className={`relative col-start-1 row-start-1 flex min-h-64 flex-col p-7 [backface-visibility:hidden] [transform:rotateY(180deg)] ${point.accent.chip}`}>
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
                  <Terminal aria-hidden="true" className="h-4 w-4" /> Code / Notes
                </span>
                <span className="font-mono text-[10px] opacity-60">module_0{index + 1}</span>
              </div>
              <p className="mb-4 font-mono text-lg font-semibold tracking-tight text-white">{point.title}</p>
              <div className="space-y-2 rounded-2xl border border-white/10 bg-black/35 p-4 font-mono text-xs">
                {point.code.map(([key, value]) => <p key={key} className="flex flex-wrap gap-x-2">
                  <span className="text-neutral-500">{key}:</span>
                  <span className="text-white/90">{JSON.stringify(value)}</span>
                </p>)}
              </div>
              <span className="mt-auto pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">Click to return // 0{index + 1}</span>
            </div>
          </div>
        </button>;
      })}
    </div>
  </section>;
}

function EducationEmblem({ type }: { type: "web" | "axe" | "hammer" }) {
  if (type === "web") return <svg viewBox="0 0 100 100" fill="none" className="h-20 w-20 text-sun sm:h-24 sm:w-24"><path d="M50 8v84M8 50h84M20 20l60 60M80 20 20 80M50 8 35 27 50 32 65 27 50 8ZM92 50 73 35 68 50 73 65 92 50ZM50 92l15-19-15-5-15 5 15 19ZM8 50l19 15 5-15-5-15L8 50Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="m35 27 2 14 13 9 13-9 2-14M27 35l14 2 9 13-9 13-14 2m46-30-14 2-9 13 9 13 14 2M35 73l2-14 13-9 13 9 2 14" stroke="#ff2525" strokeWidth="2" strokeLinejoin="round"/><circle cx="50" cy="50" r="4" fill="#ff2525"/></svg>;
  if (type === "axe") return <svg viewBox="0 0 100 100" fill="none" className="h-20 w-20 text-sun sm:h-24 sm:w-24"><path d="M48 20 55 24 41 78 34 76 48 20Z" fill="currentColor"/><path d="M50 28C65 16 78 19 87 29 79 43 66 51 44 44L50 28Z" stroke="#ff2525" strokeWidth="3"/><path d="M58 27 68 32 57 42" stroke="#fff0a6" strokeWidth="2"/><path d="m30 72 15 4-4 8-15-4 4-8Z" fill="#ff2525"/></svg>;
  return <svg viewBox="0 0 100 100" fill="none" className="h-20 w-20 text-sun sm:h-24 sm:w-24"><path d="M42 45 48 49 38 81 32 79 42 45Z" fill="currentColor"/><path d="m32 45 4-16 22-7 18 9-5 15-16 8-23-9Z" stroke="#fff0a6" strokeWidth="3"/><path d="m38 40 5-9 12-4 13 6-3 8-12 5-15-6Z" fill="#ff2525"/><path d="m44 36 6-2 6 3-2 6-6 2-5-4 1-5Z" fill="#fff0a6"/></svg>;
}

export function Education() {
  const root = useRef<HTMLElement>(null);
  useGsapReveal(root, ".education-reveal", "left");
  const education = portfolioConfig.education;
  const entries = [
    { institution: education.institution, location: education.location, program: `${education.degree} · ${education.program}`, detail: education.specialization, result: `CGPA: ${education.cgpa}`, period: education.period },
    ...education.previous.map((item) => ({ ...item, detail: "detail" in item ? item.detail : "", result: item.result })),
  ];
  return <section ref={root} id="education" className={`${sectionClass} relative bg-[#111111]/75`}><div className="education-reveal"><Heading eyebrow="Education" title="Learning in progress" /></div><div className="relative border-l border-white/10 pl-7 sm:pl-10"><TimelineProgress target={root} className="absolute -left-px top-0 h-full w-px origin-top"/>{entries.map((entry, index) => <div key={entry.institution} className="relative mb-5 last:mb-0"><span aria-hidden="true" className="absolute -left-[33px] top-7 h-2.5 w-2.5 rounded-full bg-sun shadow-[0_0_18px_rgba(255,240,166,.6)] sm:-left-[41px]"/><Card className="education-reveal relative overflow-hidden border-white/[0.07] p-7 pr-28 sm:p-9 sm:pr-36"><span aria-hidden="true" className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-flame/20"/><p className="text-sm font-medium text-flame">{entry.period}</p><h3 className="mt-2 text-2xl font-semibold text-sun">{entry.program}</h3><p className="mt-2 text-neutral-300">{entry.institution}</p><p className="mt-1 text-sm text-neutral-400">{entry.location}</p>{entry.detail && <p className="mt-1 text-sm text-neutral-400">{entry.detail}</p>}<p className="mt-4 text-sm font-medium uppercase tracking-[0.12em] text-sun/80">{entry.result}</p><div aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 opacity-90 sm:right-6"><EducationEmblem type={index === 0 ? "web" : index === 1 ? "axe" : "hammer"}/></div></Card></div>)}</div></section>;
}

export function Skills() {
  const root = useRef<HTMLElement>(null);
  const [activeCluster, setActiveCluster] = useState<number | null>(null);
  const [orbitPhase, setOrbitPhase] = useState<SkillOrbitPhase>("clockwise");
  const reducedMotion = useReducedMotion() ?? false;
  useGsapReveal(root, ".skills-heading-reveal", "clip");
  useEffect(() => {
    if (reducedMotion || activeCluster !== null) {
      setOrbitPhase("clockwise");
      return;
    }

    let cancelled = false;
    let timer: number | undefined;
    const schedule = (phase: SkillOrbitPhase, duration: number, next: () => void) => {
      setOrbitPhase(phase);
      timer = window.setTimeout(() => {
        if (!cancelled) next();
      }, duration);
    };
    function clockwise() {
      schedule("clockwise", skillOrbitDurationMs, wave);
    }
    function wave() {
      schedule("wave", skillWavePhaseDurationMs, returnToCircle);
    }
    function returnToCircle() {
      schedule("return", skillReturnDurationMs, counterclockwise);
    }
    function counterclockwise() {
      schedule("counterclockwise", skillOrbitDurationMs, clockwise);
    }

    clockwise();
    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [activeCluster, reducedMotion]);
  const presentation = [
    { icon: Code2, description: "Languages I use to build logic, automation, and application features.", light: "#ffb0ca", base: "#ed3971", shade: "#711a42", glow: "rgba(237,57,113,.38)" },
    { icon: Monitor, description: "Tools for creating responsive, user-facing digital experiences.", light: "#abf4ff", base: "#16a9d2", shade: "#07526d", glow: "rgba(22,169,210,.38)" },
    { icon: Server, description: "Frameworks and interfaces for server-side logic and APIs.", light: "#ffd1a0", base: "#e87824", shade: "#71350f", glow: "rgba(232,120,36,.38)" },
    { icon: BrainCircuit, description: "Libraries for machine learning, neural networks, and computer vision.", light: "#d8bcff", base: "#8a58d9", shade: "#43246f", glow: "rgba(138,88,217,.4)" },
    { icon: Database, description: "Storage tools used to organize application data and project records.", light: "#a9f6d5", base: "#19ad78", shade: "#0c543e", glow: "rgba(25,173,120,.38)" },
    { icon: Wrench, description: "Version control, observability, data workflows, and deployment services.", light: "#fff1a8", base: "#d2a72b", shade: "#6d4c10", glow: "rgba(210,167,43,.4)" },
  ];
  const transition = reducedMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 120, damping: 28, mass: 0.8 };
  const selected = activeCluster === null ? null : skillCategories[activeCluster];
  const selectedPresentation = activeCluster === null ? null : presentation[activeCluster];
  return <section ref={root} id="skills" className={`${sectionClass} relative isolate overflow-hidden`}>
    <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-52 h-96 w-96 rounded-full bg-electric/[0.04] blur-3xl" />
    <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-16 h-96 w-96 rounded-full bg-cyan-400/[0.04] blur-3xl" />
    <div className="skills-heading-reveal"><Heading eyebrow="Toolkit" title="Skills & Technologies" description="Choose a sphere to explore the tools and technologies in each cluster." /></div>
    <LayoutGroup id="skill-spheres">
      <motion.div layout transition={transition} className={`relative grid items-center gap-8 ${activeCluster === null ? "min-h-[420px] place-items-center" : "min-h-[460px] lg:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)] lg:gap-10"}`}>
        <AnimatePresence initial={false}>
          {selected && selectedPresentation && activeCluster !== null && <motion.div
            key="selected-cluster"
            data-skill-details
            initial={{ opacity: 0, x: reducedMotion ? 0 : -28, filter: reducedMotion ? "blur(0px)" : "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: reducedMotion ? 0 : -18, filter: "blur(6px)" }}
            transition={transition}
            className="relative z-10 min-w-0"
          >
            <Card
              style={{ borderColor: `${selectedPresentation.base}88`, boxShadow: `0 0 0 1px ${selectedPresentation.glow}, 0 0 38px ${selectedPresentation.glow}, 0 24px 90px rgba(0,0,0,.42)` }}
              className="relative overflow-hidden bg-[#101014]/95 p-6 sm:p-8"
            >
              <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/[0.07]" />
              {!reducedMotion && [[12, 24], [84, 19], [92, 63], [16, 79], [71, 87], [46, 12], [8, 53], [58, 68]].map(([left, top], index) =>
                <motion.span
                  key={`particle-${index}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute z-0 h-1 w-1 rounded-full"
                  style={{ left: `${left}%`, top: `${top}%`, backgroundColor: selectedPresentation.base, boxShadow: `0 0 10px 2px ${selectedPresentation.glow}` }}
                  animate={{ opacity: [0.18, 0.85, 0.18], scale: [0.7, 1.25, 0.7] }}
                  transition={{ duration: 2.4 + index * 0.17, repeat: Infinity, ease: "easeInOut", delay: index * 0.19 }}
                />,
              )}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected.name}
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : -10 }}
                  transition={transition}
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border bg-white/[0.04]" style={{ borderColor: `${selectedPresentation.base}88`, boxShadow: `0 0 22px ${selectedPresentation.glow}` }}>
                      <selectedPresentation.icon aria-hidden="true" className="h-7 w-7" style={{ color: selectedPresentation.base }} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">CLUSTER / 0{activeCluster + 1} OF 06</p>
                      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white">{selected.name}</h3>
                    </div>
                  </div>
                  <p className="mt-5 max-w-xl text-sm leading-6 text-neutral-400">{selectedPresentation.description}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="h-px w-8" style={{ backgroundColor: selectedPresentation.base }} />
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Technologies in this cluster</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {selected.skills.map((skill, index) => <motion.div
                      key={skill}
                      initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={reducedMotion ? { duration: 0 } : { ...transition, delay: index * 0.045 }}
                    >
                      <Badge variant="tech" style={{ borderColor: `${selectedPresentation.base}80`, backgroundColor: `${selectedPresentation.shade}55`, boxShadow: `0 0 14px ${selectedPresentation.glow}` }} className="px-3 py-1.5 text-neutral-100">{skill}</Badge>
                    </motion.div>)}
                  </div>
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => setActiveCluster(null)} className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400 transition-colors hover:border-white/25 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun">
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> All clusters
              </button>
            </Card>
          </motion.div>}
        </AnimatePresence>
        <motion.div
          data-skill-orbit
          data-orbiting={activeCluster === null && !reducedMotion}
          data-orbit-phase={reducedMotion ? "static" : activeCluster === null ? orbitPhase : "selected"}
          layout
          animate={{ rotate: activeCluster === null && !reducedMotion && orbitPhase !== "counterclockwise" ? 360 : 0 }}
          transition={{
            layout: transition,
            rotate: activeCluster === null && !reducedMotion && (orbitPhase === "clockwise" || orbitPhase === "counterclockwise")
              ? { duration: skillOrbitDurationMs / 1000, ease: "linear" }
              : { duration: reducedMotion ? 0 : 0.55, ease: "easeOut" },
          }}
          className={`relative z-10 ${activeCluster === null ? `mx-auto aspect-square ${orbitPhase === "wave" ? "w-[min(96vw,560px)]" : "w-[min(84vw,560px)]"}` : "mx-auto grid h-[204px] w-full max-w-full grid-cols-3 items-center justify-items-center gap-3 sm:h-[248px] sm:gap-4 lg:mx-0 lg:h-[248px] lg:w-[360px] lg:justify-self-end lg:gap-3"}`}
        >
          {skillCategories.map((group, index) => {
            const style = presentation[index];
            const Icon = style.icon;
            const isSelected = activeCluster === index;
            const vibrating = activeCluster !== null && !isSelected && !reducedMotion;
            const angle = -Math.PI / 2 + index * (Math.PI * 2 / skillCategories.length);
            const orbitLeft = 50 + Math.cos(angle) * 36;
            const orbitTop = 50 + Math.sin(angle) * 36;
            const isOrbitLayout = activeCluster === null && !reducedMotion;
            const waveTop = ["50%", "34%", "50%", "66%", "50%"];
            const launch = skillSphereLaunchVectors[index];
            return <motion.button
              key={group.name}
              type="button"
              layout
              layoutId={`skill-sphere-${group.name}`}
              data-skill-sphere={group.name}
              data-vibrating={vibrating}
              data-cursor="interactive"
              aria-label={`${isSelected ? "Return to all clusters from" : "Show"} ${group.name} cluster`}
              aria-pressed={isSelected}
              onClick={() => setActiveCluster((current) => current === index ? null : index)}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.45, x: launch.x, y: launch.y }}
              animate={{
                opacity: activeCluster !== null && !isSelected ? 0.76 : 1,
                scale: isSelected ? 1.04 : isOrbitLayout && orbitPhase === "wave" ? 0.72 : 1,
                x: 0,
                y: 0,
                rotate: vibrating ? [0, -1.5, 1.5, 0] : 0,
                ...(isOrbitLayout ? {
                  left: orbitPhase === "wave" ? `${8 + index * 16.8}%` : `${orbitLeft}%`,
                  top: orbitPhase === "wave" ? waveTop : `${orbitTop}%`,
                } : {}),
              }}
              whileHover={reducedMotion || isSelected ? undefined : { scale: 1.025, z: 6 }}
              whileTap={reducedMotion || isSelected ? undefined : { scale: 0.985 }}
              transition={{
                layout: transition,
                opacity: reducedMotion ? { duration: 0 } : { duration: 0.4, delay: index * 0.07 },
                scale: reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 25, delay: index * 0.07 },
                x: reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 105, damping: 27, delay: index * 0.055 },
                y: reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 105, damping: 27, delay: index * 0.055 },
                rotate: vibrating ? { duration: 0.34, repeat: Infinity, ease: "easeInOut", delay: index * 0.04 } : { duration: reducedMotion ? 0 : 0.35, ease: "easeOut" },
                left: orbitPhase === "wave" ? { duration: 0.8, ease: "easeInOut" } : { duration: reducedMotion ? 0 : 0.55, ease: "easeInOut" },
                top: orbitPhase === "wave"
                  ? { duration: skillWaveDuration, repeat: skillWaveRepeats, ease: "easeInOut", delay: index * 0.08 }
                  : { duration: orbitPhase === "return" ? skillReturnDurationMs / 1000 : reducedMotion ? 0 : 0.55, ease: "easeInOut" },
              }}
              style={{
                ...(activeCluster === null ? {
                  position: "absolute" as const,
                  left: `${orbitLeft}%`,
                  top: `${orbitTop}%`,
                  translate: "-50% -50%",
                } : { position: "relative" as const, left: "auto", top: "auto", translate: "0 0" }),
                background: `radial-gradient(circle at 30% 24%, ${style.light} 0%, ${style.base} 34%, ${style.shade} 100%)`,
                boxShadow: `${isSelected ? `0 0 38px ${style.glow}, 0 18px 48px ${style.glow}` : `0 16px 38px ${style.glow}`}, inset -12px -14px 22px rgba(0,0,0,.32), inset 5px 6px 12px rgba(255,255,255,.38)`,
              }}
              className={`relative grid place-items-center overflow-hidden rounded-full border border-white/40 text-center text-white outline-none transition-[filter,box-shadow] focus-visible:ring-4 focus-visible:ring-white/70 ${activeCluster === null ? "h-[68px] w-[68px] sm:h-24 sm:w-24 lg:h-28 lg:w-28" : "h-[76px] w-[76px] sm:h-24 sm:w-24 lg:h-28 lg:w-28"} ${activeCluster === null ? "[translate:-50%_-50%]" : ""} ${isSelected ? "ring-2 ring-white/80 ring-offset-2 ring-offset-[#080808]" : ""}`}
            >
              <span aria-hidden="true" className="pointer-events-none absolute left-[20%] top-[13%] h-5 w-9 rotate-[-34deg] rounded-full bg-white/65 blur-[2px]" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-[8%] rounded-full border border-white/20" />
              {isSelected && Array.from({ length: 12 }, (_, particleIndex) => {
                const particleAngle = particleIndex * (Math.PI * 2 / 12);
                return <motion.span
                  key={`sphere-sprinkle-${particleIndex}`}
                  data-skill-sprinkle
                  aria-hidden="true"
                  className="pointer-events-none absolute z-[5] h-1 w-1 rounded-full"
                  style={{ left: `${50 + Math.cos(particleAngle) * 43}%`, top: `${50 + Math.sin(particleAngle) * 43}%`, backgroundColor: style.light, opacity: 0.5, boxShadow: `0 0 8px ${style.glow}` }}
                  animate={reducedMotion ? undefined : { opacity: [0.28, 0.52, 0.28], scale: [0.7, 1.25, 0.7] }}
                  transition={{ duration: 2 + particleIndex * 0.08, repeat: Infinity, ease: "easeInOut", delay: particleIndex * 0.1 }}
                />;
              })}
              <motion.span
                animate={{ y: reducedMotion ? 0 : [0, -2, 0], rotate: isOrbitLayout && orbitPhase !== "counterclockwise" ? -360 : 0 }}
                transition={{
                  y: reducedMotion ? { duration: 0 } : { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: index * 0.16 },
                  rotate: isOrbitLayout && (orbitPhase === "clockwise" || orbitPhase === "counterclockwise")
                    ? { duration: skillOrbitDurationMs / 1000, ease: "linear" }
                    : { duration: reducedMotion ? 0 : 0.55, ease: "easeOut" },
                }}
                className="relative z-10 flex flex-col items-center gap-1.5 px-2"
              >
                <Icon aria-hidden="true" className={`h-5 w-5 drop-shadow sm:h-6 sm:w-6 ${activeCluster === null ? "" : "lg:h-5 lg:w-5"}`} />
                <span className={`font-semibold leading-tight drop-shadow-sm ${activeCluster === null ? "text-[8px] sm:text-[10px] lg:text-xs" : "text-[9px] sm:text-[10px]"}`}>{group.name}</span>
              </motion.span>
              <span aria-hidden="true" className="absolute bottom-3 right-4 font-mono text-[8px] text-white/70">0{index + 1}</span>
            </motion.button>;
          })}
        </motion.div>
      </motion.div>
    </LayoutGroup>
  </section>;
}

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  useGsapReveal(root, ".project-heading-reveal", "band");
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);
  const visibleProjects = useMemo(() => category === "All" ? projects : projects.filter((project) => project.category === category), [category]);
  const selectedProject = selectedProjectSlug ? visibleProjects.find((project) => project.slug === selectedProjectSlug) ?? null : null;
  const displayedProjects = selectedProject ? [selectedProject] : visibleProjects;
  return <section ref={root} id="projects" className={`${sectionClass} relative isolate overflow-hidden bg-[#0d0d0d]/75`}><div aria-hidden="true" className="pointer-events-none absolute left-0 top-32 h-px w-full redline opacity-40"/><div className="project-heading-reveal"><Heading eyebrow="Selected work" title="Projects" description="A selection of AI, machine learning, computer vision, and software projects." /></div>
    <CategoryFilter projects={projects} activeCategory={category} onCategoryChange={(nextCategory) => { setCategory(nextCategory); setSelectedProjectSlug(null); }} />
    <LayoutGroup id="project-filter-grid">
      <motion.div data-project-grid className={`grid items-stretch gap-4 ${selectedProject ? "grid-cols-1 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]" : "md:grid-cols-2 lg:grid-cols-3"}`} layout transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 180, damping: 28, mass: 0.8 }}>
        <AnimatePresence initial={false} mode="popLayout">
          {displayedProjects.map((project) => {
            const isSelected = project.slug === selectedProject?.slug;
            return <motion.div
            key={project.id}
            data-project-card={project.id}
            layout
            initial={{ opacity: 0, y: reducedMotion ? 0 : 14, scale: reducedMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -8, scale: reducedMotion ? 1 : 0.96 }}
            transition={{
              layout: reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 180, damping: 28, mass: 0.8 },
              opacity: reducedMotion ? { duration: 0 } : { duration: 0.24, ease: "easeOut" },
              y: reducedMotion ? { duration: 0 } : { duration: 0.28, ease: "easeOut" },
              scale: reducedMotion ? { duration: 0 } : { duration: 0.28, ease: "easeOut" },
            }}
            className={`h-full ${selectedProject ? "md:col-start-1" : ""}`}
          >
            <motion.div
              animate={{ rotateY: isSelected ? 180 : 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.68, ease: [0.22, 0.61, 0.36, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full"
            >
              <div aria-hidden={isSelected} className={`h-full [backface-visibility:hidden] ${isSelected ? "pointer-events-none" : ""}`}>
                <ProjectCard project={project} inactive={isSelected} onSelect={() => setSelectedProjectSlug(project.slug)} />
              </div>
              {isSelected && <Card
                data-project-card-face="back"
                aria-label={`${project.name} selected`}
                style={{ borderColor: `${project.theme.accent}88`, background: `linear-gradient(140deg, ${project.theme.deep}, #111014 62%, #080808)`, boxShadow: `0 0 30px ${project.theme.glow}` }}
                className="absolute inset-0 flex h-full flex-col overflow-hidden border bg-gradient-to-br p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]"
              >
                <ProjectArtwork project={project} compact active />
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: project.theme.accent }}>Project selected / {project.category}</p>
                <h3 className="mt-2 text-xl font-semibold" style={{ color: project.theme.secondary }}>{project.name}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-300">{project.shortDescription}</p>
                <p className="mt-auto pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">Project brief is open beside this card</p>
              </Card>}
            </motion.div>
          </motion.div>;
          })}
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          {selectedProject && <motion.aside
            key={selectedProject.slug}
            data-project-story
            aria-labelledby="project-story-title"
            initial={{ opacity: 0, x: reducedMotion ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reducedMotion ? 0 : 16 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }}
            style={{ borderColor: `${selectedProject.theme.accent}75`, background: `linear-gradient(145deg, ${selectedProject.theme.deep}, #111014 62%, #080808)`, boxShadow: `0 0 38px ${selectedProject.theme.glow}` }}
            className="relative isolate min-w-0 overflow-hidden rounded-3xl border bg-[#111014] p-6 sm:p-8"
          >
            {!reducedMotion && <>
              <motion.span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 -z-10 h-48 w-48 rounded-full blur-3xl" style={{ background: `radial-gradient(circle, ${selectedProject.theme.glow}, transparent 72%)` }} animate={{ x: [0, -16, 0], y: [0, 12, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
              <motion.span aria-hidden="true" className="pointer-events-none absolute -bottom-16 left-1/4 -z-10 h-40 w-40 rounded-full blur-3xl" style={{ backgroundColor: `${selectedProject.theme.secondary}22` }} animate={{ x: [0, 14, 0], y: [0, -10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
              {Array.from({ length: 12 }, (_, particleIndex) => {
                const particleAngle = particleIndex * (Math.PI * 2 / 12);
                const effect = selectedProject.theme.effect;
                const drift = effect === "fire"
                  ? { x: [0, 3, -2, 0], y: [0, -8, 0], opacity: [0.2, 0.7, 0.2] }
                  : effect === "ice"
                    ? { x: [0, -3, 0], y: [0, 4, 0], opacity: [0.25, 0.7, 0.25] }
                    : effect === "wave" || effect === "breeze"
                      ? { x: [0, 5, 0], opacity: [0.2, 0.65, 0.2] }
                      : { x: [0, 3, 0], y: [0, -4, 0], opacity: [0.2, 0.65, 0.2] };
                return <motion.span
                  key={`project-story-particle-${particleIndex}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute z-0 h-1 w-1 rounded-full"
                  style={{ left: `${50 + Math.cos(particleAngle) * 44}%`, top: `${50 + Math.sin(particleAngle) * 44}%`, backgroundColor: particleIndex % 3 === 0 ? selectedProject.theme.secondary : selectedProject.theme.accent, opacity: 0.5, boxShadow: `0 0 9px ${selectedProject.theme.glow}` }}
                  animate={drift}
                  transition={{ duration: effect === "ice" ? 3.2 : 2.2 + (particleIndex % 4) * 0.3, repeat: Infinity, ease: "easeInOut", delay: particleIndex * 0.1 }}
                />;
              })}
            </>}
            <div className="relative">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em]" style={{ color: selectedProject.theme.accent }}>Project brief / {selectedProject.id.padStart(2, "0")}</p>
              <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
                <h3 id="project-story-title" className="max-w-2xl text-balance text-2xl font-semibold leading-tight sm:text-3xl" style={{ color: selectedProject.theme.secondary }}>{selectedProject.name}</h3>
                <Badge variant="status" status={selectedProject.status}>{selectedProject.status}</Badge>
              </div>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.15em] text-neutral-500">{selectedProject.category}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: selectedProject.theme.accent }}>Visual mode / {selectedProject.theme.effect}</p>
              <div className="my-6 h-px w-full" style={{ background: `linear-gradient(90deg, ${selectedProject.theme.accent}, ${selectedProject.theme.secondary}44, transparent)` }} />
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">Project overview</h4>
              <p className="mt-3 text-sm leading-7 text-neutral-300">{selectedProject.fullDescription}</p>
              <h4 className="mt-7 font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">Focus areas</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => <Badge key={tag} variant="tech" style={{ borderColor: `${selectedProject.theme.accent}70`, backgroundColor: `${selectedProject.theme.deep}bb`, color: selectedProject.theme.secondary, boxShadow: `0 0 12px ${selectedProject.theme.glow}` }}>{tag}</Badge>)}
              </div>
              {selectedProject.achievement && <p className="mt-6 border-l-2 border-sun/60 pl-4 text-sm leading-6 text-sun/90">{selectedProject.achievement}</p>}
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                <button type="button" onClick={() => setSelectedProjectSlug(null)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-300 transition-colors hover:border-flame/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun">
                  <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> Back to all projects
                </button>
                <a href={`/projects/${selectedProject.slug}`} className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-sun transition-colors hover:text-white">
                  Full project page <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.aside>}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  </section>;
}

export function Experience() {
  const root = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  useGsapReveal(root, ".experience-reveal", "orbit");
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const milestones = Array.from(section.querySelectorAll<HTMLElement>("[data-milestone-index]"));
    let frame = 0;
    const updateActiveMilestone = () => {
      const viewportCenter = window.innerHeight * 0.48;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;
      milestones.forEach((milestone, index) => {
        const bounds = milestone.getBoundingClientRect();
        const distance = Math.abs(bounds.top + bounds.height / 2 - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      setActiveIndex((current) => current === closestIndex ? current : closestIndex);
    };
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveMilestone);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);
  const activeMilestone = experience[activeIndex] ?? experience[0];
  return <section ref={root} id="experience" className={`${sectionClass} bg-[#111111]/75`}>
    <div className="experience-reveal"><Heading eyebrow="Experience" title="Areas of Practice" description="Project based experience across software and applied AI." /></div>
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)] lg:gap-14">
      <div className="order-2 relative lg:order-1">
        <TimelineProgress target={root} className="absolute left-[5px] top-0 h-full w-px origin-top" />
        <ol className="relative ml-2 space-y-0 pl-8">
          {experience.map(({ title, summary, domain, accent }, i) => <li key={title} data-milestone-index={i} className="experience-reveal relative pb-9 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[37px] top-1 h-2.5 w-2.5 rounded-full border ring-4 ring-[#111111] transition-all duration-300" style={{ borderColor: accent, backgroundColor: activeIndex === i ? accent : "#111111", boxShadow: activeIndex === i ? `0 0 16px ${accent}` : "none" }} />
            <p className="font-mono text-[10px] tracking-[0.2em] text-sun/70">MILESTONE / 0{i + 1} <span className="ml-2 text-neutral-600">/ {domain}</span></p>
            <h3 className={`mt-1 text-lg font-medium transition-colors duration-300 ${activeIndex === i ? "text-white" : "text-neutral-300"}`}>{title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-400">{summary}</p>
          </li>)}
        </ol>
      </div>
      <aside data-active-milestone={activeIndex} aria-label={`3D milestone icon: ${activeMilestone.domain}`} className="experience-reveal order-1 lg:order-2">
        <div className="relative mx-auto h-[300px] w-full max-w-[420px] overflow-hidden rounded-[2rem] border bg-gradient-to-br from-white/[0.045] via-[#111111] to-black lg:sticky lg:top-28 lg:h-[420px]" style={{ borderColor: `${activeMilestone.accent}66`, boxShadow: `0 0 34px ${activeMilestone.accent}22` }}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-5 rounded-[1.5rem] border border-dashed" style={{ borderColor: `${activeMilestone.accent}44` }} />
          <div data-milestone-model={activeIndex} className="absolute inset-6"><ExperienceIconScene activeIndex={activeIndex} /></div>
          <p aria-hidden="true" className="absolute left-8 top-8 font-mono text-[10px] tracking-[0.2em]" style={{ color: activeMilestone.accent }}>VISUAL MODULE / 0{activeIndex + 1}</p>
          <div className="absolute inset-x-7 bottom-7 rounded-2xl border bg-black/55 p-4 backdrop-blur-sm" style={{ borderColor: `${activeMilestone.accent}55` }}>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: activeMilestone.accent }}>Now exploring</span>
              <span className="font-mono text-xs text-neutral-500">0{activeIndex + 1} / 0{experience.length}</span>
            </div>
            <p className="mt-2 text-sm font-medium text-white">{activeMilestone.domain}</p>
            <p className="mt-1 text-xs text-neutral-400">{activeMilestone.title}</p>
          </div>
        </div>
      </aside>
    </div>
  </section>;
}

export function Achievements() {
  const root = useRef<HTMLElement>(null);
  useGsapReveal(root, ".achievement-reveal", "unfold");
  return <section ref={root} id="achievements" className={`${sectionClass} relative isolate overflow-hidden`}><div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full border border-lime-300/10"/><div className="achievement-reveal"><Heading eyebrow="Recognition" title="Achievements" /></div><div className="grid gap-5 sm:grid-cols-[1.2fr_0.8fr]"><Card className="achievement-reveal achievement-cohort-card group relative overflow-hidden border p-8 sm:p-10"><span className="text-xs uppercase tracking-[0.26em] text-[#caff62]">ThingQbator Cohort-9</span><h3 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">Ideation Stage Selection</h3><p className="mt-3 text-neutral-300">Associated project: <span className="text-[#ff77df]">Retina – The Third Eye</span></p><span aria-hidden="true" className="absolute -right-4 -top-8 text-[10rem] font-light leading-none text-[#5deaff]/[0.08]">✳</span><span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-2/3 bg-gradient-to-r from-[#caff62] via-[#ff77df] to-transparent shadow-[0_0_16px_rgba(202,255,98,.65)] transition-[width] duration-500 group-hover:w-full"/></Card><Card className="achievement-reveal flex min-h-36 items-center justify-center border-dashed border-white/15 text-center text-sm text-neutral-400">More achievements will be added over time.</Card></div></section>;
}

export function Certifications() {
  const root = useRef<HTMLElement>(null);
  useGsapReveal(root, ".certificate-reveal", "split");
  return <section ref={root} id="certifications" className={`${sectionClass} relative bg-[#111111]/75`}><div className="certificate-reveal"><Heading eyebrow="Learning" title="Certifications" /></div>{certifications.length ? <div className="grid gap-4 sm:grid-cols-2">{certifications.map((cert) => <Card className="certificate-reveal" key={cert.id}><h3 className="font-medium">{cert.name}</h3><p className="mt-2 text-sm text-neutral-400">{cert.issuer}{cert.date ? ` · ${cert.date}` : ""}</p></Card>)}</div> : <Card className="certificate-reveal border-dashed text-center text-neutral-400"><span className="mb-3 inline-block text-2xl text-sun" aria-hidden="true">⌑</span><br/>Certifications will be listed here as they are added.</Card>}</section>;
}

const githubIsPlaceholder = portfolioConfig.social.github.toLowerCase() === "https://github.com/adithya";
const githubRepositories = projects.flatMap((project) => project.githubUrl
  ? [{ name: project.name, url: project.githubUrl }]
  : []);
export function GitHubSection() {
  return <section id="github" className={`${sectionClass} bg-white/[0.02]`}><Heading eyebrow="Open source" title="GitHub" description="Explore my public code and project repositories." /><div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr]"><Card className="flex flex-col items-start justify-center gap-4"><p className="text-sm text-neutral-400">{githubIsPlaceholder ? "Configure the GitHub profile link to show the correct profile." : "Visit my GitHub profile to explore repositories."}</p>{githubIsPlaceholder ? <Button variant="outline" disabled title="Configure a GitHub profile link">Configure GitHub profile link</Button> : <ButtonLink href={portfolioConfig.social.github} variant="outline" icon={<GitBranch size={17} />} target="_blank" rel="noreferrer">Visit GitHub</ButtonLink>}</Card><GitHubRepositories repositories={githubRepositories} /></div></section>;
}

export function Resume() {
  const resumeConfigured = portfolioConfig.resume.filePath.length > 0;
  return <section id="resume" className={sectionClass}><Heading eyebrow="Resume" title="A closer look" description="Preview the resume or download a copy." /><div className="grid gap-5 md:grid-cols-[0.7fr_1.3fr]"><Card className="flex flex-col items-start justify-center">{resumeConfigured ? <ButtonLink href={portfolioConfig.resume.filePath} download="ADITHYA_N_H RESUME.pdf">Download Resume</ButtonLink> : <Button disabled title="Resume file not configured">Download Resume</Button>}<p className="mt-4 text-sm text-neutral-400">PDF resume available to view and download.</p></Card><Card className="min-w-0 overflow-hidden p-2"><iframe title="ADITHYA N H resume preview" src={portfolioConfig.resume.filePath} className="h-[65vh] min-h-96 w-full rounded-xl bg-white" loading="lazy" /></Card></div></section>;
}

export function Contact() {
  const contactLinks = [
    { label: "Email", href: `mailto:${portfolioConfig.social.email}`, icon: Mail },
    { label: "GitHub", href: portfolioConfig.social.github, icon: GitBranch },
    { label: "LinkedIn", href: portfolioConfig.social.linkedin, icon: ExternalLink },
  ];
  return <section id="contact" className={`${sectionClass} bg-white/[0.02]`}><Heading eyebrow="Contact" title="Let's Build Something Together" description="Have a project idea or want to connect? Send a message or reach me through one of these channels." />
    <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
      <div className="space-y-3">{contactLinks.map(({ label, href, icon: Icon }) => <a key={label} href={href} className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 p-4 text-neutral-300 transition hover:border-electric/40 hover:text-white" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}><Icon size={18} className="shrink-0 text-electric" /><span className="min-w-0 flex-1 break-words">{label}</span><ArrowUpRight size={15} className="shrink-0" /></a>)}</div>
      <ContactForm />
    </div>
  </section>;
}

