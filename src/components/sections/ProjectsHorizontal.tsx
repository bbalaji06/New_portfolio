import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { projects } from "@/data/projects";
import { ProjectCardContent } from "./Projects";

export function ProjectsHorizontal() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <div
      ref={section}
      style={{ height: `calc(100dvh + ${distance}px)` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-dvh items-center overflow-hidden">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex gap-8 px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        >
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="flex w-[44vw] max-w-xl shrink-0 flex-col justify-between rounded-lg border border-line bg-surface p-8"
            >
              <div>
                <ProjectCardContent project={project} index={i} />
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
