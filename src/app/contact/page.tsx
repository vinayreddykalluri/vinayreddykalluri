import type { Metadata } from "next";
import { CopyEmail } from "@/components/copy-email";
import { PageHeader } from "@/components/page-header";
import { siteConfig } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Vinay Reddy Kalluri for backend engineering opportunities and collaboration.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact, workAuthorization, location } = siteConfig;

  const channels = [
    { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, "")}` },
    { label: "LinkedIn", value: "in/vinayreddykalluri", href: contact.linkedin, external: true },
    { label: "GitHub", value: "@vinayreddykalluri", href: contact.github, external: true },
    { label: "Medium", value: "vinayreddykalluri", href: contact.medium, external: true },
  ];
  const facts = [
    ["Open to", workAuthorization.availability],
    ["Work status", workAuthorization.visa],
    ["Based in", location],
    ["Focus", "Distributed systems, platform reliability, backend modernization"],
  ];

  return (
    <>
      <PageHeader
        title="Contact"
        glyph="@"
        lede="Hiring for backend or platform leadership, or want to work together on distributed systems? Email is the fastest way to reach me."
      />

      <section className="signal -mt-14 md:-mt-20">
        <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-10 md:py-14">
          <a
            href={`mailto:${contact.email}`}
            className="min-w-0 text-[clamp(1.125rem,4.6vw,2.5rem)] font-bold leading-tight tracking-tight underline decoration-black/35 decoration-2 underline-offset-8 [overflow-wrap:anywhere] hover:decoration-current"
          >
            {contact.email}
          </a>
          <CopyEmail email={contact.email} />
        </div>
      </section>

      <div className="shell grid gap-x-16 gap-y-12 py-14 md:grid-cols-2 md:py-20">
        <section>
          <h2 className="title-item mb-4">Other ways to reach me</h2>
          <ul className="border-b border-line">
            {channels.map((channel) => (
              <li key={channel.label} className="row">
                <div className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                  <span className="text-muted">{channel.label}</span>
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="row-link min-w-0 font-semibold [overflow-wrap:anywhere]"
                  >
                    {channel.value}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="title-item mb-4">Good to know</h2>
          <dl className="border-b border-line">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[6rem_1fr] gap-4 border-t border-line py-4">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
