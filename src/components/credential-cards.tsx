"use client";

import { useEffect, useRef } from "react";
import type { Certification } from "@/data/credentials";
import { formatDate } from "@/lib/format";
import { gsap, motionAllowed } from "@/lib/motion";

const GROUNDS = ["credential-field", "credential-ink"];

/** The engraved rosette of a printed certificate: one curve, turned in place. */
function Rosette({ lobes }: { lobes: number }) {
  const points = Array.from({ length: 181 }, (_, i) => {
    const angle = (i / 180) * Math.PI * 2;
    const radius = 128 + 58 * Math.cos(angle * lobes);
    return `${(200 + radius * Math.cos(angle)).toFixed(1)} ${(200 + radius * Math.sin(angle)).toFixed(1)}`;
  });
  const curve = `M${points.join("L")}Z`;
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="credential-rosette">
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          data-engrave
          pathLength={1}
          strokeDasharray="1"
          d={curve}
          transform={`rotate(${(i * 360) / lobes / 12} 200 200)`}
        />
      ))}
    </svg>
  );
}

/** Certificates that engrave themselves on scroll and tilt under the pointer. */
export function CredentialCards({ items }: { items: Certification[] }) {
  const ref = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || !motionAllowed()) return;
    const context = gsap.context(() => {
      gsap.from("[data-engrave]", {
        strokeDashoffset: 1,
        ease: "none",
        stagger: 0.03,
        scrollTrigger: { trigger: list, start: "top 90%", end: "top 20%", scrub: 0.8 },
      });
    }, list);

    const media = gsap.matchMedia(list);
    media.add("(min-width: 1024px)", () => {
      // Dealt from one pile in the middle of the row.
      gsap.utils.toArray<HTMLElement>("[data-credential]").forEach((card, i, all) => {
        const side = i - (all.length - 1) / 2;
        gsap.from(card, {
          xPercent: -side * 88,
          rotation: side * 14,
          y: 120,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top bottom", end: "top 35%", scrub: 0.8 },
        });
      });
    });
    media.add("(hover: hover)", () => {
      const stops = gsap.utils.toArray<HTMLElement>("[data-face]").map((face) => {
        gsap.set(face, { transformPerspective: 1100 });
        const turnX = gsap.quickTo(face, "rotationX", { duration: 0.7, ease: "power3.out" });
        const turnY = gsap.quickTo(face, "rotationY", { duration: 0.7, ease: "power3.out" });
        const holder = face.parentElement!;
        const onMove = (event: PointerEvent) => {
          const box = holder.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width;
          const y = (event.clientY - box.top) / box.height;
          turnY((x - 0.5) * 16);
          turnX((0.5 - y) * 12);
          face.style.setProperty("--shine-x", `${x * 100}%`);
          face.style.setProperty("--shine-y", `${y * 100}%`);
        };
        const onLeave = () => {
          turnX(0);
          turnY(0);
        };
        holder.addEventListener("pointermove", onMove);
        holder.addEventListener("pointerleave", onLeave);
        return () => {
          holder.removeEventListener("pointermove", onMove);
          holder.removeEventListener("pointerleave", onLeave);
        };
      });
      return () => stops.forEach((stop) => stop());
    });
    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <ul ref={ref} className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      {items.map((item, i) => (
        <li key={item.verifyUrl} data-credential>
          <article data-face className={`credential ${GROUNDS[i % GROUNDS.length]}`}>
            <Rosette lobes={i % 2 ? 7 : 5} />
            <p className="relative font-semibold">{item.issuer}</p>
            <div className="relative mt-auto pt-40 md:pt-52">
              <h3 className="title-role max-w-[12ch]">{item.name}</h3>
              <p className="mt-2 text-lg font-semibold">{item.level}</p>
              <p className="mt-5 max-w-[40ch] text-lg">{item.proves}</p>
              <p className="mt-3 max-w-[52ch] opacity-85">{item.skills.join(", ")}</p>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
                <p className="small">
                  Proctored exam. Issued {formatDate(item.issued)},
                  <br />
                  expires {formatDate(item.expires)}.
                </p>
                <a
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  aria-label={`Verify ${item.name} on Credly`}
                >
                  Verify on Credly <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
