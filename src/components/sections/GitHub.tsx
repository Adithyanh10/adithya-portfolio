import { GitBranch } from "lucide-react";
import { useRef } from "react";
import { portfolioConfig } from "@/config/portfolio";
import { GitHubRepositories } from "@/components/projects/GitHubRepositories";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useGsapReveal } from "@/lib/useGsapReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { projects } from "@/data/projects";

const repositories = projects.flatMap((project) => project.githubUrl
  ? [{ name: project.name, url: project.githubUrl }]
  : []);

export function GitHubSection() {
  const root = useRef<HTMLElement>(null);
  useGsapReveal(root, ".github-reveal", "sweep");
  const isPlaceholder = portfolioConfig.social.github.toLowerCase() === "https://github.com/adithya";
  return (
    <section
      ref={root}
      id="github"
      aria-labelledby="github-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#111111]/75 px-6 py-section"
    >
      <span aria-hidden="true" className="pointer-events-none absolute -right-10 top-20 h-64 w-64 rounded-full border border-flame/10" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-flame">
              Open source
            </p>
            <h2 id="github-heading" className="text-h2 font-semibold text-sun">
              <TextReveal text="GitHub" by="character" />
            </h2>
          </div>
          <div className="github-reveal flex flex-col items-start gap-2">
            {isPlaceholder ? (
              <Button variant="outline" disabled title="GitHub profile link not configured">
                Profile link not configured
              </Button>
            ) : (
              <ButtonLink
                href={portfolioConfig.social.github}
                target="_blank"
                rel="noreferrer"
                icon={<GitBranch size={18} />}
              >
                View GitHub Profile
              </ButtonLink>
            )}
            {isPlaceholder && <span className="text-xs text-sun/80">Profile URL is a placeholder — update it in portfolio config.</span>}
          </div>
        </div>
        <div className="github-reveal"><GitHubRepositories repositories={repositories} /></div>
      </div>
    </section>
  );
}
