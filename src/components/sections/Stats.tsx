import { SectionShell } from "@/components/layout/SectionShell";
import { CountUp } from "@/components/motion/CountUp";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { stats } from "@/data/stats";

export function Stats() {
  return (
    <SectionShell id="stats" label="stats" title="By the numbers">
      <Stagger className="grid grid-cols-1 gap-8 sm:grid-cols-3">
        {stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <div className="border-t border-line pt-6">
              <p className="font-mono text-4xl font-medium text-accent sm:text-5xl">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted sm:text-base">
                {stat.label}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </SectionShell>
  );
}
