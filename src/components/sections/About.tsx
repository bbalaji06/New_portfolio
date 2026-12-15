import { Award, Briefcase, GraduationCap } from "lucide-react";
import { SectionShell } from "@/components/layout/SectionShell";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { profile } from "@/data/profile";

export function About() {
  const { experience, education, certifications } = profile;

  return (
    <SectionShell id="about" label="about" title="About me">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-12">
        <div className="space-y-5 md:col-span-7">
          {profile.bio.map((paragraph, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <p className="text-base leading-relaxed text-fg/90 sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <ul className="space-y-2.5 pt-2">
              {profile.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted sm:text-base"
                >
                  <span className="mt-1 font-mono text-accent" aria-hidden="true">
                    &gt;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="space-y-5 md:col-span-5">
          <Reveal delay={0.1}>
            <Card>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Briefcase className="size-4" aria-hidden="true" />
                <span>Experience</span>
              </div>
              <h3 className="font-mono text-base font-medium text-fg">
                {experience.role}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {experience.company} · {experience.location}
              </p>
              <p className="mt-0.5 font-mono text-xs text-muted">
                {experience.period}
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.2}>
            <Card>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <GraduationCap className="size-4" aria-hidden="true" />
                <span>Education</span>
              </div>
              <h3 className="font-mono text-base font-medium text-fg">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm text-muted">{education.institution}</p>
              <p className="mt-1 font-mono text-xs text-muted">
                {education.period} · {education.score}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <Tag key={course}>{course}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.3}>
            <Card>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Award className="size-4" aria-hidden="true" />
                <span>Certification</span>
              </div>
              {certifications.map((cert) => (
                <p key={cert} className="text-sm text-fg/90">
                  {cert}
                </p>
              ))}
            </Card>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
