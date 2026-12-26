"use client";

import { useEffect, useRef } from "react";
import { gsap, motionAllowed } from "@/lib/motion";

/** A branch leaving main and landing on both lines it was merged to. */
export function MergeGraph({ sha, branches }: { sha: string; branches: string[] }) {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!ref.current || !motionAllowed()) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center 45%", scrub: 0.8 },
      });
      timeline
        .from("[data-main]", { strokeDashoffset: 1, duration: 1, stagger: 0.1 })
        .from("[data-branch]", { strokeDashoffset: 1, duration: 1 }, 0.5)
        .from("[data-commit]", { scale: 0, transformOrigin: "50% 50%", duration: 0.3, stagger: 0.12, ease: "back.out(2)" }, 1.1)
        .from("[data-tag]", { opacity: 0, duration: 0.3 }, 1.4);
    }, ref);
    return () => context.revert();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 1000 300" role="img" aria-label={`Commit ${sha} landing on ${branches.join(" and ")}`} className="block h-auto w-full overflow-visible">
      <g fill="none" strokeWidth="6" strokeLinecap="round">
        <path data-main pathLength={1} strokeDasharray="1" d="M20 70H980" stroke="#fff" />
        <path data-main pathLength={1} strokeDasharray="1" d="M20 240H980" stroke="#8fa0ff" />
        <path data-branch pathLength={1} strokeDasharray="1" d="M170 70C270 70 250 155 350 155H520C620 155 600 70 700 70" stroke="#ffd43b" />
        <path data-branch pathLength={1} strokeDasharray="1" d="M520 155C620 155 600 240 700 240" stroke="#ffd43b" />
      </g>
      {[[90, 70], [170, 70], [260, 240], [440, 240]].map(([x, y]) => (
        <circle key={`${x}-${y}`} data-commit cx={x} cy={y} r="10" fill="#0e1222" stroke={y === 70 ? "#fff" : "#8fa0ff"} strokeWidth="5" />
      ))}
      {[[435, 155], [700, 70], [700, 240]].map(([x, y]) => (
        <circle key={`${x}-${y}`} data-commit cx={x} cy={y} r="16" fill="#ffd43b" />
      ))}
      <g data-tag className="merge-label" fill="#fff">
        <text x="980" y="44" textAnchor="end">{branches[0]}</text>
        <text x="980" y="214" textAnchor="end">{branches[1]}</text>
        <text x="435" y="122" textAnchor="middle" fill="#ffd43b">{sha}</text>
      </g>
    </svg>
  );
}
