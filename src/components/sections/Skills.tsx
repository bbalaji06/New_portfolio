import { SectionShell } from "@/components/layout/SectionShell";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <SectionShell id="skills" label="skills" title="Technical skills">
      <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <StaggerItem key={group.category} className="flex">
            <Card className="flex w-full flex-col">
              <h3 className="mb-4 font-mono text-sm font-medium text-accent">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </SectionShell>
  );
}
