import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { TimelineList } from "@/components/timeline-list";
import { timelineEvents } from "@/data/timeline";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Timeline",
  description:
    "Career milestones, project launches, awards, publications, and learning checkpoints, in the order they happened.",
  path: "/timeline",
});

export default function TimelinePage() {
  const events = [...timelineEvents].sort(
    (a, b) => +new Date(b.date) - +new Date(a.date),
  );

  return (
    <>
      <PageHeader
        title="Timeline"
        glyph="2012"
        lede="Career moves, shipped work, awards, publications and study since 2012, newest first."
      />
      <TimelineList events={events} />
    </>
  );
}
