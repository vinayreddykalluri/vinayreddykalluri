import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SkillsExplorer } from "@/components/skills-explorer";
import { buildSkillUsage, usageStats } from "@/lib/skill-usage";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Skills",
  description:
    "The stack behind eight years of backend engineering, cross-referenced against the roles that used it: Java, Spring Boot, Apache Kafka, AWS, and the datastores, tooling, and testing around them.",
  path: "/skills",
});

export default function SkillsPage() {
  const usage = buildSkillUsage();
  const stats = usageStats(usage);

  return (
    <>
      <PageHeader
        title="Skills, ranked by use"
        glyph={String(stats.total)}
        lede={`${stats.total} technologies checked against my work history: ${stats.proven} were part of a role, and ${stats.deep} carried through three or more.`}
      />
      <SkillsExplorer usage={usage} />
    </>
  );
}
