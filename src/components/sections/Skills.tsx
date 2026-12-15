import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Code2,
  Compass,
  Database,
  FlaskConical,
  Globe,
  Layout,
  Rocket,
  Server,
} from "lucide-react";
import {
  siCss,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPandas,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siScikitlearn,
  siSupabase,
  siTailwindcss,
  type SimpleIcon,
} from "simple-icons";
import { SectionShell } from "@/components/layout/SectionShell";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import {
  developmentWorkflow,
  skillGroups,
  type CategoryIconKey,
  type SkillIconKey,
  type WorkflowStep,
} from "@/data/skills";

const SIMPLE_ICONS: Partial<Record<SkillIconKey, SimpleIcon>> = {
  react: siReact,
  nextjs: siNextdotjs,
  javascript: siJavascript,
  html5: siHtml5,
  css: siCss,
  tailwind: siTailwindcss,
  nodejs: siNodedotjs,
  express: siExpress,
  python: siPython,
  fastapi: siFastapi,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  supabase: siSupabase,
  git: siGit,
  github: siGithub,
  postman: siPostman,
  scikitlearn: siScikitlearn,
  pandas: siPandas,
  gemini: siGooglegemini,
};

function CategoryIcon({ type }: { type: CategoryIconKey }) {
  const props = { className: "size-4 text-accent", "aria-hidden": true as const };
  switch (type) {
    case "frontend":
      return <Layout {...props} />;
    case "backend":
      return <Server {...props} />;
    case "database":
      return <Database {...props} />;
    case "ai":
      return <BrainCircuit {...props} />;
  }
}

function TechIcon({ icon }: { icon: SkillIconKey }) {
  const si = SIMPLE_ICONS[icon];
  if (si) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-3.5 shrink-0 text-muted transition-all duration-200 group-hover:scale-110 group-hover:text-accent"
      >
        <path d={si.path} />
      </svg>
    );
  }
  if (icon === "rest") {
    return (
      <Globe
        aria-hidden="true"
        className="size-3.5 shrink-0 text-muted transition-all duration-200 group-hover:scale-110 group-hover:text-accent"
      />
    );
  }
  return (
    <Bot
      aria-hidden="true"
      className="size-3.5 shrink-0 text-muted transition-all duration-200 group-hover:scale-110 group-hover:text-accent"
    />
  );
}

function WorkflowIcon({ step }: { step: WorkflowStep["key"] }) {
  const props = { className: "size-3.5 text-accent", "aria-hidden": true as const };
  switch (step) {
    case "plan":
      return <Compass {...props} />;
    case "develop":
      return <Code2 {...props} />;
    case "test":
      return <FlaskConical {...props} />;
    case "deploy":
      return <Rocket {...props} />;
  }
}

export function Skills() {
  const reduce = useReducedMotion();

  return (
    <SectionShell id="skills" label="skills" title="Technical skills">
      <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <StaggerItem key={group.category} className="flex">
            <motion.div
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <div className="mb-4 flex items-center gap-2">
                <CategoryIcon type={group.icon} />
                <h3 className="font-mono text-sm font-medium text-fg">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill.name}
                    className="group inline-flex items-center gap-2 rounded-md border border-line bg-canvas px-2.5 py-1.5 font-mono text-xs text-fg/90 transition-colors hover:border-accent/50 hover:text-fg"
                  >
                    <TechIcon icon={skill.icon} />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={0.15} className="mt-8">
        <div className="flex flex-col gap-4 rounded-lg border border-line bg-surface/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-muted">
            // my development workflow
          </span>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {developmentWorkflow.map((step, idx) => (
              <Fragment key={step.key}>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-fg">
                  <WorkflowIcon step={step.key} />
                  <span>{step.label}</span>
                </span>
                {idx < developmentWorkflow.length - 1 && (
                  <ArrowRight
                    className="size-3.5 text-muted"
                    aria-hidden="true"
                  />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
