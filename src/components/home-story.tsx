"use client";

import { useEffect, useRef } from "react";
import { RecordField } from "@/components/record-field";
import { StretchText } from "@/components/stretch-text";
import { gsap, motionAllowed } from "@/lib/motion";
import type { FieldState } from "@/lib/record-field";

export type Chapter = {
  title: string;
  figure: string;
  detail: string;
  place: string;
};

const START: FieldState = {
  order: 0, fail: 0, tunnel: 0, speed: 0.04, form: 0, figure: 0,
  figX: 0.2, figY: 0.3, figW: 0.66, shift: 0.15, maskX: 0.1, maskY: 1,
};
const NARROW = { figX: 0, figY: 0.34, figW: 0.86, shift: 0 };

/**
 * The opening. One pinned screen; scrolling moves a single timeline that drives
 * both the record field and the text. The records spell each figure while the
 * rest of them act out the words: mess, then lanes, then failure and recovery,
 * then speed.
 *
 * Without motion the same content is a plain sequence of blocks (see .story in
 * globals.css).
 */
export function HomeStory({
  chapters,
  children,
}: {
  chapters: Chapter[];
  children: React.ReactNode;
}) {
  const root = useRef<HTMLElement | null>(null);
  const field = useRef<FieldState>({ ...START });

  useEffect(() => {
    const element = root.current;
    if (!element || !motionAllowed()) return;
    const state = field.current;

    const context = gsap.context(() => {
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      // Text sits bottom left on wide screens and at the bottom on narrow ones.
      const side = wide ? { maskX: 0.8, maskY: 0.5 } : { maskX: 0, maskY: 1.4 };
      if (!wide) Object.assign(state, NARROW);
      const blocks = gsap.utils.toArray<HTMLElement>("[data-chapter]");
      const looks: Partial<FieldState>[] = [
        { ...side },
        { order: 1, speed: 0.08 },
        { fail: 1, speed: 0.08 },
        { fail: 0.3, tunnel: 1, speed: 0.4 },
      ];

      const timeline = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: element, start: "top top", end: "bottom bottom", scrub: 0.5 },
      });
      timeline.to("[data-hero]", { yPercent: -18, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, 0.15);

      blocks.forEach((block, i) => {
        const at = 0.7 + i * 1.25;
        const parts = block.querySelectorAll("[data-part]");
        timeline.to(state, { ...looks[i], duration: 0.8 }, at - 0.1);
        // The figure lands together with its words, not after them.
        timeline.to(state, { ...(i ? { figure: i } : { form: 1 }), duration: 0.6, ease: "none" }, at - 0.25);
        timeline.set(block, { visibility: "visible" }, at);
        timeline.fromTo(
          parts,
          { yPercent: 60, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "power3.out" },
          at,
        );
        if (i < blocks.length - 1) {
          timeline.to(
            parts,
            { yPercent: -50, opacity: 0, duration: 0.3, stagger: 0.03, ease: "power2.in" },
            at + 0.95,
          );
          timeline.set(block, { visibility: "hidden" }, at + 1.25);
        }
      });
      timeline.to({}, { duration: 0.4 });
      timeline.fromTo("[data-story-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: timeline.duration() }, 0);
    }, element);

    return () => {
      context.revert();
      Object.assign(state, START);
    };
  }, []);

  return (
    <section ref={root} className="story field" data-ground="field">
      <div className="story-stage">
        <RecordField state={field.current} figures={chapters.map((chapter) => chapter.figure)} />
        <div data-hero className="story-hero shell">
          <h1 className="display-name">
            <StretchText text="Vinay Reddy" />
            <StretchText text="Kalluri" delay={0.18} />
          </h1>
          <div className="enter enter-late">{children}</div>
        </div>
        {chapters.map((chapter) => (
          <div key={chapter.title} data-chapter className="story-chapter shell">
            <h2 data-part className="title-story">{chapter.title}</h2>
            <p data-part className="story-figure">{chapter.figure}</p>
            <p data-part className="max-w-[32ch] text-lg font-medium md:text-xl">{chapter.detail}</p>
            <p data-part className="dim mt-2">{chapter.place}</p>
          </div>
        ))}
        <span data-story-progress className="story-progress" aria-hidden="true" />
      </div>
    </section>
  );
}
