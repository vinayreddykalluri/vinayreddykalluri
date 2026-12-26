"use client";

import { useEffect, useRef } from "react";
import { gsap, motionAllowed } from "@/lib/motion";

/**
 * Display type on the font's width axis: letters unfold on load, then widen
 * under the pointer while the ones further away give up the space.
 */
export function StretchText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !motionAllowed()) return;
    const letters = [...root.querySelectorAll<HTMLElement>("[data-letter]")];
    const widths = letters.map(() => ({ value: 62 }));
    const apply = (i: number) => {
      letters[i].style.fontStretch = `${widths[i].value.toFixed(1)}%`;
    };
    const to = (i: number, value: number, duration: number, extra = {}) =>
      gsap.to(widths[i], {
        value, duration, overwrite: true, onUpdate: () => apply(i), ...extra,
      });

    const context = gsap.context(() => {
      gsap.from(letters, { yPercent: 110, duration: 1.2, stagger: 0.035, delay });
      letters.forEach((_, i) => {
        apply(i);
        to(i, 100, 1.5, { delay: delay + 0.25 + i * 0.035, ease: "elastic.out(1, 0.6)" });
      });
    });

    if (!window.matchMedia("(hover: hover)").matches) return () => context.revert();

    const onMove = (event: PointerEvent) => {
      const reach = root.offsetWidth * 0.2;
      // Read every position before writing any width.
      const boxes = letters.map((letter) => letter.getBoundingClientRect());
      boxes.forEach((box, i) => {
        const near = Math.exp(-(((event.clientX - (box.left + box.width / 2)) / reach) ** 2));
        to(i, 80 + 45 * near, 0.5, { ease: "power3.out" });
      });
    };
    const onLeave = () =>
      letters.forEach((_, i) => to(i, 100, 1.2, { ease: "elastic.out(1, 0.5)" }));

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      widths.forEach((width) => gsap.killTweensOf(width));
      context.revert();
    };
  }, [delay]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="block overflow-hidden whitespace-nowrap pb-[0.12em]">
        {[...text].map((char, i) =>
          char === " " ? (
            <span key={i}>&nbsp;</span>
          ) : (
            <span key={i} data-letter className="inline-block">{char}</span>
          ),
        )}
      </span>
    </>
  );
}
