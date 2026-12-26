"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A small, working model of a Kafka consumer group.
 *
 * It behaves the way the real thing does rather than looping an animation:
 * each partition is read by exactly one consumer; a stopped consumer leaves its
 * partition unread until the group rebalances; the backlog then drains through
 * whichever member picked it up; a bad record is retried with growing backoff
 * and parked in the dead-letter topic without blocking anything behind it.
 *
 * Canvas draws the moving parts. Labels, counts and status are DOM text.
 */

const LANES = 4;
const STOPPABLE = 1;
/** Horizontal stops, as fractions of the canvas width. */
const X = { producer: 0.03, topic: 0.14, head: 0.48, consumer: 0.67, sink: 0.96 };
const RETRY_Y = 0.86;
const SESSION_TIMEOUT = 4;
const MAX_ATTEMPTS = 3;

type Point = { x: number; y: number };
type Rec = Point & {
  lane: number;
  bad: boolean;
  attempts: number;
  wait: number;
  phase: "queued" | "toConsumer" | "toSink" | "toRetry" | "toDead";
  target: Point;
  consumer: number;
};

const laneY = (lane: number) => 0.09 + lane * 0.2;

type Model = {
  recs: Rec[];
  owner: number[];
  busy: number[];
  down: number;
  spawn: number;
  nextLane: number;
  delivered: number;
  dead: number;
  badNext: boolean;
};

function createModel(): Model {
  const model: Model = {
    recs: [],
    owner: [0, 1, 2, 3],
    busy: [0, 0, 0, 0],
    down: -1,
    spawn: 0,
    nextLane: 0,
    delivered: 0,
    dead: 0,
    badNext: false,
  };
  // Warm up so the first painted frame is already a running system.
  for (let i = 0; i < 160; i += 1) step(model, 0.05, () => {});
  model.delivered = 0;
  return model;
}

function step(m: Model, dt: number, say: (text: string) => void) {
  const stopped = m.down >= 0;
  if (stopped && m.down < SESSION_TIMEOUT) {
    m.down += dt;
    if (m.down >= SESSION_TIMEOUT) {
      m.owner[STOPPABLE] = 2;
      say("Rebalanced. Consumer 2 now reads partition 1 too, and the backlog is draining.");
    }
  }

  m.spawn -= dt;
  if (m.spawn <= 0) {
    m.spawn = 0.24;
    const lane = m.nextLane;
    m.nextLane = (m.nextLane + 1) % LANES;
    m.recs.push({
      x: X.producer,
      y: laneY(lane),
      lane,
      bad: m.badNext,
      attempts: 0,
      wait: 0,
      phase: "queued",
      target: { x: X.head, y: laneY(lane) },
      consumer: lane,
    });
    m.badNext = false;
  }

  // Queue slots: the oldest record sits at the head, the rest line up behind.
  const depth = [0, 0, 0, 0];
  for (const r of m.recs) {
    if (r.phase !== "queued") continue;
    r.target.x = Math.max(X.topic, X.head - depth[r.lane] * 0.034);
    depth[r.lane] += 1;
  }

  for (let c = 0; c < LANES; c += 1) {
    m.busy[c] -= dt;
    if (m.busy[c] > 0 || (stopped && c === STOPPABLE)) continue;
    const next = m.recs.find(
      (r) => r.phase === "queued" && m.owner[r.lane] === c && r.x >= X.head - 0.001,
    );
    if (!next) continue;
    m.busy[c] = 0.36;
    next.phase = "toConsumer";
    next.consumer = c;
    next.target = { x: X.consumer, y: laneY(c) };
  }

  const keep: Rec[] = [];
  for (const r of m.recs) {
    if (r.wait > 0) {
      r.wait -= dt;
      keep.push(r);
      continue;
    }
    const dx = r.target.x - r.x;
    const dy = r.target.y - r.y;
    const dist = Math.hypot(dx, dy);
    const move = 0.27 * dt;
    if (dist > move) {
      r.x += (dx / dist) * move;
      r.y += (dy / dist) * move;
      keep.push(r);
      continue;
    }
    r.x = r.target.x;
    r.y = r.target.y;

    if (r.phase === "toSink") {
      m.delivered += 1;
      continue;
    }
    if (r.phase === "toDead") {
      m.dead += 1;
      say("Dead-lettered after 3 attempts. Nothing behind it was blocked.");
      continue;
    }
    if (r.phase === "toConsumer") {
      if (stopped && r.consumer === STOPPABLE) {
        // Its consumer stopped before committing the offset: read it again.
        r.phase = "queued";
        r.target = { x: X.head, y: laneY(r.lane) };
      } else if (!r.bad) {
        r.phase = "toSink";
        r.target = { x: X.sink, y: r.y };
      } else {
        r.attempts += 1;
        if (r.attempts >= MAX_ATTEMPTS) {
          r.phase = "toDead";
          r.target = { x: X.sink, y: RETRY_Y };
        } else {
          r.phase = "toRetry";
          r.target = { x: X.head, y: RETRY_Y };
          say(`Attempt ${r.attempts} failed. Moved to the retry topic to back off.`);
        }
      }
    } else if (r.phase === "toRetry") {
      r.wait = 0.5 * 2 ** (r.attempts - 1);
      r.phase = "toConsumer";
      // The original consumer may have stopped while this record was waiting.
      r.consumer = m.owner[r.lane];
      r.target = { x: X.consumer, y: laneY(r.consumer) };
    }
    keep.push(r);
  }
  m.recs = keep;
}

const IDLE = "Healthy: four consumers, one partition each.";

export function Pipeline() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modelRef = useRef<Model | null>(null);
  const [running, setRunning] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [status, setStatus] = useState(IDLE);
  const [counts, setCounts] = useState({ delivered: 0, lag: 0, dead: 0 });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const m = modelRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !m || !ctx) return;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const line = (a: Point, b: Point, colour: string, dash: number[] = []) => {
      ctx.strokeStyle = colour;
      ctx.lineWidth = 1.5;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(a.x * w, a.y * h);
      ctx.lineTo(b.x * w, b.y * h);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const soft = "rgba(255,255,255,0.35)";
    const barH = Math.min(30, h * 0.13);

    // partitions: solid channels the records queue inside
    ctx.fillStyle = "rgba(255,255,255,0.13)";
    for (let l = 0; l < LANES; l += 1) {
      const y = laneY(l);
      ctx.beginPath();
      ctx.roundRect(X.topic * w, y * h - barH / 2, (X.head - X.topic) * w + 12, barH, 6);
      ctx.fill();
      line({ x: X.producer, y }, { x: X.topic, y }, soft);

      const c = m.owner[l];
      const orphaned = m.down >= 0 && c === STOPPABLE;
      if (!orphaned) line({ x: X.head + 0.03, y }, { x: X.consumer, y: laneY(c) }, soft);
      if (!(m.down >= 0 && l === STOPPABLE)) line({ x: X.consumer, y }, { x: X.sink, y }, soft);
    }

    // retry path and dead-letter topic
    const yellow = "rgba(255,212,59,0.55)";
    line({ x: X.head, y: RETRY_Y }, { x: X.consumer, y: laneY(3) }, yellow, [5, 5]);
    line({ x: X.head, y: RETRY_Y }, { x: X.sink, y: RETRY_Y }, yellow, [5, 5]);

    // consumers
    ctx.font = `600 ${w < 420 ? 12 : 14}px ${getComputedStyle(canvas).fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const box = w < 420 ? 28 : 36;
    for (let c = 0; c < LANES; c += 1) {
      const isDown = m.down >= 0 && c === STOPPABLE;
      const x = X.consumer * w - box / 2;
      const y = laneY(c) * h - barH / 2;
      ctx.beginPath();
      ctx.roundRect(x, y, box, barH, 6);
      ctx.fillStyle = isDown ? "#1526b0" : "#ffffff";
      ctx.fill();
      if (isDown) {
        ctx.strokeStyle = "#ffd43b";
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = isDown ? "#ffd43b" : "#1526b0";
      ctx.fillText(`C${c}`, X.consumer * w, laneY(c) * h + 1);
    }

    // records; hidden while they pass behind a consumer box
    const size = w < 420 ? 8 : 11;
    for (const r of m.recs) {
      if (Math.abs(r.x - X.consumer) * w < box / 2 && r.phase !== "toRetry") continue;
      ctx.fillStyle = r.bad ? "#ffd43b" : "#ffffff";
      ctx.beginPath();
      ctx.roundRect(r.x * w - size / 2, r.y * h - size / 2, size, size, 2.5);
      ctx.fill();
    }
  }, []);

  const sync = useCallback(() => {
    const m = modelRef.current;
    if (!m) return;
    const next = {
      delivered: m.delivered,
      dead: m.dead,
      lag: m.recs.filter((r) => r.phase === "queued").length,
    };
    setCounts((prev) =>
      prev.delivered === next.delivered && prev.dead === next.dead && prev.lag === next.lag
        ? prev
        : next,
    );
  }, []);

  useEffect(() => {
    modelRef.current = createModel();
    draw();
    sync();
    // Reduced motion starts paused on a complete frame; Play still works.
    setRunning(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [draw, sync]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!running || !canvas) return;
    let raf = 0;
    let last = 0;
    let sinceSync = 0;

    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (modelRef.current) step(modelRef.current, dt, setStatus);
      draw();
      sinceSync += dt;
      if (sinceSync > 0.25) {
        sinceSync = 0;
        sync();
      }
      raf = requestAnimationFrame(loop);
    };

    // No work while the diagram is scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [running, draw, sync]);

  const toggleConsumer = () => {
    const m = modelRef.current;
    if (!m) return;
    if (stopped) {
      m.down = -1;
      m.owner[STOPPABLE] = STOPPABLE;
      setStatus("Consumer 1 is back and has its partition again.");
    } else {
      m.down = 0;
      setStatus("Consumer 1 stopped. Partition 1 backs up until the group notices.");
    }
    setStopped(!stopped);
    setRunning(true);
  };

  const sendBad = () => {
    const m = modelRef.current;
    if (!m) return;
    m.badNext = true;
    setStatus("Bad record sent. Watch the yellow one.");
    setRunning(true);
  };

  return (
    <figure className="m-0">
      <div className="relative h-5 text-sm font-semibold sm:text-[0.9375rem]" aria-hidden="true">
        <span className="absolute" style={{ left: 0 }}>
          <span className="max-sm:hidden">Producers</span>
        </span>
        <span className="absolute -translate-x-1/2" style={{ left: "31%" }}>
          Topic, 4 partitions
        </span>
        <span className="absolute -translate-x-1/2" style={{ left: "67%" }}>
          Consumers
        </span>
        <span className="absolute right-0">Store</span>
      </div>

      <div className="relative mt-3">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Simulation of a Kafka consumer group: producers write to a topic with four partitions, four consumers each read one partition and write to a store, and failed records take a retry path that ends in a dead-letter topic."
          className="block h-[15rem] w-full sm:h-[24rem]"
        />
        <span className="absolute right-[54%] top-[86%] -translate-y-1/2 text-sm leading-none font-semibold text-[color:var(--signal)]" aria-hidden="true">
          Retry topic
        </span>
        <span className="absolute right-[4%] top-[90%] text-sm leading-none font-semibold text-[color:var(--signal)]" aria-hidden="true">
          Dead letters
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <button type="button" className="btn" onClick={toggleConsumer}>
          {stopped ? "Restart consumer 1" : "Stop consumer 1"}
        </button>
        <button type="button" className="btn" onClick={sendBad}>
          Send a bad record
        </button>
        <button
          type="button"
          className="btn max-sm:col-span-2"
          onClick={() => setRunning(!running)}
        >
          {running ? "Pause" : "Play"}
        </button>
      </div>

      <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-1 border-t border-[color:var(--field-line)] pt-4 text-[0.9375rem]">
        {[
          ["Delivered", counts.delivered],
          ["In the topic", counts.lag],
          ["Dead-lettered", counts.dead],
        ].map(([label, value]) => (
          <div key={label} className="flex gap-1.5">
            <dt className="dim">{label}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="dim mt-2 min-h-[3rem] text-[0.9375rem]">
        <span aria-live="polite">{status}</span> This is a simulation, not live data.
      </figcaption>
    </figure>
  );
}
