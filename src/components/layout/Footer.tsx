import { GitBranch, ExternalLink, Mail } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const links = [
  { href: portfolioConfig.social.github, label: "GitHub", icon: GitBranch },
  { href: portfolioConfig.social.linkedin, label: "LinkedIn", icon: ExternalLink },
  { href: `mailto:${portfolioConfig.social.email}`, label: "Email", icon: Mail },
];
const sections = [["About", "about"], ["Education", "education"], ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"], ["Achievements", "achievements"], ["Certifications", "certifications"], ["GitHub", "github"], ["Resume", "resume"], ["Contact", "contact"]] as const;

export function Footer() {
  return <footer className="relative z-10 border-t border-white/10 px-6 py-10">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div><p className="font-semibold tracking-widest">{portfolioConfig.personal.name}</p><p className="mt-1 text-sm text-neutral-400">Software Developer | AI/ML Engineer</p></div>
      <nav aria-label="Footer navigation" className="flex max-w-xl flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-neutral-400 sm:justify-end">{sections.map(([label, id]) => <a key={id} href={`/#${id}`} className="hover:text-white">{label}</a>)}</nav>
      <div className="flex gap-5">{links.map(({ href, label, icon: Icon }) => <a key={label} href={href} aria-label={label} className="text-neutral-400 transition hover:text-electric" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}><Icon size={18} /></a>)}</div>
      <p className="text-sm text-neutral-400">© {new Date().getFullYear()} {portfolioConfig.personal.name}</p>
    </div>
  </footer>;
}
