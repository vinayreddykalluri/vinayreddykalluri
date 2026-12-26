"use client";

import { useEffect, useRef } from "react";
import { gsap, motionAllowed } from "@/lib/motion";

/** Scattered filings fall into ordered columns, which is what the ETL does. */
function Filings() {
  const columns = [9, 7, 8, 5, 6, 3, 4, 2];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
      {columns.flatMap((height, c) =>
        Array.from({ length: height }, (_, r) => (
          <rect
            key={`${c}-${r}`}
            data-filing
            x={14 + c * 47}
            y={352 - r * 38}
            width="39"
            height="30"
            rx="4"
            fill={r === height - 1 ? "#ffd43b" : "currentColor"}
          />
        )),
      )}
      <path d="M8 392H392" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

/** The services named in the project, with events moving between them. */
function EventFlow() {
  const paths = [
    "M74 200C140 200 130 86 200 86S262 86 326 86",
    "M74 200H326",
    "M74 200C140 200 130 314 200 314S262 314 326 314",
  ];
  const nodes = [
    { x: 200, y: 86, label: "Spring Boot" },
    { x: 200, y: 200, label: "Spring Boot" },
    { x: 200, y: 314, label: "Spring Boot" },
    { x: 338, y: 86, label: "Redis" },
    { x: 338, y: 200, label: "MySQL" },
    { x: 338, y: 314, label: "AWS" },
  ];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
      {paths.map((d) => (
        <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      ))}
      {paths.flatMap((d, lane) =>
        [0, 1, 2, 3].map((i) => (
          <rect
            key={`${lane}-${i}`}
            className="travel"
            x="-6" y="-6" width="12" height="12" rx="3"
            fill={lane === 1 && i === 2 ? "#2039f0" : "currentColor"}
            style={{ offsetPath: `path("${d}")`, animationDelay: `${-(i * 0.8 + lane * 0.27)}s` }}
          />
        )),
      )}
      {[{ x: 58, y: 200, label: "Kafka" }, ...nodes].map((node, i) => (
        <g key={i} transform={`translate(${node.x} ${node.y})`}>
          <rect x="-50" y="-22" width="100" height="44" rx="8" fill="#0e1222" />
          <text textAnchor="middle" y="5" fontSize="15" fontWeight="650" fill="#fff">{node.label}</text>
        </g>
      ))}
    </svg>
  );
}

/** The app's game modes as a deck that keeps dealing itself. */
function Deck() {
  const cards = [
    { label: "Truth", fill: "#ffd43b", ink: "#0e1222" },
    { label: "Dare", fill: "#ffffff", ink: "#0e1222" },
    { label: "Match", fill: "#8fa0ff", ink: "#0e1222" },
    { label: "Date night", fill: "#2039f0", ink: "#ffffff" },
  ];
  return (
    <div className="relative mx-auto aspect-[3/4] h-[82%] max-h-full">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className="deal absolute inset-0 flex items-end rounded-3xl p-6 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]"
          style={{ background: card.fill, color: card.ink, animationDelay: `${-i * 2}s`, ["--tilt" as string]: `${(i - 1.5) * 5}deg` }}
        >
          <span className="text-4xl font-extrabold leading-none tracking-tight">{card.label}</span>
        </div>
      ))}
    </div>
  );
}

const ART: Record<string, () => React.ReactNode> = {
  "Work Visa Insights": Filings,
  "Sales Incentive Compensation System": EventFlow,
  "Play Together": Deck,
};

export function ProjectArt({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current || !motionAllowed()) return;
    const context = gsap.context(() => {
      const filings = gsap.utils.toArray<SVGElement>("[data-filing]");
      if (!filings.length) return;
      gsap.from(filings, {
        x: () => gsap.utils.random(-170, 170),
        y: () => gsap.utils.random(-90, 60),
        rotation: () => gsap.utils.random(-160, 160),
        transformOrigin: "50% 50%",
        ease: "power2.inOut",
        stagger: { each: 0.012, from: "random" },
        scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 15%", scrub: 0.8 },
      });
    }, ref);
    return () => context.revert();
  }, []);

  const Art = ART[name];
  if (!Art) return null;
  return (
    <div ref={ref} aria-hidden="true" className="flex h-full w-full items-center justify-center">
      <Art />
    </div>
  );
}
