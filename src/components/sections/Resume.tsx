import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { SectionShell } from "@/components/layout/SectionShell";
import { Reveal } from "@/components/motion/Reveal";
import { resumeData } from "@/data/resume";

export function Resume() {
  const reduce = useReducedMotion();

  return (
    <SectionShell
      id="resume"
      label={resumeData.sectionLabel}
      title={resumeData.heading}
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
          <div className="max-w-xl space-y-5">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {resumeData.description}
            </p>

            <div className="inline-flex items-center gap-3 rounded-xl border border-line bg-canvas px-4 py-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-accent">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-mono text-sm font-medium text-fg">
                  {resumeData.fileName}
                </p>
                <p className="font-mono text-xs text-muted">
                  {resumeData.fileType} Document
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <motion.a
              href={resumeData.fileUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={reduce ? undefined : { y: -2 }}
              transition={{ duration: 0.15 }}
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line bg-canvas px-5 py-2.5 font-mono text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <span>View Resume</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              href={resumeData.fileUrl}
              download={resumeData.fileName}
              whileHover={reduce ? undefined : { y: -2 }}
              transition={{ duration: 0.15 }}
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-canvas transition-colors hover:bg-accent/90"
            >
              <span>Download Resume</span>
              <Download
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
