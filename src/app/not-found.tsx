import Link from "next/link";
import type { Metadata } from "next";
import { primaryNav } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Not Found",
  description: "The requested page could not be found.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <div className="shell py-20 md:py-28">
      <h1 className="title-page">This page does not exist</h1>
      <p className="measure mt-5 text-lg text-muted">
        The link may be old or mistyped. One of these is probably what you were after.
      </p>
      <ul className="mt-8 max-w-xl border-b border-line">
        {[{ label: "Home", href: "/", hint: "Start here" }, ...primaryNav].map((item) => (
          <li key={item.href} className="row">
            <div className="flex justify-between gap-4 py-4">
              <Link href={item.href} className="row-link font-semibold">{item.label}</Link>
              <span className="text-muted">{item.hint}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
