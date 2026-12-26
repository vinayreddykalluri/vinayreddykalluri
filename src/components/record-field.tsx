"use client";

import { useEffect, useRef } from "react";
import { gsap, isPaused, motionAllowed } from "@/lib/motion";
import { createRecordField, type FieldState } from "@/lib/record-field";

const HEADER_WIDE: FieldState = {
  order: 1, fail: 1, tunnel: 0, speed: 0.05, form: 1, figure: 0,
  figX: 0.5, figY: 0.12, figW: 0.4, shift: 0.45, maskX: 1, maskY: 0,
};
const HEADER_NARROW: FieldState = {
  ...HEADER_WIDE, figX: 0, figY: 0.4, figW: 0.62, shift: 0, maskX: 0, maskY: 1.6,
};

/**
 * Mounts the field and runs it only while visible, unpaused and wanted.
 *
 * Pass a `state` to drive it from outside, or a `glyph` to have it assemble
 * into that text by itself.
 */
export function RecordField({
  state,
  figures,
  glyph,
}: {
  state?: FieldState;
  figures?: string[];
  glyph?: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const texts = (figures ?? (glyph ? [glyph] : [])).join("\n");

  useEffect(() => {
    const canvas = ref.current;
    const area = canvas?.parentElement;
    if (!canvas || !area) return;
    const own = { ...(window.innerWidth < 1024 ? HEADER_NARROW : HEADER_WIDE) };
    const live = state ?? own;
    const field = createRecordField(canvas, live);
    if (!field) return;

    field.resize();
    field.draw(0);
    const resizer = new ResizeObserver(() => {
      field.resize();
      field.draw(0);
    });
    resizer.observe(canvas);

    let gone = false;
    let assemble: gsap.core.Tween | undefined;
    if (texts) {
      const { fontFamily } = getComputedStyle(canvas);
      // load() rejects where the metric fallback (local Arial) is missing, even
      // though the web font itself arrived, so only its completion matters.
      const loaded = document.fonts.load(`850 100px ${fontFamily}`, texts).catch(() => {});
      loaded.then(() => document.fonts.ready).then(() => {
        if (gone) return;
        field.setFigures(texts.split("\n"), fontFamily);
        area.dataset.figures = "";
        if (!state && motionAllowed()) {
          assemble = gsap.from(own, { form: 0, order: 0, duration: 2.4, delay: 0.3, ease: "power2.inOut" });
        }
        field.draw(0);
      });
    }

    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      // Paused still redraws, so scroll keeps driving the story.
      field.draw(isPaused() ? 0 : dt);
      raf = requestAnimationFrame(loop);
    };
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting && motionAllowed()) raf = requestAnimationFrame(loop);
    });
    visible.observe(canvas);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") field.movePointer(event.clientX, event.clientY);
    };
    area.addEventListener("pointermove", onMove, { passive: true });
    area.addEventListener("pointerleave", field.leavePointer);

    return () => {
      gone = true;
      assemble?.kill();
      delete area.dataset.figures;
      cancelAnimationFrame(raf);
      resizer.disconnect();
      visible.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", field.leavePointer);
      field.destroy();
    };
  }, [state, texts]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
