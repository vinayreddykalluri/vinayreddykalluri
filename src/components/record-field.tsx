"use client";

import { useEffect, useRef } from "react";
import { isPaused, motionAllowed } from "@/lib/motion";
import { createRecordField, type FieldState } from "@/lib/record-field";

const LANES: FieldState = {
  order: 1, fail: 1, converge: 0, speed: 0.045, maskX: 1, maskY: 0,
};

const LANES_NARROW: FieldState = { ...LANES, maskX: 0.3, maskY: 1.2 };

/** Mounts the field and runs it only while visible, unpaused and wanted. */
export function RecordField({ state }: { state?: FieldState }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const field = createRecordField(
      canvas,
      state ?? (window.innerWidth < 1024 ? LANES_NARROW : LANES),
    );
    if (!field) return;

    field.resize();
    field.draw(0);
    const resizer = new ResizeObserver(() => {
      field.resize();
      field.draw(0);
    });
    resizer.observe(canvas);

    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (!isPaused()) field.draw(dt);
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
    const area = canvas.parentElement;
    area?.addEventListener("pointermove", onMove, { passive: true });
    area?.addEventListener("pointerleave", field.leavePointer);

    return () => {
      cancelAnimationFrame(raf);
      resizer.disconnect();
      visible.disconnect();
      area?.removeEventListener("pointermove", onMove);
      area?.removeEventListener("pointerleave", field.leavePointer);
      field.destroy();
    };
  }, [state]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
