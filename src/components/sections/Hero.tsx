import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { LinkButton } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { useTypewriter } from "@/hooks/useTypewriter";
import { HeroTerminal } from "./HeroTerminal";

export function Hero() {
  const typed = useTypewriter(profile.tagline, 32);

  return (
    <section
      id="hero"
      className="mx-auto flex min-h-dvh w-full max-w-6xl items-center px-5 pt-24 pb-12 sm:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <Stagger className="lg:col-span-7">
          <StaggerItem>
            <p className="mb-4 font-mono text-sm text-accent sm:text-base">
              $ whoami
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="font-mono text-4xl font-medium tracking-tight text-fg sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-5 font-mono text-base leading-relaxed text-muted sm:text-lg">
              <span className="sr-only">{profile.tagline}</span>
              <span aria-hidden="true">
                {typed}
                <span className="ml-0.5 text-accent animate-[blink_1s_steps(2)_infinite]">
                  ▋
                </span>
              </span>
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <LinkButton href="#projects" variant="primary">
                view projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="#contact" variant="secondary">
                contact me
              </LinkButton>
            </div>
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.2} className="lg:col-span-5">
          <HeroTerminal />
        </Reveal>
      </div>
    </section>
  );
}
