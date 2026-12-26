import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { externalArticles } from "@/data/blog";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Technical notes, architecture writing, and engineering insights by Vinay Reddy Kalluri.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getAllPosts();
  const blogListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/blog/${post.slug}`),
      name: post.title,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListJsonLd) }}
      />
      <PageHeader
        title="Writing"
        glyph="Aa"
        lede="Notes on backend architecture, and lessons a team can apply in production."
      />
      <div className="shell pb-16">
        <ul className="border-b border-line">
          {posts.map((post) => (
            <li key={post.slug} className="row">
              <div className="grid gap-x-8 gap-y-2 py-8 md:grid-cols-[10rem_1fr]">
                <p className="small pt-1 text-muted">{formatDate(post.date)}</p>
                <div>
                  <h2 className="title-section" data-rise>
                    <Link href={`/blog/${post.slug}`} className="row-link">{post.title}</Link>
                  </h2>
                  <p className="measure mt-3 text-lg text-muted">{post.description}</p>
                  {post.tags?.length ? (
                    <p className="small mt-3 text-faint">{post.tags.join(", ")}</p>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
        {externalArticles.map((article) => (
          <section key={article.href} className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-xl bg-surface p-6 md:p-8">
            <div>
              <h2 className="title-item">{article.title}</h2>
              <p className="measure mt-2 text-muted">{article.description}</p>
            </div>
            <a className="btn" href={article.href} target="_blank" rel="noreferrer">
              Open Medium <span aria-hidden="true">&#8599;</span>
            </a>
          </section>
        ))}
      </div>
    </>
  );
}
