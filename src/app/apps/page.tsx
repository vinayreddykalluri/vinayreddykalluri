import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Apps",
  description:
    "Android apps by KVR Dev Labs: Flames Match party games and Keep Motive daily quotes, published on Google Play.",
  path: "/apps",
});

const apps = [
  {
    name: "Flames Match: Desi Party Games",
    tagline: "Party games on everyone's phone — no sign-up, just a room code.",
    description:
      "The classic FLAMES name game plus a full party suite: Would You Rather, Never Have I Ever, Who's Most Likely To and Group FLAMES, played live across phones over shared room codes. Six content vibes — including Desi, Shaadi and College modes — tune the questions to the group.",
    facts: [
      ["Platform", "Android · Google Play"],
      ["Stack", "Flutter · Firebase (Firestore, Auth, App Check)"],
      ["Privacy", "No accounts; names and history stay on-device"],
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.flutter_match.flames_match",
    privacyUrl:
      "https://github.com/vinayreddykalluri/flames_match_privacy/blob/main/README.md",
  },
  {
    name: "Keep Motive — Daily Quotes",
    tagline: "A quiet daily nudge: one quote, every day.",
    description:
      "A small, focused app that delivers a daily motivational quote without feeds, streaks of guilt, or noise. Built to be opened in seconds and closed feeling slightly better.",
    facts: [
      ["Platform", "Android · Google Play"],
      ["Stack", "Flutter"],
    ],
    playUrl:
      "https://play.google.com/store/apps/details?id=com.keep_motive.keep_motive",
    privacyUrl: null,
  },
] as const;

export default function AppsPage() {
  return (
    <>
      <PageHeader
        title="Android apps"
        glyph="APK"
        lede="Designed, built and run solo as KVR Dev Labs, from product and code to release engineering and store presence. Published on Google Play."
      />
      <div className="shell pb-12">
        {apps.map((app) => (
          <article key={app.name} data-rise className="grid gap-x-12 gap-y-8 border-t border-line py-12 md:grid-cols-[1.5fr_1fr] md:py-16">
            <div>
              <h2 className="title-section" data-lines>{app.name}</h2>
              <p className="mt-3 text-lg font-medium">{app.tagline}</p>
              <p className="measure mt-4 text-muted">{app.description}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={app.playUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Get it on Google Play
                </a>
                {app.privacyUrl ? (
                  <a href={app.privacyUrl} target="_blank" rel="noopener noreferrer" className="link">
                    Privacy policy
                  </a>
                ) : null}
              </div>
            </div>
            <dl className="self-start">
              {app.facts.map(([label, value]) => (
                <div key={label} className="border-t border-line py-3.5 first:border-t-0 first:pt-0">
                  <dt className="small text-muted">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
        <p className="border-t border-line pt-8 text-muted">
          Need help with an app? Write to{" "}
          <a href="mailto:kalluri.vinayreddy@gmail.com" className="link [overflow-wrap:anywhere]">
            kalluri.vinayreddy@gmail.com
          </a>
          . Replies usually land within a day.
        </p>
      </div>
    </>
  );
}
