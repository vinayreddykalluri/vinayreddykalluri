"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MetricText } from "@/components/metric-text";
import { ScrollTrigger } from "@/lib/motion";

export type ReelRole = {
  role: string;
  company: string;
  period: string;
  summary: string;
  href: string;
  year: string;
};

/** Roles scroll past an odometer that rolls back to the year each one began. */
export function RoleReel({ roles }: { roles: ReelRole[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = [...(ref.current?.querySelectorAll<HTMLElement>("[data-role]") ?? [])];
    const triggers = items.map((item, i) =>
      ScrollTrigger.create({
        trigger: item,
        start: "top 55%",
        end: "bottom 55%",
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
      }),
    );
    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);

  return (
    <div ref={ref} className="grid gap-x-16 lg:grid-cols-[1fr_1.1fr]">
      <div className="hidden lg:block" aria-hidden="true">
        <div className="odometer sticky top-[22vh]">
          {[...roles[active].year].map((digit, i) => (
            <span key={i} className="odometer-slot">
              <span className="odometer-reel" style={{ transform: `translateY(${-Number(digit) * 10}%)`, transitionDelay: `${(3 - i) * 50}ms` }}>
                {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
              </span>
            </span>
          ))}
        </div>
      </div>
      <ol>
        {roles.map((item, i) => (
          <li
            key={`${item.company}-${item.role}`}
            data-role
            data-active={active === i || undefined}
            className="role-item row"
          >
            <p className="small text-muted">{item.period}</p>
            <h3 className="title-role mt-2">
              <Link href={item.href} className="row-link">{item.role}</Link>
            </h3>
            <p className="mt-1.5 text-lg font-semibold">{item.company}</p>
            <p className="measure mt-3 text-muted"><MetricText>{item.summary}</MetricText></p>
          </li>
        ))}
      </ol>
    </div>
  );
}

