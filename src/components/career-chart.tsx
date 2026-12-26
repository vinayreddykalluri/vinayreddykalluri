import type { ExperienceItem } from "@/data/experience";
import { slugify } from "@/lib/format";

/** "Jan 2024 - Present" as fractional years. The end month is inclusive. */
function parseSpan(tenure: string, now: number): [number, number] {
  const [start, end] = tenure.split(" - ");
  const at = (text: string) => {
    const date = new Date(`1 ${text} UTC`);
    return date.getUTCFullYear() + date.getUTCMonth() / 12;
  };
  return [at(start), end === "Present" ? now : at(end) + 1 / 12];
}

/** The whole career in one glance; each row jumps to its detail below. */
export function CareerChart({ experiences }: { experiences: ExperienceItem[] }) {
  const today = new Date();
  const now = today.getUTCFullYear() + (today.getUTCMonth() + 1) / 12;
  const spans = experiences.map((item) => parseSpan(item.tenure, now));
  const first = Math.floor(Math.min(...spans.map(([start]) => start)));
  const last = Math.ceil(now);
  const pct = (year: number) => ((year - first) / (last - first)) * 100;
  const years = Array.from({ length: last - first }, (_, i) => first + i);

  return (
    <nav aria-label="Jump to a role">
      <ol>
        {experiences.map((item, index) => {
          const [start, end] = spans[index];
          return (
            <li key={item.company} className="row">
              <div className="grid gap-x-8 gap-y-2 py-3.5 md:grid-cols-[17rem_1fr] md:items-center">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 md:block">
                  <a href={`#${slugify(item.company)}`} className="row-link font-semibold">
                    {item.company}
                  </a>
                  <p className="small text-muted">{item.tenure}</p>
                </div>
                <div className="relative h-3 rounded-sm bg-surface md:h-7" aria-hidden="true">
                  <span
                    data-grow
                    className="absolute inset-y-0 rounded-sm bg-accent"
                    style={{ left: `${pct(start)}%`, width: `${pct(end) - pct(start)}%` }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="small grid border-t border-line pt-2 text-faint md:grid-cols-[17rem_1fr] md:gap-x-8" aria-hidden="true">
        <span className="max-md:hidden" />
        <div className="relative h-6 tabular-nums">
          {years.map((year, i) => (
            <span
              key={year}
              className={`absolute ${i % 2 ? "max-md:hidden" : ""}`}
              style={{ left: `${pct(year)}%` }}
            >
              {year}
            </span>
          ))}
        </div>
      </div>
    </nav>
  );
}
