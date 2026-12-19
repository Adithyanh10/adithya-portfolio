"use client";

import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";

const loadingSection = () => (
  <div className="mx-auto min-h-72 max-w-7xl px-6 py-section" role="status" aria-label="Loading portfolio section" aria-live="polite">
    <div className="h-8 w-48 animate-pulse rounded-lg bg-white/[0.05]" />
    <div className="mt-6 h-48 animate-pulse rounded-3xl bg-white/[0.03]" />
  </div>
);

const About = dynamic(() => import("@/components/sections/ContentSections").then((mod) => mod.About), { loading: loadingSection });
const Education = dynamic(() => import("@/components/sections/ContentSections").then((mod) => mod.Education), { loading: loadingSection });
const Skills = dynamic(() => import("@/components/sections/ContentSections").then((mod) => mod.Skills), { loading: loadingSection });
const Projects = dynamic(() => import("@/components/sections/ContentSections").then((mod) => mod.Projects), { loading: loadingSection });
const Experience = dynamic(() => import("@/components/sections/ContentSections").then((mod) => mod.Experience), { loading: loadingSection });
const Achievements = dynamic(() => import("@/components/sections/ContentSections").then((mod) => mod.Achievements), { loading: loadingSection });
const Certifications = dynamic(() => import("@/components/sections/ContentSections").then((mod) => mod.Certifications), { loading: loadingSection });
const GitHubSection = dynamic(() => import("@/components/sections/GitHub").then((mod) => mod.GitHubSection), { loading: loadingSection });
const ResumeSection = dynamic(() => import("@/components/sections/Resume").then((mod) => mod.ResumeSection), { loading: loadingSection });
const ContactSection = dynamic(() => import("@/components/sections/Contact").then((mod) => mod.ContactSection), { loading: loadingSection });

export default function Home() {
  return <>
    <Hero />
    <About />
    <Education />
    <Skills />
    <Projects />
    <Experience />
    <Achievements />
    <Certifications />
    <GitHubSection />
    <ResumeSection />
    <ContactSection />
  </>;
}
