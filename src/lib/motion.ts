"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: "power4.out", duration: 1 });
}

export { gsap, ScrollTrigger, SplitText };

/** The `motion` class is set before first paint, only if motion is welcome. */
export const motionAllowed = () =>
  document.documentElement.classList.contains("motion");

export const isPaused = () => "paused" in document.documentElement.dataset;
