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

/** A month of days; the lit one moves on, and each day brings one quote. */
function DayDial() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
      {Array.from({ length: 31 }, (_, i) => (
        <rect key={i} x="193" y="12" width="14" height="46" rx="7" fill="currentColor" opacity="0.22" transform={`rotate(${(i * 360) / 31} 200 200)`} />
      ))}
      <rect className="day-hand" x="190" y="4" width="20" height="62" rx="10" fill="#2039f0" />
      <path d="M112 246V194C112 156 132 134 168 130V156C152 160 146 170 146 184H172V246ZM212 246V194C212 156 232 134 268 130V156C252 160 246 170 246 184H272V246Z" fill="currentColor" />
    </svg>
  );
}

/** Saves scattered by meaning; a question reaches out and finds its neighbours. */
function Recall() {
  const saves = [
    [62, 70, 0], [150, 38, 0], [338, 62, 0], [378, 170, 0], [30, 190, 0], [48, 318, 0],
    [140, 372, 0], [262, 380, 0], [364, 308, 0], [240, 30, 0], [270, 118, 1], [116, 150, 1],
    [128, 268, 1], [286, 262, 1],
  ];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
      <circle className="orbit" cx="200" cy="200" r="128" fill="#2039f0" fillOpacity="0.14" stroke="#2039f0" strokeWidth="3" />
      {saves.map(([x, y, near]) => (
        <g key={`${x}-${y}`}>
          <rect x={x - 24} y={y - 17} width="48" height="34" rx="8" fill="currentColor" opacity={near ? 0.9 : 0.28} />
          {near ? (
            <g className="recall">
              <path d={`M200 200L${x} ${y}`} stroke="#2039f0" strokeWidth="5" />
              <rect x={x - 28} y={y - 21} width="56" height="42" rx="10" fill="#2039f0" />
              <path d={`M${x - 14} ${y - 5}H${x + 14}M${x - 14} ${y + 6}H${x + 4}`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            </g>
          ) : null}
        </g>
      ))}
      <circle cx="200" cy="200" r="42" fill="currentColor" />
      <path d="M187 191C187 173 214 173 214 190C214 201 200 201 200 212M200 224V225" fill="none" stroke="#ffd43b" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

const HOPS = "M40 278C52 170 128 170 140 218C152 110 228 110 240 158C252 50 328 50 340 98";

/** Each conversation is a step, and the follow-up bounces to the next one. */
function Steps() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
      {[[0, 300], [100, 240], [200, 180], [300, 120]].map(([x, y], i) => (
        <rect key={x} x={x + 3} y={y} width="94" height={390 - y} rx="10" fill={i === 3 ? "#2039f0" : "currentColor"} />
      ))}
      <path d={HOPS} fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="1 13" strokeLinecap="round" />
      <circle className="hop" cx="340" cy="98" r="20" fill="#2039f0" />
    </svg>
  );
}

const ART: Record<string, () => React.ReactNode> = {
  Revisitly: Recall,
  Spryngboard: Steps,
  "Work Visa Insights": Filings,
  "Play Together": Deck,
  "Keep Motive": DayDial,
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

  // The whole illustration leans towards the pointer, anywhere on its panel.
  useEffect(() => {
    const art = ref.current;
    const panel = art?.closest("article");
    if (!art || !panel || !motionAllowed() || !window.matchMedia("(hover: hover)").matches) return;
    gsap.set(art, { transformPerspective: 900 });
    const turnX = gsap.quickTo(art, "rotationX", { duration: 0.8, ease: "power3.out" });
    const turnY = gsap.quickTo(art, "rotationY", { duration: 0.8, ease: "power3.out" });
    const onMove = (event: PointerEvent) => {
      const box = panel.getBoundingClientRect();
      turnY(((event.clientX - box.left) / box.width - 0.5) * 34);
      turnX((0.5 - (event.clientY - box.top) / box.height) * 26);
    };
    const onLeave = () => {
      turnX(0);
      turnY(0);
    };
    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerleave", onLeave);
    return () => {
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(art);
      gsap.set(art, { clearProps: "transform" });
    };
  }, []);

  const Art = ART[name];
  if (!Art) return null;
  return (
    <div ref={ref} aria-hidden="true" className="flex h-full w-full items-center justify-center">
      <Art />
    </div>
  );
}
