"use client";

import { useMotionValue, useReducedMotion, useSpring, motion } from "framer-motion";
import { GitBranch } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProjectArtwork } from "@/components/graphics/ProjectArtwork";
import type { Project } from "@/types";

export function ProjectCard({ project, onSelect, inactive = false }: { project: Project; onSelect: () => void; inactive?: boolean }) {
  const reducedMotion = useReducedMotion();
  const rotateX = useMotionValue(0), rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 160, damping: 28, mass: 0.65 });
  const smoothY = useSpring(rotateY, { stiffness: 160, damping: 28, mass: 0.65 });
  const tilt = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateX.set(((event.clientY - rect.top) / rect.height - 0.5) * -3);
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 3);
  };
  const reset = () => { rotateX.set(0); rotateY.set(0); };

  return <motion.article onPointerMove={tilt} onPointerLeave={reset} style={{ rotateX: smoothX, rotateY: smoothY, transformPerspective: 900 }} className="group h-full rounded-3xl">
    <Card hoverable glowOnHover className="flex h-full flex-col overflow-hidden p-4 transition-colors duration-500 group-hover:border-flame/40">
      <button type="button" disabled={inactive} tabIndex={inactive ? -1 : undefined} onClick={onSelect} aria-label={`Select ${project.name} project`} className="block w-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun">
        <ProjectArtwork project={project} />
      </button>
      <div className="mt-5 flex items-start justify-between gap-3"><h3 className="max-w-[18rem] text-balance text-xl font-medium leading-snug text-sun"><button type="button" tabIndex={inactive ? -1 : undefined} onClick={onSelect} aria-label={`Show details for ${project.name}`} className="text-left transition-colors hover:text-white focus-visible:rounded-sm">{project.name}</button></h3><Badge variant="status" status={project.status}>{project.status}</Badge></div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-neutral-300">{project.shortDescription}</p>
      <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <Badge key={tag} variant="tech">{tag}</Badge>)}</div>
      {project.achievement && <p className="mt-4 border-l border-flame pl-3 text-xs text-neutral-300">{project.achievement}</p>}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4"><button type="button" tabIndex={inactive ? -1 : undefined} onClick={onSelect} className="text-sm font-medium text-sun transition-colors hover:text-white focus-visible:rounded-sm">Explore project <span aria-hidden="true">↗</span></button><div className="flex flex-wrap items-center gap-3"><a tabIndex={inactive ? -1 : undefined} className="text-sm font-medium text-white hover:text-sun" href={`/projects/${project.slug}`}>View Details <span aria-hidden="true">→</span></a>{project.githubUrl && <a tabIndex={inactive ? -1 : undefined} aria-label={`${project.name} GitHub repository`} className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 hover:text-sun" href={project.githubUrl} target="_blank" rel="noreferrer"><GitBranch aria-hidden="true" size={15} /> GitHub</a>}</div></div>
    </Card>
  </motion.article>;
}
