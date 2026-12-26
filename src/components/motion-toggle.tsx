"use client";

import { useEffect, useState } from "react";
import { motionAllowed } from "@/lib/motion";

/** Stops everything that moves by itself. Scroll-driven motion stays, since the visitor drives it. */
export function MotionToggle() {
  const [available, setAvailable] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => setAvailable(motionAllowed()), []);
  if (!available) return null;

  const toggle = () => {
    const root = document.documentElement;
    if (paused) delete root.dataset.paused;
    else root.dataset.paused = "";
    setPaused(!paused);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      aria-label="Pause background motion"
      className="icon-button"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {paused ? <path d="M7 4v16l13-8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
      </svg>
    </button>
  );
}
