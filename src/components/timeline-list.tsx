"use client";

import Link from "next/link";
import { useState } from "react";
import type { TimelineCategory, TimelineEvent } from "@/data/timeline";
import { formatDate } from "@/lib/format";

/** Milestones grouped by year, filterable by category. Newest first. */
export function TimelineList({ events }: { events: TimelineEvent[] }) {
  const [filter, setFilter] = useState<TimelineCategory | "All">("All");

  const categories = [...new Set(events.map((event) => event.category))];
  const shown = events.filter((event) => filter === "All" || event.category === filter);
  const years = [...new Set(shown.map((event) => event.year))];

  return (
    <div className="shell pb-16">
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((category) => (
          <button
            key={category}
            type="button"
            className="filter"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}{" "}
            <span className="font-normal">
              {category === "All"
                ? events.length
                : events.filter((event) => event.category === category).length}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} milestones shown</p>

      <div className="mt-10">
        {years.map((year) => (
          <section
            key={year}
            aria-labelledby={`year-${year}`}
            className="grid border-t border-line md:grid-cols-[10rem_1fr] md:gap-x-8"
          >
            <h2 id={`year-${year}`} className="title-section pt-6 tabular-nums md:sticky md:top-16 md:self-start">
              {year}
            </h2>
            <ul>
              {shown
                .filter((event) => event.year === year)
                .map((event) => (
                  <li key={`${event.date}-${event.title}`} className="row first:border-t-0">
                    <div className="py-6">
                      <p className="small text-muted">
                        {formatDate(event.date)}, {event.category.toLowerCase()}
                        {event.org ? `, ${event.org.name}` : ""}
                      </p>
                      <h3 className="title-item mt-1">
                        {!event.link ? (
                          event.title
                        ) : event.link.external ? (
                          <a href={event.link.href} target="_blank" rel="noreferrer" className="row-link">
                            {event.title} <span aria-hidden="true">&#8599;</span>
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        ) : (
                          <Link href={event.link.href} className="row-link">{event.title}</Link>
                        )}
                      </h3>
                      <p className="measure mt-2 text-muted">{event.details}</p>
                    </div>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
