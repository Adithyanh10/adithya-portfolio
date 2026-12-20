import { ArrowUpRight, ExternalLink, GitBranch, Mail } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { ContactForm } from "@/components/ui/ContactForm";
import { useRef } from "react";
import { useGsapReveal } from "@/lib/useGsapReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { TiltCard } from "@/components/animations/TiltCard";

export function ContactSection() {
  const root = useRef<HTMLElement>(null);
  useGsapReveal(root, ".contact-reveal", "portal");
  const contactLinks = [
    { label: "Email", href: `mailto:${portfolioConfig.social.email}`, icon: Mail },
    { label: "GitHub", href: portfolioConfig.social.github, icon: GitBranch },
    { label: "LinkedIn", href: portfolioConfig.social.linkedin, icon: ExternalLink },
  ];

  return (
    <section
      ref={root}
      id="contact"
      aria-labelledby="contact-heading"
      className="film-grain relative isolate scroll-mt-20 overflow-hidden bg-[#111111]/75 px-6 py-section"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 h-[34rem] w-[34rem] rounded-full bg-blood/20 blur-[120px]" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="contact-reveal mb-3 text-sm font-medium uppercase tracking-[0.2em] text-flame">
            Contact
          </p>
          <h2 id="contact-heading" className="contact-reveal text-balance text-h2 font-semibold leading-[1.12] tracking-normal text-sun">
            <TextReveal text="Let's Build Something Together" by="word" />
          </h2>
          <p className="contact-reveal mt-4 text-neutral-400">
            Have a project idea or want to connect? Send a message or reach me
            through one of these channels.
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {contactLinks.map(({ label, href, icon: Icon }) => (
              <TiltCard key={label} className="contact-reveal">
              <a
                href={href}
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-black/25 p-4 text-neutral-300 transition duration-300 hover:border-flame/50 hover:text-white"
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
              >
                <Icon size={18} className="shrink-0 text-sun transition group-hover:text-flame" />
                <span className="min-w-0 flex-1 break-words">{label}</span>
                <ArrowUpRight size={15} className="ml-auto shrink-0" />
              </a>
              </TiltCard>
            ))}
          </div>
          <div className="contact-reveal rounded-3xl border border-white/10 bg-black/25 p-5 sm:p-7"><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}
