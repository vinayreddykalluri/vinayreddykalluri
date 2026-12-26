"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { MetricText } from "@/components/metric-text";
import { ProjectArt } from "@/components/project-art";
import type { ProjectItem } from "@/data/projects";
import { slugify } from "@/lib/format";
import { gsap, motionAllowed } from "@/lib/motion";

/** Each illustration is drawn for one ground; neighbours never share one. */
const GROUNDS: Record<string, string> = {
  Revisitly: "panel-violet",
  "Work Visa Insights": "panel-ink",
  Spryngboard: "panel-signal",
  "Play Together": "panel-violet",
  "Keep Motive": "panel-signal",
};

/** Full-screen project panels; each slides over the last, which sinks back. */
export function WorkStack({ projects }: { projects: ProjectItem[] }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current || !motionAllowed()) return;
    const media = gsap.matchMedia(ref);
    media.add("(min-width: 1024px) and (min-height: 640px)", () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
      panels.slice(0, -1).forEach((panel, i) => {
        gsap.to(panel.firstElementChild, {
          scale: 0.9,
          borderRadius: 40,
          ease: "none",
          scrollTrigger: { trigger: panels[i + 1], start: "top bottom", end: "top top", scrub: true },
        });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={ref}>
      {projects.map((project) => (
        <div key={project.name} data-panel className="work-panel">
          <article className={`work-card ${GROUNDS[project.name] ?? "panel-ink"}`}>
            <div className="shell grid items-center gap-x-16 gap-y-10 py-16 lg:grid-cols-[1.15fr_1fr]">
              <div className="relative z-10 min-w-0">
                <p className="font-semibold opacity-85">{project.period}</p>
                <h3 className="title-panel mt-4" data-lines>{project.name}</h3>
                <p className="mt-6 max-w-[46ch] text-lg md:text-xl"><MetricText>{project.impact}</MetricText></p>
                <p className="mt-4 max-w-[52ch] opacity-85">{project.stack.join(", ")}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  <Link href={`/projects#${slugify(project.name)}`} className="btn btn-panel">Read the case</Link>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noreferrer" className="btn btn-panel-ghost">
                      {project.hrefLabel} <span aria-hidden="true">&#8599;</span>
                    </a>
                  ) : null}
                </div>
              </div>
              <div className="mx-auto aspect-square w-full max-w-[32rem] max-lg:max-w-[20rem]">
                <ProjectArt name={project.name} />
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
