# Vinay Reddy Kalluri - Personal Website

Frontend-only personal website built with:

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Static export (`output: "export"`)
- MDX blog support

## Run

```bash
npm run dev
```

Open `http://localhost:3000`.

## Build and Preview Static Output

```bash
npm run build
npm run start
```

Build output is generated in `out/`.

## SEO Setup

Set the production site URL before building/deploying:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This is used for canonical URLs, sitemap URLs, and structured metadata.

## Structure

```text
src/
  app/
    page.tsx                 # Home
    about/page.tsx           # About
    career/page.tsx          # Career
    projects/page.tsx        # Projects
    blog/page.tsx            # Blog listing
    blog/[slug]/page.tsx     # Blog post page
    timeline/page.tsx        # Timeline
    contact/page.tsx         # Contact
  components/
    site-header.tsx
    site-footer.tsx
    experience-card.tsx
    project-card.tsx
    reveal-on-scroll.tsx
  content/blog/
    *.mdx                    # MDX posts with frontmatter
  data/
    profile.ts
    experience.ts
    projects.ts
    timeline.ts
    blog.ts
  lib/
    blog.ts                  # MDX loader + frontmatter parser
    format.ts
    mdx-components.tsx
```

## Content Updates

- Profile and contact: `src/data/profile.ts`
- Career: `src/data/experience.ts`
- Projects: `src/data/projects.ts`
- Timeline events: `src/data/timeline.ts`
- External blog links: `src/data/blog.ts`
- MDX posts: `src/content/blog/*.mdx`

## Deploy

Hosting is Cloudflare Workers (static assets). The domain is registered at
Porkbun, with DNS served by Cloudflare.

`next build` writes the static export to `out/`, and `wrangler.jsonc` points a
Worker at that directory. No server code runs — the Worker only serves assets.

```bash
npm run build      # writes out/
npm run preview    # serve the built output locally via wrangler
npm run deploy     # build, then publish to Cloudflare
```

First-time setup on a new machine:

```bash
npx wrangler login
```

### Routing notes

- `next.config.ts` sets `trailingSlash: true`, so pages emit as
  `out/about/index.html`. `html_handling: "auto-trailing-slash"` serves those
  at `/about/`.
- `not_found_handling: "404-page"` serves the exported `out/404.html`. On
  Workers this must be set explicitly — unlike Pages, it is not inferred.

### DNS

`vinayreddykalluri.com` stays registered at Porkbun; only the nameservers point
to Cloudflare. A Workers Custom Domain then requires no manual DNS record —
Cloudflare creates the record and issues the certificate.

### Deploys

Pushing to `main` deploys the site. Cloudflare Workers Builds is connected to
this repository and runs `npm run build` then `npx wrangler deploy` on every
push to the production branch, so what is deployed cannot drift from what is on
`main`. Nothing needs to be installed or configured locally for this, and no API
token is stored in the repository — Cloudflare pulls from GitHub through its own
app authorisation.

`npm run deploy` still works for deploying from a laptop without pushing.

This replaced a nightly GitHub Actions workflow. That workflow needed a
`CLOUDFLARE_API_TOKEN` repository secret to deploy, which was never added, so it
failed on all sixteen of its scheduled runs and never deployed anything. In the
meantime two commits — the Apps page, `app-ads.txt`, and the Search Console
verification file — sat on `main` undeployed for ten days. Deploying on push
removes the gap that allowed that, and needs no credential to go stale.

The build-time GitHub snapshot in `src/data/github.json` now refreshes on every
push rather than nightly. Visitors always see live figures regardless: the
homepage replaces the snapshot with data from `/api/github` shortly after load.

