import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useActiveSection(sectionIds: readonly string[]) {
  const [active, setActive] = useState<string>(sectionIds[0] ?? "");
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;

        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActive(id),
          onEnterBack: () => setActive(id),
        });
      }

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          if (y <= 80) {
            setCompact(false);
          } else if (self.direction === 1) {
            setCompact(true);
          } else if (self.direction === -1) {
            setCompact(false);
          }
        },
      });
    });

    return () => ctx.revert();
  }, [sectionIds]);

  return { active, compact };
}
