import { CompanyLogo } from "@/components/company-logo";
import { MetricText } from "@/components/metric-text";
import type { ExperienceItem } from "@/data/experience";
import { slugify } from "@/lib/format";

/**
 * One company: who and when stays pinned on the left while the detail scrolls,
 * so a reader deep in the bullets never loses track of which job they are in.
 */
export function ExperienceCard({ experience }: { experience: ExperienceItem }) {
  return (
    <article
      id={slugify(experience.company)}
      className="grid gap-x-12 gap-y-8 border-t border-line py-12 md:grid-cols-[17rem_1fr] md:py-16"
    >
      <div>
        <div className="flex items-start gap-4 md:sticky md:top-24 md:block">
          <CompanyLogo domain={experience.domain} name={experience.company} size={52} />
          <div className="md:mt-4">
            <h2 className="title-item">{experience.company}</h2>
            {experience.formerly ? (
              <p className="small mt-1 text-muted">Formerly {experience.formerly}</p>
            ) : null}
            <p className="small mt-2 font-semibold">{experience.tenure}</p>
            <p className="small text-muted">{experience.location}</p>
            {experience.employmentType ? (
              <p className="small text-muted">{experience.employmentType}</p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-12">
        {experience.positions.map((position) => (
          <section key={position.role}>
            <h3 className="title-section">{position.role}</h3>
            <p className="small mt-2 text-muted">
              {position.period}
              {position.current ? (
                <span className="ml-3 rounded bg-[color:var(--accent-soft)] px-2 py-0.5 font-semibold text-accent">
                  Current role
                </span>
              ) : null}
            </p>
            {position.summary ? (
              <p className="measure mt-4 text-lg font-medium">{position.summary}</p>
            ) : null}
            <ul className="mt-5 flex list-disc flex-col gap-2.5 pl-5 text-muted marker:text-accent">
              {position.highlights.map((highlight) => (
                <li key={highlight} className="max-w-[72ch] pl-1">
                  <MetricText>{highlight}</MetricText>
                </li>
              ))}
            </ul>
            <p className="small mt-5 max-w-[72ch] text-muted">
              <span className="font-semibold text-foreground">Stack: </span>
              {position.stack.join(", ")}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
