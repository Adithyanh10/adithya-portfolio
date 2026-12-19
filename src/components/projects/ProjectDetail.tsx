"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectArtwork } from "@/components/graphics/ProjectArtwork";

export function ProjectDetail({ project }: { project: Project }) {
  return <article className="film-grain relative mx-auto min-h-[70vh] max-w-5xl px-6 pb-20 pt-24 sm:pb-24 sm:pt-28">
    <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white"><ArrowLeft size={16} /> Back to projects</Link>
    <div className="mt-12 flex flex-wrap items-center gap-3"><Badge variant="status" status={project.status}>{project.status}</Badge><Badge style={{ borderColor: `${project.theme.accent}66`, color: project.theme.secondary }}>{project.category}</Badge><Badge style={{ borderColor: `${project.theme.accent}55`, backgroundColor: `${project.theme.deep}99`, color: project.theme.accent }}>{project.theme.effect} visual</Badge></div>
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center"><div><h1 key={project.slug} className="max-w-3xl text-balance text-h1 font-semibold leading-[1.08] tracking-normal" style={{ color: project.theme.secondary }}>{project.name}</h1>
    <p className="mt-6 text-lg leading-relaxed text-neutral-300">{project.fullDescription}</p>
    {project.achievement && <p className="mt-6 border-l-2 pl-4 text-neutral-300" style={{ borderColor: project.theme.accent }}>{project.achievement}</p>}</div><ProjectArtwork project={project} active /></div>
    <div className="mt-10 flex flex-wrap gap-3">{project.githubUrl ? <ButtonLink href={project.githubUrl} variant="outline" target="_blank" rel="noreferrer" icon={<ExternalLink size={16} />}>GitHub</ButtonLink> : <span className="rounded-full border border-white/10 px-5 py-3 text-sm text-neutral-400">GitHub link not provided</span>}{project.liveUrl ? <ButtonLink href={project.liveUrl} variant="outline" target="_blank" rel="noreferrer">Live demo</ButtonLink> : <span className="rounded-full border border-white/10 px-5 py-3 text-sm text-neutral-400">Live demo not provided</span>}</div>
  </article>;
}
