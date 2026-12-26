"use client";

import { usePathname } from "next/navigation";
import { CopyEmail } from "@/components/copy-email";
import { siteConfig } from "@/data/profile";

/** Closes every page with the same next step, except the page it leads to. */
export function ContactBand() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return <div className="border-t border-line" />;

  const { contact, workAuthorization } = siteConfig;

  return (
    <section className="field" aria-labelledby="contact-band-title">
      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-8 py-14 md:py-20">
        <div>
          <h2 id="contact-band-title" className="title-page max-w-[18ch]">
            Hiring for backend or platform work?
          </h2>
          <p className="dim mt-4 text-lg">
            {workAuthorization.availability}. {workAuthorization.visa}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`mailto:${contact.email}`} className="btn btn-primary">
            Email me
          </a>
          <CopyEmail email={contact.email} />
        </div>
      </div>
    </section>
  );
}
