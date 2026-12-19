import { Download, FileText } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { useRef } from "react";
import { useGsapReveal } from "@/lib/useGsapReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function ResumeSection() {
  const root = useRef<HTMLElement>(null);
  useGsapReveal(root, ".resume-reveal", "expose");
  const resumePath = portfolioConfig.resume.filePath;
  const isPlaceholder = resumePath.includes("adithya-nh-resume");

  return (
    <section
      ref={root}
      id="resume"
      aria-labelledby="resume-heading"
      className="scroll-mt-20 px-6 py-section"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-flame">
            Experience summary
          </p>
          <h2 id="resume-heading" className="text-h2 font-semibold text-sun">
            Resume
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
          <div className="resume-reveal film-grain relative flex min-h-72 items-center justify-center overflow-hidden rounded-3xl border border-dashed border-white/15 bg-charcoal/40">
            <div className="text-center">
              <FileText className="mx-auto text-sun" size={44} />
              <p className="mt-4 font-medium text-neutral-300">
                Resume preview
              </p>
              <p className="mt-2 text-sm text-neutral-400">
                PDF preview coming soon
              </p>
            </div>
          </div>

          <div className="resume-reveal rounded-3xl border border-flame/15 bg-charcoal p-6">
            <h3 className="text-h3 font-semibold">Download a copy</h3>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Get the latest PDF version of Adithya&apos;s resume.
            </p>
            {isPlaceholder ? <Button
              variant="primary"
              icon={<Download size={18} />}
              className="mt-6 w-full"
              disabled={isPlaceholder}
              title={
                isPlaceholder
                  ? "Resume is coming soon"
                  : "Download resume"
              }
            >
              Download Resume
            </Button> : <MagneticButton><ButtonLink href={resumePath} download icon={<Download size={18} />} className="mt-6 w-full" title="Download resume">Download Resume</ButtonLink></MagneticButton>}
            {isPlaceholder && (
              <p className="mt-3 text-xs text-neutral-400">
                The resume file is not available yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
