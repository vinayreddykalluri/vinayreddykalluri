import { TechLogo } from "@/components/tech-logo";

/** Two oversized rows of the core stack that slide against each other on scroll. */
export function StackBand({ rows }: { rows: { name: string; icon?: string }[][] }) {
  return (
    <div className="overflow-hidden py-14 md:py-20">
      <p className="sr-only">{rows.flat().map((item) => item.name).join(", ")}</p>
      {rows.map((row, r) => (
        <div key={r} aria-hidden="true" data-drift={r % 2 ? 28 : -28} className={`stack-row ${r % 2 ? "stack-row-outline" : ""}`}>
          {[...row, ...row].map((item, i) => (
            <span key={i} className="flex shrink-0 items-center gap-[0.3em]">
              {item.icon ? <span className="[&_svg]:h-[0.7em] [&_svg]:w-[0.7em]"><TechLogo icon={item.icon} name={item.name} size={48} /></span> : null}
              {item.name}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
