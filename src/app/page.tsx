import Link from "next/link";
import type { Metadata } from "next";
import { CredentialCards } from "@/components/credential-cards";
import { GithubStats } from "@/components/github-stats";
import { HomeStory } from "@/components/home-story";
import { Pipeline } from "@/components/pipeline";
import { MergeGraph } from "@/components/merge-graph";
import { RoleReel } from "@/components/role-reel";
import { StackBand } from "@/components/stack-band";
import { WorkStack } from "@/components/work-stack";
import { contributions } from "@/data/contributions";
import { certifications, honors } from "@/data/credentials";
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
    "Lead backend engineer portfolio focused on high-throughput microservices, Kafka event systems, and AWS backend platforms.",
  path: "/",
});

/**
 * The opening story. Every figure is stated in the named role's highlights in
 * src/data/experience.ts.
 */
const CHAPTERS = [
  { title: "Scale gets messy.", figure: "1M+", detail: "events a day through event-driven healthcare services.", place: "Cognizant, for Anthem" },
  { title: "Give every record a lane.", figure: "20+", detail: "services migrated onto one Spring Boot standard on AWS.", place: "Hays, for Anthem" },
  { title: "Expect failure. Recover from it.", figure: "99.9%+", detail: "data consistency, held by idempotency, retries and dead-letter handling.", place: "UST, for Elevance Health" },
  { title: "Then make it fast.", figure: "\u221275%", detail: "migration load time, through parallel processing and SQL tuning.", place: "UST, for Elevance Health" },
];

const SHELF = ["First rank, Gold Medal", "Hack-A-Roo, 5th prize", "Meritorious Award, twice", "Organizer, Android Amaze '15"];

const STACK = [
  [
    { name: "Java", icon: "openjdk" },
    { name: "Spring Boot", icon: "springboot" },
    { name: "Apache Kafka", icon: "apachekafka" },
    { name: "AWS" },
  ],
  [
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Redis", icon: "redis" },
    { name: "MySQL", icon: "mysql" },
    { name: "Microservices" },
  ],
];

export default async function HomePage() {
  const posts = await getAllPosts();
  const { contact, workAuthorization } = siteConfig;
  const roles = allPositions.map((position) => ({
    role: position.role,
    company: position.company.company,
    period: position.period,
    summary: position.summary ?? "",
    href: `/career#${slugify(position.company.company)}`,
    year: position.period.match(/\d{4}/)?.[0] ?? "",
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonAndWebsiteJsonLd()) }}
      />

      <HomeStory chapters={CHAPTERS}>
        <div className="mt-6 grid items-end gap-x-12 gap-y-7 lg:grid-cols-[1.2fr_1fr]">
          <p className="max-w-[34ch] text-xl font-semibold leading-snug md:text-[1.75rem] md:leading-tight">
            {siteConfig.role} building backend systems that stay stable when scale gets messy.
          </p>
          <div className="lg:justify-self-end">
            <div className="flex flex-wrap gap-2">
              <a href="#work" className="btn btn-primary btn-large">See my work</a>
              <a href={`mailto:${contact.email}`} className="btn btn-large">Email me</a>
            </div>
            <p className="dim mt-4">
              {workAuthorization.availability}. {workAuthorization.visa}.
            </p>
          </div>
        </div>
      </HomeStory>

      <section id="work" className="-scroll-mt-20" aria-labelledby="work-title">
        <h2 id="work-title" className="sr-only">Selected work</h2>
        <WorkStack projects={projects} />
      </section>

      <section className="field section relative" aria-labelledby="lab-title">
        <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 id="lab-title" className="title-panel" data-lines>Go on, break it</h2>
            <p className="mt-6 max-w-[38ch] text-lg md:text-xl">
              A working model of a Kafka consumer group. Stop a consumer and its backlog
              grows until the group rebalances. Send a bad record and it retries, then
              gets parked without blocking anyone.
            </p>
            <Link href="/blog/designing-reliable-kafka-pipelines" className="btn mt-8">
              How I design for this
            </Link>
          </div>
          <Pipeline />
        </div>
      </section>

      <section aria-label="Core stack" className="relative bg-background">
        <StackBand rows={STACK} />
      </section>

      <section className="shell pb-[clamp(4.5rem,9vw,9rem)]">
        <h2 className="title-section mb-10 md:mb-16" data-lines>Seven roles, one direction</h2>
        <RoleReel roles={roles} />
        <Link href="/career" className="btn btn-primary btn-large mt-8">Full career</Link>
      </section>

      <section id="open-source" className="ink section overflow-hidden">
        <div className="shell">
          {contributions.map((item) => (
            <article key={item.sha}>
              <h2 className="title-panel max-w-[14ch]" data-lines>My code ships inside Spring AI</h2>
              <div className="my-12 md:my-14">
                <MergeGraph sha={item.sha} branches={item.branches} />
              </div>
              <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <h3 className="title-item">{item.title}</h3>
                  <p className="measure mt-3 text-lg text-muted">{item.summary}</p>
                </div>
                <div>
                  <blockquote className="mb-6">
                    <p className="title-role font-extrabold text-accent">&ldquo;{item.thanks.quote}&rdquo;</p>
                    <footer className="mt-2 text-muted">
                      {item.maintainer}, on{" "}
                      <a href={item.thanks.url} target="_blank" rel="noreferrer" className="link">the pull request</a>
                    </footer>
                  </blockquote>
                  <p>
                    {item.filesChanged} files, +{item.additions} &minus;{item.deletions}. Landed{" "}
                    {formatDate(item.landedAt)} by {item.maintainer}, a Spring AI maintainer.
                  </p>
                  <a href={item.commitUrl} target="_blank" rel="noreferrer" className="btn btn-primary mt-5">
                    View the commit <span aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
          <div className="mt-20 md:mt-28"><GithubStats /></div>
        </div>
      </section>

      <section id="credentials" className="credential-ground section overflow-hidden" aria-labelledby="credentials-title">
        <div className="shell">
          <h2 id="credentials-title" className="title-panel max-w-[13ch]" data-lines>Twice certified by Anthropic</h2>
          <p className="mt-6 mb-12 max-w-[46ch] text-lg md:mb-16 md:text-xl">
            Two proctored exams on using Claude and building with it, passed in the same year I shipped
            my own LLM products.
          </p>
          <CredentialCards items={certifications} />
          <h3 className="title-section mt-20 md:mt-28" data-lines>And on the shelf</h3>
          <ul className="mt-8 grid gap-x-12 md:grid-cols-2" data-stagger>
            {SHELF.map((title) => honors.find((honor) => honor.title === title)!).map((honor) => (
              <li key={honor.title} className="shelf-item" data-rise>
                <p className="title-role font-extrabold">{honor.title}</p>
                <p className="mt-2">{honor.from}, {honor.year}</p>
              </li>
            ))}
          </ul>
          <Link href="/about#recognition" className="btn btn-primary btn-large mt-10">All honors</Link>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <h2 className="title-section" data-lines>Writing</h2>
            <Link href="/blog" className="link">All writing</Link>
          </div>
          <ul className="border-b border-line" data-stagger>
            {posts.slice(0, 3).map((post) => (
              <li key={post.slug} className="row" data-rise>
                <div className="grid gap-x-10 gap-y-3 py-9 md:grid-cols-[1.4fr_1fr] md:py-12">
                  <h3 className="title-role">
                    <Link href={`/blog/${post.slug}`} className="row-link">{post.title}</Link>
                  </h3>
                  <div>
                    <p className="text-lg text-muted">{post.description}</p>
                    <p className="small mt-2 text-muted">{formatDate(post.date)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
