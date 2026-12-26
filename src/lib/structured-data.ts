import { certifications, honors } from "@/data/credentials";
import { siteConfig } from "@/data/profile";
import { absoluteUrl, DEFAULT_OG_IMAGE_PATH } from "@/lib/seo";

export function getPersonAndWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": absoluteUrl("/#person"),
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: absoluteUrl("/"),
        email: siteConfig.contact.email,
        award: honors.map((honor) => `${honor.title}, ${honor.from} (${honor.year})`),
        hasCredential: certifications.map((item) => ({
          "@type": "EducationalOccupationalCredential",
          name: `${item.name} - ${item.level}`,
          credentialCategory: "certification",
          url: item.verifyUrl,
          validFrom: item.issued,
          expires: item.expires,
          recognizedBy: { "@type": "Organization", name: item.issuer },
        })),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Atlanta",
          addressRegion: "Georgia",
          addressCountry: "US",
        },
        sameAs: [
          siteConfig.contact.linkedin,
          siteConfig.contact.github,
          siteConfig.contact.medium,
        ],
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl("/"),
        name: siteConfig.name,
        description: siteConfig.summary,
        inLanguage: "en-US",
      },
    ],
  };
}

type BlogPostingOptions = {
  title: string;
  description: string;
  slug: string;
  publishedTime: string;
  tags: string[];
};

export function getBlogPostingJsonLd({
  title,
  description,
  slug,
  publishedTime,
  tags,
}: BlogPostingOptions) {
  const postUrl = absoluteUrl(`/blog/${slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: publishedTime,
    dateModified: publishedTime,
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
    },
    mainEntityOfPage: postUrl,
    url: postUrl,
    image: absoluteUrl(DEFAULT_OG_IMAGE_PATH),
    keywords: tags,
    inLanguage: "en-US",
  };
}
