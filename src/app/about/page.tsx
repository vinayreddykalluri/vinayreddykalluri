import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { MetricText } from "@/components/metric-text";
import { CredentialCards } from "@/components/credential-cards";
import { PageHeader } from "@/components/page-header";
import { certifications, honors } from "@/data/credentials";
import { siteConfig } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Story and professional philosophy of Vinay Reddy Kalluri: India to U.S., builder mindset, and mission-driven engineering.",
  path: "/about",
});

export default function AboutPage() {
  const { credentials } = siteConfig;

  return (
    <>
      <PageHeader
        title="About"
        glyph="VRK"
        lede="I build backend systems that stay reliable under pressure, communicate clearly to stakeholders, and create measurable business outcomes."
      />

      <div className="shell grid gap-x-16 gap-y-12 pb-16 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-5 text-lg">
          {siteConfig.aboutNarrative.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="measure">{paragraph}</p>
          ))}
        </div>
        <section className="self-start rounded-xl bg-surface p-6 md:p-8">
          <h2 className="title-item">How I work</h2>
          <ul className="mt-3">
            {siteConfig.mindset.map((principle) => (
              <li key={principle} className="border-t border-line py-4 first:border-t-0">
                {principle}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="field">
        <div className="shell py-14 md:py-20">
          <h2 className="title-item">Mission</h2>
          <p className="mt-4 max-w-[46ch] text-2xl font-semibold leading-snug tracking-tight md:text-[2rem] md:leading-tight">
            {siteConfig.mission}
          </p>
        </div>
      </section>

      <section className="section"><div className="shell">
        <h2 className="title-section" data-lines>From India to Atlanta</h2>
        <ol className="mt-8 border-b border-line">
          {siteConfig.journey.map((step) => (
            <li key={step.year} className="grid gap-x-8 gap-y-1 border-t border-line py-6 md:grid-cols-[10rem_1fr]">
              <span className="font-semibold tabular-nums text-accent">{step.year}</span>
              <div>
                <h3 className="title-item">{step.title}</h3>
                <p className="measure mt-2 text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6">
          <Link href="/timeline" className="link">See the full timeline</Link>
        </p>
      </div></section>

      <section id="education" className="section"><div className="shell">
        <h2 className="title-section" data-lines>Education</h2>
        <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {siteConfig.education.map((item) => (
            <article key={item.degree} className="flex flex-wrap items-start gap-5">
              <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg border border-line bg-white p-2">
                <Image
                  src={item.logo}
                  alt={item.logoAlt}
                  width={160}
                  height={80}
                  className="h-auto max-h-full w-full object-contain"
                />
              </div>
              <div className="min-w-[14rem] flex-1">
                <h3 className="title-item">{item.degree}</h3>
                <p className="mt-1">{item.institution}</p>
                <p className="small text-muted">{item.period}</p>
                <ul className="mt-3 list-disc pl-5 text-muted marker:text-accent">
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section id="certifications" className="credential-ground section overflow-hidden"><div className="shell">
        <h2 className="title-section" data-lines>Certifications</h2>
        <div className="mt-10"><CredentialCards items={certifications} /></div>
        <p className="mt-8 max-w-[60ch] text-lg">
          Before those, a short course in network management at IIT Kharagpur (June 2015).
        </p>
      </div></section>

      <section id="recognition" className="section"><div className="shell">
        <h2 className="title-section" data-lines>Recognition</h2>
        <ul className="mt-10 border-b border-line" data-stagger>
          {honors.map((honor) => (
            <li key={honor.title} className="row" data-rise>
              <div className="grid gap-x-8 gap-y-2 py-7 md:grid-cols-[7rem_1.2fr_1fr] md:items-baseline">
                <span className="text-xl font-semibold tabular-nums text-accent">{honor.year}</span>
                <div>
                  <h3 className="title-role">
                    {honor.href ? (
                      <a href={honor.href} target="_blank" rel="noreferrer" className="row-link">
                        {honor.title} <span aria-hidden="true">&#8599;</span>
                      </a>
                    ) : honor.title}
                  </h3>
                  <p className="mt-1 font-semibold">{honor.from}</p>
                </div>
                <p className="text-muted">{honor.detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <h3 className="title-item mt-14">Impact at work</h3>
        <ul className="mt-3 md:columns-2 md:gap-x-12">
          {siteConfig.achievements.map((achievement) => (
            <li key={achievement} className="break-inside-avoid border-t border-line py-4">
              <MetricText>{achievement}</MetricText>
            </li>
          ))}
        </ul>
        <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-line pt-8 md:grid-cols-[2fr_1fr]">
          <div>
            <dt className="small text-muted">Publication</dt>
            <dd className="mt-1 font-semibold">{credentials.publication.title}</dd>
            <dd className="small mt-1 text-muted">
              {credentials.publication.venue}, {credentials.publication.date}
            </dd>
          </div>
          <div>
            <dt className="small text-muted">Languages</dt>
            <dd className="mt-1 font-semibold">{credentials.languages.join(", ")}</dd>
          </div>
        </dl>
      </div></section>
    </>
  );
}
