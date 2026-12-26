"use client";

import { usePathname } from "next/navigation";
import { CopyEmail } from "@/components/copy-email";
import { StretchText } from "@/components/stretch-text";
import { siteConfig } from "@/data/profile";

/** Closes every page with the same next step, except the page it leads to. */
export function ContactBand() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;
  const { contact, workAuthorization } = siteConfig;

  return (
    <section className="signal overflow-hidden" aria-labelledby="contact-band-title">
      <div className="shell py-16 md:py-24">
        <h2 id="contact-band-title" className="display-name">
          <StretchText text="Let's talk" />
        </h2>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <p className="max-w-[40ch] text-lg font-medium md:text-xl">
            Hiring for backend or platform work? {workAuthorization.availability}. {workAuthorization.visa}.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={`mailto:${contact.email}`} className="btn btn-primary btn-large">Email me</a>
            <CopyEmail email={contact.email} />
          </div>
        </div>
      </div>
    </section>
  );
}
