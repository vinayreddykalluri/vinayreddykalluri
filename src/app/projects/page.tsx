import Link from "next/link";
import type { Metadata } from "next";
import { MetricText } from "@/components/metric-text";
import { PageHeader } from "@/components/page-header";
import github from "@/data/github.json";
import { projects } from "@/data/projects";
import { slugify } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Case-study projects by Vinay Reddy Kalluri: problem, solution, tech stack, and measurable impact.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Work"
        glyph="</>"
        lede="Each project the same way: what changed, the problem behind it, and the technical decision that got there."
      />
      <div className="shell pb-16">
        {projects.map((project) => (
          <article
            key={project.name} data-rise
            id={slugify(project.name)}
            className="border-t border-line py-12 md:py-16"
          >
            <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-4">
              <div>
                <h2 className="title-section" data-lines>{project.name}</h2>
                <p className="small mt-2 text-muted">
                  {project.type}, {project.period}
                </p>
              </div>
              {project.href ? (
                <a href={project.href} target="_blank" rel="noreferrer" className="btn">
                  {project.hrefLabel ?? "Visit"}
                  <span aria-hidden="true">&#8599;</span>
                </a>
              ) : null}
            </div>

            <p className="mt-6 max-w-[52ch] text-xl font-medium leading-snug md:text-2xl md:leading-snug">
              <MetricText>{project.impact}</MetricText>
            </p>

            <div className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
              <div>
                <h3 className="text-base">Problem</h3>
                <p className="mt-2 max-w-[60ch] text-muted">{project.problem}</p>
              </div>
              <div>
                <h3 className="text-base">Approach</h3>
                <p className="mt-2 max-w-[60ch] text-muted">{project.solution}</p>
              </div>
            </div>
            <p className="small mt-6 text-muted">
              <span className="font-semibold text-foreground">Stack: </span>
              {project.stack.join(", ")}
            </p>
          </article>
        ))}

        <section className="border-t border-line py-12 md:py-16" aria-labelledby="code-title">
          <h2 id="code-title" className="title-section" data-lines>Code on GitHub</h2>
          <ul className="mt-8 grid border-b border-line md:grid-cols-2 md:gap-x-12">
            {github.featured.map((repo) => (
              <li key={repo.url} className="row" data-rise>
                <div className="py-6">
                  <h3 className="title-item">
                    <a href={repo.url} target="_blank" rel="noreferrer" className="row-link [overflow-wrap:anywhere]">
                      {repo.name.replaceAll("-", " ")}
                    </a>
                  </h3>
                  <p className="mt-2 text-muted">{repo.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-px border-t border-line md:grid-cols-2 md:gap-x-12">
          <div className="py-10">
            <h2 className="title-item">Android apps</h2>
            <p className="mt-2 text-muted">
              Built and run solo as KVR Dev Labs, published on Google Play.
            </p>
            <Link href="/apps" className="link mt-3 inline-block">See the apps</Link>
          </div>
          <div className="pb-10 md:pt-10">
            <h2 className="title-item">Open source</h2>
            <p className="mt-2 text-muted">
              A fix merged into Spring AI, plus public handbooks and projects.
            </p>
            <Link href="/#open-source" className="link mt-3 inline-block">See open source</Link>
          </div>
        </div>
      </div>
    </>
  );
}
