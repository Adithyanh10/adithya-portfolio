"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/types";

export function ProjectArtwork({ project, compact = false, active = false }: { project: Project; compact?: boolean; active?: boolean }) {
  const reducedMotion = useReducedMotion() ?? false;
  const { accent, secondary, deep, glow, effect } = project.theme;
  const common = { fill: "none", stroke: accent, strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const yellow = { fill: "none", stroke: secondary, strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const particleMotion = effect === "fire"
    ? { x: [0, 3, -2, 0], y: [0, -9, -2, 0], opacity: [0.25, 0.75, 0.4, 0.25] }
    : effect === "ice"
      ? { x: [0, -2, 2, 0], y: [0, 4, 0], opacity: [0.2, 0.7, 0.2] }
      : effect === "wave" || effect === "breeze"
        ? { x: [0, 6, 0], opacity: [0.2, 0.65, 0.2] }
        : effect === "growth"
          ? { y: [0, -7, 0], scale: [0.7, 1.15, 0.7], opacity: [0.2, 0.65, 0.2] }
          : effect === "scan" || effect === "grid"
            ? { x: [0, 3, 0], opacity: [0.18, 0.6, 0.18] }
            : { x: [0, 3, 0], y: [0, -4, 0], opacity: [0.2, 0.65, 0.2] };
  const particles = Array.from({ length: 12 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 12;
    const radius = compact ? 37 : 41;
    return {
      left: `${50 + Math.cos(angle) * radius}%`,
      top: `${50 + Math.sin(angle) * radius}%`,
      delay: index * 0.11,
    };
  });
  let graphic;
  switch (project.slug) {
    case "wildguard-ai":
      graphic = <><path d="M36 114 70 76l22 9 18-25 29 37-17 9-18-17-21 26-23-10-14 17z" {...yellow}/><rect x="55" y="45" width="82" height="74" rx="2" {...common}/><path d="M55 59V45h14M123 45h14v14M55 105v14h14M123 119h14v-14" {...common}/><circle cx="98" cy="72" r="3" fill={secondary}/></>;
      break;
    case "policysevak-ai":
      graphic = <><rect x="37" y="44" width="52" height="32" rx="5" {...common}/><rect x="99" y="44" width="52" height="32" rx="5" {...yellow}/><rect x="68" y="96" width="52" height="32" rx="5" {...common}/><path d="M63 76v9h62v-9M94 85v11" {...yellow}/><path d="M49 61h27M111 61h28M80 112h27" stroke={secondary} strokeWidth="2"/></>;
      break;
    case "neuromail":
      graphic = <><path d="M36 58h116v72H36z" {...common}/><path d="m38 62 56 40 56-40" {...yellow}/><circle cx="128" cy="47" r="8" fill={accent}/><path d="M128 37V28m-7 13-7-5m21 5 7-5" {...common}/><path d="M52 115h42" {...yellow}/></>;
      break;
    case "autonomous-network-ai":
      graphic = <><path d="m51 59 41-22 48 24-10 48-46 19-39-28z" {...common}/><path d="m51 59 33 41 56-39M84 100l-1 28m1-28 46 9M92 37l-8 63" {...yellow}/>{[[51,59],[92,37],[140,61],[130,109],[83,128],[45,100]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="5" fill={i===2?secondary:accent}/>)}</>;
      break;
    case "retina-the-third-eye":
      graphic = <><path d="M28 86s27-34 66-34 66 34 66 34-27 34-66 34-66-34-66-34z" {...common}/><circle cx="94" cy="86" r="23" {...yellow}/><circle cx="94" cy="86" r="8" fill={accent}/><path d="M94 29v18m0 78v18M36 86H18m152 0h-18" {...yellow}/></>;
      break;
    case "smart-aqi-health-impact-analysis-system":
      graphic = <><path d="M36 123h116" {...common}/>{[0,1,2,3,4].map((n)=><rect key={n} x={46+n*20} y={108-n*13} width="9" height={15+n*13} fill={n===4?secondary:accent} opacity={0.7+n*0.05}/>)}<path d="M38 86c14-15 27 15 42 0s27 15 42 0 24 5 31 0" {...yellow}/><circle cx="94" cy="50" r="19" stroke={deep} strokeWidth="13" fill="none"/></>;
      break;
    case "intelligent-noise-pattern-pollution-monitor":
      graphic = <><path d="M24 86h22l11-24 14 50 13-36 14 18 12-40 14 60 13-28 11 20h22" {...common}/><circle cx="94" cy="86" r="48" stroke={deep} strokeWidth="1" fill="none"/><path d="M94 26v18m0 84v18M34 86h18m84 0h18" {...yellow}/></>;
      break;
    case "geospatial-file-measurement-api":
      graphic = <><path d="M35 54 84 34l63 21-12 67-67 15-34-37z" {...common}/><path d="m35 54 33 46 79-45M68 100l0 37m0-37 67 22M84 34l-16 66" {...yellow}/><circle cx="68" cy="100" r="4" fill={secondary}/></>;
      break;
    case "crop-recommendation-system":
      graphic = <><path d="M94 126V71m0 26c0-26-23-39-42-31 4 20 20 32 42 31zm0-16c1-22 20-35 40-29-4 19-20 29-40 29z" {...common}/><path d="M47 128h94M54 138h80M63 148h62" {...yellow}/><circle cx="94" cy="49" r="14" stroke={deep} strokeWidth="7" fill="none"/></>;
      break;
    case "face-detection-system":
      graphic = <><rect x="52" y="33" width="84" height="108" rx="34" {...common}/><path d="M72 72h14m21 0h14M77 91h38l-19 13z" {...yellow}/><path d="M43 48V34h15m77 0h15v15M43 127v14h15m77 0h15v-14" {...common}/><circle cx="79" cy="71" r="2.5" fill={secondary}/><circle cx="115" cy="71" r="2.5" fill={secondary}/></>;
      break;
    case "mnist-digit-recognition":
      graphic = <><path d="M79 55c1-18 43-21 42-1 0 11-13 20-28 29-13 8-21 17-20 30h50" {...yellow} strokeWidth="4"/><path d="M48 45h92v87H48z" stroke={deep} strokeWidth="1" fill="none"/><path d="M48 74h92M48 103h92M79 45v87m31-87v87" stroke={secondary} strokeOpacity=".2" strokeWidth="1"/></>;
      break;
    case "cifar-10-image-classification":
      graphic = <>{Array.from({length:16},(_,i)=><rect key={i} x={47+(i%4)*25} y={42+Math.floor(i/4)*25} width="19" height="19" fill={(i%5===0)?secondary:accent} opacity={0.16+(i%4)*0.13} stroke={secondary} strokeOpacity=".3"/>)}<circle cx="97" cy="91" r="18" stroke={secondary} strokeWidth="1.4" fill="none"/><path d="M97 63v10m0 36v10m-28-28h10m36 0h10" {...common}/></>;
      break;
    default:
      graphic = <><path d="M39 128h116M48 116l20-21 18 9 26-38 16 13 16-30" {...common}/><path d="M48 46h102M48 61h52" {...yellow}/><circle cx="112" cy="66" r="4" fill={secondary}/><path d="M49 137v-6m28 6v-6m28 6v-6m28 6v-6" {...common}/></>;
  }

  return <div data-project-effect={effect} className={`project-art group/artwork relative isolate overflow-hidden rounded-2xl border bg-[#0b0b0b] ${compact ? "h-36" : "h-64"}`} style={{ borderColor: `${accent}55`, background: `radial-gradient(ellipse at 50% 45%, ${glow}, transparent 68%), linear-gradient(140deg, ${deep}, #0b0b0b 72%)` }} aria-label={`Original visual motif for ${project.name}`} role="img">
    <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 45%, ${glow}, transparent 63%)` }} />
    {active && !reducedMotion && particles.map((particle, index) => <motion.span
      key={`particle-${index}`}
      aria-hidden="true"
      className="pointer-events-none absolute z-10 h-1 w-1 rounded-full"
      style={{ left: particle.left, top: particle.top, backgroundColor: index % 3 === 0 ? secondary : accent, boxShadow: `0 0 9px ${glow}` }}
      animate={particleMotion}
      transition={{ duration: effect === "ice" ? 2.8 : 2 + (index % 4) * 0.35, repeat: Infinity, ease: "easeInOut", delay: particle.delay }}
    />)}
    <motion.svg
      viewBox="0 0 188 172"
      aria-hidden="true"
      style={{ transformStyle: "preserve-3d" }}
      animate={active && !reducedMotion ? { rotateY: [0, 10, -8, 0], rotateX: [0, -4, 5, 0], scale: [1, 1.035, 1] } : undefined}
      transition={active && !reducedMotion ? { duration: 7, repeat: Infinity, ease: "easeInOut" } : undefined}
      whileHover={reducedMotion ? undefined : { rotateY: 8, rotateX: -4, scale: 1.04 }}
      whileTap={reducedMotion ? undefined : { rotateY: -10, scale: 0.98 }}
      className="relative h-full w-full"
    >
      <title>{`${project.name} visual motif`}</title><path d="M0 86h188M94 0v172" stroke={secondary} strokeOpacity=".045"/><g>{graphic}</g><text x="14" y="161" fill="#929292" fontSize="7" letterSpacing="2">{project.category.toUpperCase()} / 01</text>
    </motion.svg>
    <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-1/3 transition-[width] duration-500 group-hover/artwork:w-full" style={{ backgroundColor: accent, boxShadow: `0 0 12px ${glow}` }} />
  </div>;
}
