import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { MetricText } from "@/components/metric-text";
import { PageHeader } from "@/components/page-header";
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

      <section id="recognition" className="section"><div className="shell">
        <h2 className="title-section" data-lines>Recognition</h2>
        <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h3 className="title-item">Honors</h3>
            <ul className="mt-3">
              {credentials.honors.map((honor) => (
                <li key={honor} className="border-t border-line py-4">{honor}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="title-item">Impact at work</h3>
            <ul className="mt-3">
              {siteConfig.achievements.map((achievement) => (
                <li key={achievement} className="border-t border-line py-4">
                  <MetricText>{achievement}</MetricText>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-line pt-8 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <dt className="small text-muted">Publication</dt>
            <dd className="mt-1 font-semibold">{credentials.publication.title}</dd>
            <dd className="small mt-1 text-muted">
              {credentials.publication.venue}, {credentials.publication.date}
            </dd>
          </div>
          <div>
            <dt className="small text-muted">Certifications</dt>
            <dd className="mt-1 font-semibold">{credentials.certifications}</dd>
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
