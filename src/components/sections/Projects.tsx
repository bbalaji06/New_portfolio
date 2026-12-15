import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";
import { Tag } from "@/components/ui/Tag";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();

  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(
        (el): el is HTMLElement => el !== null,
      );
      const media = mediaRefs.current.filter(
        (el): el is HTMLDivElement => el !== null,
      );

      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });

        if (reduce) return;

        const nextCard = cards[index + 1];
        if (nextCard) {
          gsap.fromTo(
            card,
            { scale: 1, filter: "brightness(1)" },
            {
              scale: 0.95,
              filter: "brightness(0.6)",
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 85%",
                end: "top 32%",
                scrub: true,
              },
            },
          );
        }

        const frame = media[index];
        if (frame) {
          gsap.fromTo(
            frame,
            { scale: 1.05 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "top 32%",
                scrub: true,
              },
            },
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduce]);

  const totalLabel = String(projects.length).padStart(2, "0");
  const activeLabel = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16 lg:py-20"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 font-mono text-sm text-muted">// projects</p>
          <h2 className="font-mono text-3xl font-medium tracking-tight text-fg sm:text-5xl">
            SELECTED WORK
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            A focused look at full-stack applications built with modern web
            frameworks, APIs, and databases.
          </p>
        </div>

        <div
          aria-live="polite"
          className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-surface px-4 py-2 font-mono text-sm sm:self-end"
        >
          <span className="text-muted">project</span>
          <span className="relative inline-flex h-5 w-6 items-center justify-center overflow-hidden text-accent">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeLabel}
                initial={reduce ? false : { y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduce ? undefined : { y: -12, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="font-medium"
              >
                {activeLabel}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="text-muted">/ {totalLabel}</span>
        </div>
      </div>

      <div className="relative space-y-8 md:space-y-12">
        {projects.map((project, index) => {
          const num = String(index + 1).padStart(2, "0");
          return (
            <article
              key={project.title}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{
                zIndex: index + 10,
                top: `calc(5.5rem + ${index * 0.75}rem)`,
              }}
              className="sticky origin-top rounded-2xl border border-line bg-surface p-5 shadow-[0_16px_48px_rgba(0,0,0,0.65)] will-change-transform sm:p-8 lg:min-h-[72dvh] lg:p-10"
            >
              <div className="grid h-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="overflow-hidden rounded-xl border border-line bg-canvas lg:col-span-6">
                  <div className="relative aspect-video w-full overflow-hidden lg:aspect-[4/3]">
                    {project.image ? (
                      <div
                        ref={(el) => {
                          mediaRefs.current[index] = el;
                        }}
                        className="h-full w-full will-change-transform"
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
                        <div
                          ref={(el) => {
                            mediaRefs.current[index] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(182,255,59,0.1),transparent_60%)]"
                        />
                        <div className="relative flex items-center justify-between">
                          <span className="font-mono text-xs text-accent">
                            ~/projects/
                            {project.title.toLowerCase().replace(/\s+/g, "-")}
                          </span>
                          <span className="font-mono text-xs text-muted">
                            {num}
                          </span>
                        </div>
                        <div className="relative my-auto py-4">
                          <p className="font-mono text-2xl font-medium text-fg sm:text-3xl">
                            {project.title}
                          </p>
                          <p className="mt-2 font-mono text-xs text-muted sm:text-sm">
                            {project.subtitle}
                          </p>
                        </div>
                        <div className="relative flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <Tag key={tech}>{tech}</Tag>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-sm text-accent">
                        {num}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {project.subtitle}
                      </span>
                    </div>

                    <motion.h3
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-3 font-mono text-2xl font-medium text-fg sm:text-3xl lg:text-4xl"
                    >
                      {project.title}
                    </motion.h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-fg/85">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span
                            className="mt-0.5 font-mono text-accent"
                            aria-hidden="true"
                          >
                            -
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </div>
                  </div>

                  {(project.live || project.repo) && (
                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-4">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View live demo for ${project.title}`}
                          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-sm text-fg transition-colors hover:text-accent"
                        >
                          <ExternalLink
                            className="size-4"
                            aria-hidden="true"
                          />
                          <span>live</span>
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View GitHub repository for ${project.title}`}
                          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-accent"
                        >
                          <GitHubIcon className="size-4" aria-hidden="true" />
                          <span>repo</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-mono text-sm text-fg transition-colors hover:border-accent hover:text-accent"
        >
          <span>Explore All Projects</span>
          <ArrowUpRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
