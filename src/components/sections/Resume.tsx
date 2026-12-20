"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, FileText, Mail, X } from "lucide-react";
import { createPortal } from "react-dom";
import { portfolioConfig } from "@/config/portfolio";
import { ButtonLink } from "@/components/ui/Button";
import { useGsapReveal } from "@/lib/useGsapReveal";

export function ResumeSection() {
  const root = useRef<HTMLElement>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion() ?? false;
  useGsapReveal(root, ".resume-reveal", "expose");

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    if (!previewOpen) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewOpen(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [previewOpen]);

  const resumePath = portfolioConfig.resume.filePath;
  const isPlaceholder = resumePath.length === 0;

  return (
    <section
      ref={root}
      id="resume"
      aria-labelledby="resume-heading"
      className="scroll-mt-20 px-6 py-section"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="resume-reveal mb-3 text-sm font-medium uppercase tracking-[0.2em] text-flame">
            Experience summary
          </p>
          <h2 id="resume-heading" className="resume-reveal text-h2 font-semibold text-sun">
            Resume
          </h2>
        </div>

        <motion.button
          type="button"
          disabled={isPlaceholder}
          aria-label="Open resume preview"
          onClick={() => setPreviewOpen(true)}
          whileHover={reduceMotion || isPlaceholder ? undefined : { y: -7, scale: 1.025 }}
          whileTap={reduceMotion || isPlaceholder ? undefined : { scale: 0.98 }}
          className="resume-reveal group relative mx-auto flex w-full max-w-sm flex-col items-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#211015] via-[#111111] to-[#080808] px-8 py-10 text-center shadow-[0_0_50px_rgba(255,37,37,.08)] transition-colors hover:border-flame/50 hover:shadow-[0_0_55px_rgba(255,37,37,.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-dashed border-flame/15 transition-colors group-hover:border-flame/35" />
          <span className="relative grid h-36 w-48 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#38131b] via-[#171014] to-black shadow-[inset_0_1px_18px_rgba(255,255,255,.07),0_16px_34px_rgba(0,0,0,.5)]">
            <Mail aria-hidden="true" className="h-20 w-20 text-rose-100 drop-shadow-[0_0_14px_rgba(255,80,100,.42)]" strokeWidth={1.2} />
            <span aria-hidden="true" className="absolute bottom-7 left-1/2 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-rose-200/50 bg-gradient-to-br from-rose-400 via-red-600 to-red-950 text-[10px] font-bold tracking-widest text-white shadow-[0_0_18px_rgba(255,37,37,.7)]">
              AN
            </span>
          </span>
          <span className="relative mt-6 text-sm font-medium tracking-wide text-neutral-300 transition-colors group-hover:text-white">
            {isPlaceholder ? "Resume preview coming soon" : "Click on this Mail"}
          </span>
          <span className="relative mt-2 text-xs text-neutral-500">
            Open the sealed letter to view my resume
          </span>
        </motion.button>

        {isPlaceholder && <p className="mt-4 text-center text-xs text-neutral-500">The resume file is not available yet.</p>}

        {portalRoot && createPortal(
          <AnimatePresence>
            {previewOpen && !isPlaceholder && (
              <motion.div
              className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              onClick={(event) => {
                if (event.target === event.currentTarget) setPreviewOpen(false);
              }}
              >
                <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="resume-preview-title"
                className="flex h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-flame/30 bg-[#0b0b0d] shadow-[0_0_80px_rgba(255,37,37,.18)]"
                initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.99 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                >
                  <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-gradient-to-r from-[#211015] to-[#0b0b0d] px-4 py-3 sm:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-flame/25 bg-flame/10 text-flame">
                        <FileText aria-hidden="true" size={19} />
                      </span>
                      <div className="min-w-0">
                        <h3 id="resume-preview-title" className="truncate text-sm font-semibold text-white sm:text-base">Resume preview</h3>
                        <p className="text-xs text-neutral-500">ADITHYA N H · PDF</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <ButtonLink href={resumePath} download="ADITHYA_N_H RESUME.pdf" variant="outline" icon={<Download size={15} />} className="px-3 py-2 text-xs">
                        <span className="hidden sm:inline">Download</span>
                      </ButtonLink>
                      <button
                        type="button"
                        aria-label="Close resume preview"
                        onClick={() => setPreviewOpen(false)}
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-neutral-300 transition hover:border-flame/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-flame"
                      >
                        <X aria-hidden="true" size={18} />
                      </button>
                    </div>
                  </header>
                  <div className="min-h-0 flex-1 bg-neutral-800 p-1 sm:p-3">
                    <iframe
                      title="ADITHYA N H resume preview"
                      src={resumePath}
                      className="h-full min-h-0 w-full rounded-xl bg-white"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          portalRoot,
        )}
      </div>
    </section>
  );
}
