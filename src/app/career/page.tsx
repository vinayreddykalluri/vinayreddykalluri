import Link from "next/link";
import type { Metadata } from "next";
import { CareerChart } from "@/components/career-chart";
import { ExperienceCard } from "@/components/experience-card";
import { PageHeader } from "@/components/page-header";
import { experiences } from "@/data/experience";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Career",
  description:
    "Career journey and impact metrics across backend engineering roles in healthcare and enterprise systems.",
  path: "/career",
});

export default function CareerPage() {
  return (
    <>
      <PageHeader
        title="Career"
        glyph="2017"
        lede="Backend engineering for healthcare and enterprise platforms since 2017, most recent first."
      />
      <div className="shell">
        <CareerChart experiences={experiences} />
        <div className="mt-14">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.company} experience={experience} />
          ))}
        </div>
        <p className="border-t border-line py-12">
          See also <Link href="/skills" className="link">skills by role</Link>,{" "}
          <Link href="/about#education" className="link">education</Link> and the{" "}
          <Link href="/timeline" className="link">full timeline</Link>.
        </p>
      </div>
    </>
  );
}
