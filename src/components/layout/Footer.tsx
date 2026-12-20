"use client";

import { useEffect, useState } from "react";
import { GitBranch, ExternalLink, Mail } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const links = [
  { href: portfolioConfig.social.github, label: "GitHub", icon: GitBranch },
  { href: portfolioConfig.social.linkedin, label: "LinkedIn", icon: ExternalLink },
  { href: `mailto:${portfolioConfig.social.email}`, label: "Email", icon: Mail },
];
const primarySections = [["About", "about"], ["Education", "education"], ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"], ["Achievements", "achievements"], ["Certifications", "certifications"]] as const;
const secondarySections = [["Resume", "resume"], ["Contact", "contact"], ["GitHub", "github"]] as const;

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});
const timeFormatter = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "Asia/Kolkata",
});

export function Footer() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return <footer className="relative z-10 border-t border-white/10 px-6 py-10">
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
      <div><p className="font-semibold tracking-widest">{portfolioConfig.personal.name}</p><p className="mt-1 text-sm text-neutral-400">Software Developer | AI/ML Engineer</p></div>
      <nav aria-label="Footer navigation" className="flex w-full max-w-3xl flex-col items-center gap-3 text-xs text-neutral-400">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">{primarySections.map(([label, id]) => <a key={id} href={`/#${id}`} className="hover:text-white">{label}</a>)}</div>
        <div data-footer-secondary-links className="flex flex-wrap justify-center gap-x-5 gap-y-2">{secondarySections.map(([label, id]) => <a key={id} href={`/#${id}`} className="hover:text-white">{label}</a>)}</div>
      </nav>
      <div className="flex gap-5">{links.map(({ href, label, icon: Icon }) => <a key={label} href={href} aria-label={label} className="text-neutral-400 transition hover:text-electric" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}><Icon size={18} /></a>)}</div>
      <p className="text-sm text-neutral-400" aria-label="Current date and time in India Standard Time">
        IST · {now ? <time data-ist-clock dateTime={now.toISOString()}>{dateFormatter.format(now)} · {timeFormatter.format(now)}</time> : <span data-ist-clock>Loading date and time…</span>}
      </p>
      <p className="text-sm text-neutral-400">© {new Date().getFullYear()} {portfolioConfig.personal.name}</p>
    </div>
  </footer>;
}
