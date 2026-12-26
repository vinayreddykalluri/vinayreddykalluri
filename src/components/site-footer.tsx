import Link from "next/link";
import { ContactBand } from "@/components/contact-band";
import { primaryNav, secondaryNav, siteConfig } from "@/data/profile";

export function SiteFooter() {
  const { contact } = siteConfig;
  const elsewhere = [
    { label: "LinkedIn", href: contact.linkedin },
    { label: "GitHub", href: contact.github },
    { label: "Medium", href: contact.medium },
  ];
  const linkClass = "inline-flex min-h-8 items-center text-muted hover:text-foreground hover:underline underline-offset-4";

  return (
    <footer className="no-print">
      <ContactBand />
      <div className="shell flex flex-wrap justify-between gap-x-16 gap-y-8 py-12">
        <div className="max-w-sm">
          <p className="font-bold">{siteConfig.name}</p>
          <p className="small mt-1 text-muted">
            {siteConfig.role}, {siteConfig.location}
          </p>
          <p className="small mt-4 text-faint">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
        <nav aria-label="Footer" className="small grid grid-cols-3 gap-x-10 sm:gap-x-16">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <ul>
            {[...secondaryNav, { label: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <ul>
            {elsewhere.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
