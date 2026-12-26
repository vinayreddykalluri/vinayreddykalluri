import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllPostSlugs, getPostBySlug } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { getBlogPostingJsonLd } from "@/lib/structured-data";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: post.date,
    tags: post.tags ?? [],
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const postJsonLd = getBlogPostingJsonLd({
    title: post.title,
    description: post.description,
    slug,
    publishedTime: post.date,
    tags: post.tags ?? [],
  });

  const others = (await getAllPosts()).filter((item) => item.slug !== slug).slice(0, 2);

  return (
    <div className="shell py-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd) }}
      />
      <div className="mx-auto max-w-[44rem]">
        <article>
          <Link href="/blog" className="link inline-flex min-h-11 items-center">All writing</Link>
          <h1 className="title-page mt-4">{post.title}</h1>
          <p className="mt-5 text-xl text-muted">{post.description}</p>
          <p className="small mt-5 border-b border-line pb-8 text-muted">
            {formatDate(post.date)}
            {post.tags?.length ? `, on ${post.tags.join(", ")}` : ""}
          </p>
          <div className="pt-4 text-lg leading-relaxed">{post.content}</div>
        </article>
        {others.length ? (
          <nav aria-label="More writing" className="mt-16">
            <h2 className="title-item mb-4">Read next</h2>
            <ul className="border-b border-line">
              {others.map((item) => (
                <li key={item.slug} className="row">
                  <div className="py-5">
                    <Link href={`/blog/${item.slug}`} className="row-link text-lg font-semibold">
                      {item.title}
                    </Link>
                    <p className="mt-1 text-muted">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </div>
  );
}
