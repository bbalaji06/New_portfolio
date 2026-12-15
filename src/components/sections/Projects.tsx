import { ExternalLink } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { GitHubIcon } from "@/components/ui/Icons";
import { Tag } from "@/components/ui/Tag";
import { projects, type Project } from "@/data/projects";
import { ProjectsHorizontal } from "./ProjectsHorizontal";

export function ProjectCardContent({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-sm text-accent">
          {String(index + 1).padStart(2, "0")}
        </p>
        <span className="font-mono text-xs text-muted">{project.subtitle}</span>
      </div>

      <h3 className="mt-3 font-mono text-2xl font-medium text-fg">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        {project.description}
      </p>

      <ul className="mt-4 space-y-1.5 text-sm text-fg/85">
        {project.highlights.map((point) => (
          <li key={point} className="flex items-start gap-2">
            <span className="mt-0.5 font-mono text-accent" aria-hidden="true">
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
              <ExternalLink className="size-4" aria-hidden="true" />
              live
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
              repo
            </a>
          )}
        </div>
      )}
    </>
  );
}

function ProjectsGrid() {
  return (
    <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project, i) => (
        <StaggerItem key={project.title} className="flex">
          <article className="flex w-full flex-col justify-between rounded-lg border border-line bg-surface p-6">
            <div>
              <ProjectCardContent project={project} index={i} />
            </div>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function Projects() {
  return (
    <section id="projects" className="w-full py-12 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="mb-3 font-mono text-sm text-muted">// projects</p>
        <h2 className="mb-8 font-mono text-3xl font-medium sm:text-4xl">
          Selected work
        </h2>

        <div className="lg:hidden">
          <ProjectsGrid />
        </div>
      </div>

      <div className="hidden lg:block">
        <ProjectsHorizontal />
      </div>
    </section>
  );
}
