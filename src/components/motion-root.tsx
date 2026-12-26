"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, motionAllowed, ScrollTrigger, SplitText } from "@/lib/motion";

/**
 * Site-wide motion, declared in markup:
 *
 *   data-lines   heading whose lines rise out of a mask (plain text only, no links)
 *   data-rise    block that slides up; siblings in a data-stagger parent cascade
 *   data-grow    bar that draws from its left edge
 *   data-drift   horizontal travel tied to scroll; the value is the distance in %
 *
 * Start states are set here rather than in CSS, and only on content below the
 * fold, so nothing is ever hidden without the script that reveals it.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    if (!motionAllowed()) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!motionAllowed()) return;
    let context: gsap.Context | undefined;
    let cancelled = false;

    // Lines can only be measured once the real font is in.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      context = gsap.context(() => {
        const below = (element: Element) =>
          element.getBoundingClientRect().top > window.innerHeight * 0.92;

        gsap.utils.toArray<HTMLElement>("[data-lines]").filter(below).forEach((element) => {
          SplitText.create(element, {
            type: "lines",
            mask: "lines",
            linesClass: "line",
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.lines, {
                yPercent: 105,
                duration: 1.1,
                stagger: 0.09,
                scrollTrigger: { trigger: element, start: "top 88%", once: true },
              }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-rise]").filter(below).forEach((element) => {
          const parent = element.closest("[data-stagger]");
          const index = parent
            ? [...parent.querySelectorAll("[data-rise]")].indexOf(element) % 4
            : 0;
          gsap.from(element, {
            y: 56,
            opacity: 0,
            delay: index * 0.07,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: element, start: "top 94%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-grow]").forEach((element, i) => {
          gsap.from(element, {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.1,
            delay: 0.2 + (i % 12) * 0.04,
            ease: "expo.out",
            scrollTrigger: { trigger: element, start: "top 96%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((element) => {
          const distance = Number(element.dataset.drift);
          gsap.fromTo(
            element,
            { xPercent: distance > 0 ? -distance : 0 },
            {
              xPercent: distance > 0 ? 0 : distance,
              ease: "none",
              scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        });
      });
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [pathname]);

  return null;
}
