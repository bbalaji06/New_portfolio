import { Mail } from "lucide-react";
import { SectionShell } from "@/components/layout/SectionShell";
import { Reveal } from "@/components/motion/Reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <SectionShell id="contact" label="contact" title="Get in touch">
      <Reveal className="max-w-2xl space-y-8">
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          {profile.contactNote}
        </p>

        <div className="min-w-0">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 max-w-full items-center gap-3 break-all font-mono text-xl font-medium text-fg underline decoration-line underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-3xl"
          >
            <Mail className="size-6 shrink-0 text-accent" aria-hidden="true" />
            <span>{profile.email}</span>
          </a>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <GitHubIcon className="size-5" aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedInIcon className="size-5" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </SectionShell>
  );
}
