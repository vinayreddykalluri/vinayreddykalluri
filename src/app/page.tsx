import Link from "next/link";
import type { Metadata } from "next";
import { GithubStats } from "@/components/github-stats";
import { MetricText } from "@/components/metric-text";
import { Pipeline } from "@/components/pipeline";
import { contributions } from "@/data/contributions";
import { allPositions } from "@/data/experience";
import { siteConfig } from "@/data/profile";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { formatDate, slugify } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { getPersonAndWebsiteJsonLd } from "@/lib/structured-data";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Home",
  description:
    "Senior Java Backend Engineer portfolio focused on high-throughput microservices, Kafka event systems, and AWS backend platforms.",
  path: "/",
});

/**
 * Headline outcomes, each linked to the role it happened in. Every figure is
 * stated in that role's highlights in src/data/experience.ts.
 */
const OUTCOMES = [
  { figure: "\u221275%", label: "migration load time", note: "Parallel processing, SQL tuning and batch orchestration", company: "UST" },
  { figure: "99.9%+", label: "data consistency", note: "Idempotency, sequencing and dead-letter handling", company: "UST" },
  { figure: "\u221240%", label: "manual processing", note: "Automated sales incentive compensation", company: "UST" },
  { figure: "+20%", label: "API performance", note: "Async execution, Redis caching and JVM tuning", company: "UST" },
  { figure: "20+", label: "services migrated", note: "Standardized onto Spring Boot on AWS", company: "Hays" },
  { figure: "1M+", label: "events per day", note: "Event-driven services for Anthem", company: "Cognizant" },
] as const;

function SectionHead({ title, href, more }: { title: string; href?: string; more?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 md:mb-10">
      <h2 className="title-section">{title}</h2>
      {href ? <Link href={href} className="link">{more}</Link> : null}
    </div>
  );
}

export default async function HomePage() {
  const posts = await getAllPosts();
  const current = allPositions[0];
  const { contact, workAuthorization } = siteConfig;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonAndWebsiteJsonLd()) }}
      />

      <section className="field">
        <div className="shell grid items-center gap-x-14 gap-y-12 py-12 md:py-16 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div>
            <h1 className="title-hero">
              Backend systems that stay stable when scale gets messy.
            </h1>
            <p className="dim mt-6 max-w-[52ch] text-lg">{siteConfig.summary}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <Link href="/projects" className="btn btn-primary">See my work</Link>
              <a href={`mailto:${contact.email}`} className="btn">Email me</a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="btn">
                LinkedIn
              </a>
            </div>
            <dl className="mt-9 grid gap-x-6 gap-y-3 border-t border-[color:var(--field-line)] pt-5 text-[0.9375rem] sm:grid-cols-3">
              {[
                ["Now", `${siteConfig.role}, ${current.company.company}`],
                ["Open to", workAuthorization.availability],
                ["Work status", workAuthorization.visa],
              ].map(([label, value]) => (
                <div key={label} className="max-sm:grid max-sm:grid-cols-[6rem_1fr]">
                  <dt className="dim">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <Pipeline />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="What changed after it shipped" />
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-10 lg:grid-cols-3 lg:gap-y-14">
            {OUTCOMES.map((item) => (
              <li key={item.label}>
                <p className="figure text-accent">{item.figure}</p>
                <p className="mt-2 text-lg font-semibold leading-snug">{item.label}</p>
                <p className="small mt-1 text-muted">{item.note}</p>
                <Link
                  href={`/career#${slugify(item.company)}`}
                  className="small inline-flex min-h-8 items-center text-muted underline decoration-line underline-offset-4 hover:text-accent"
                >
                  At {item.company}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Selected work" href="/projects" more="All work" />
          <ul className="border-b border-line">
            {projects.slice(0, 3).map((project) => (
              <li key={project.name} className="row">
                <div className="grid gap-x-10 gap-y-3 py-7 md:grid-cols-[1fr_1.5fr] md:py-9">
                  <div>
                    <h3 className="title-item">
                      <Link href={`/projects#${slugify(project.name)}`} className="row-link">
                        {project.name}
                      </Link>
                    </h3>
                    <p className="small mt-1.5 text-muted">{project.period}</p>
                  </div>
                  <div>
                    <p className="text-muted"><MetricText>{project.impact}</MetricText></p>
                    <p className="small mt-3 text-faint">{project.stack.join(", ")}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Experience" href="/career" more="Full career" />
          <ol className="border-b border-line">
            {allPositions.map((position) => (
              <li key={`${position.company.company}-${position.role}`} className="row">
                <div className="grid gap-x-10 gap-y-0.5 py-4 sm:grid-cols-[1.5fr_1fr_auto] sm:items-baseline">
                  <Link
                    href={`/career#${slugify(position.company.company)}`}
                    className="row-link text-lg font-semibold leading-snug"
                  >
                    {position.role}
                  </Link>
                  <span className="text-muted">{position.company.company}</span>
                  <span className="small tabular-nums text-muted sm:w-44 sm:text-right">
                    {position.period}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="open-source" className="section">
        <div className="shell">
          <SectionHead title="Open source" />
          {contributions.map((item) => (
            <article
              key={item.sha}
              className="mb-12 grid gap-x-12 gap-y-6 rounded-xl bg-surface p-6 md:grid-cols-[1.5fr_1fr] md:p-10"
            >
              <div>
                <p className="small text-muted">
                  Merged into{" "}
                  <a href={item.repoUrl} target="_blank" rel="noreferrer" className="link">
                    {item.repo}
                  </a>{" "}
                  on {formatDate(item.landedAt)}
                </p>
                <h3 className="title-section mt-3">{item.title}</h3>
                <p className="mt-4 text-muted">{item.summary}</p>
              </div>
              <div className="md:self-end">
                <dl className="small grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5">
                  {[
                    ["Branches", item.branches.join(", ")],
                    ["Change", `${item.filesChanged} files, +${item.additions} \u2212${item.deletions}`],
                    ["Committed by", `${item.maintainer}, maintainer`],
                  ].map(([label, value]) => (
                    <div key={label} className="contents">
                      <dt className="text-muted">{label}</dt>
                      <dd className="font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a href={item.commitUrl} target="_blank" rel="noreferrer" className="btn mt-5">
                  View commit <span className="font-mono text-sm">{item.sha}</span>
                </a>
              </div>
            </article>
          ))}
          <GithubStats />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead title="Writing" href="/blog" more="All writing" />
          <ul className="border-b border-line">
            {posts.slice(0, 3).map((post) => (
              <li key={post.slug} className="row">
                <div className="grid gap-x-10 gap-y-2 py-6 md:grid-cols-[1fr_1fr_auto]">
                  <h3 className="title-item">
                    <Link href={`/blog/${post.slug}`} className="row-link">{post.title}</Link>
                  </h3>
                  <p className="text-muted">{post.description}</p>
                  <p className="small text-muted md:w-28 md:text-right">{formatDate(post.date)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
