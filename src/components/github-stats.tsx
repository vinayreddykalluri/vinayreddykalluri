"use client";

import { useEffect, useState } from "react";
import { contributions } from "@/data/contributions";
import seed from "@/data/github.json";
import { formatDate } from "@/lib/format";

type Featured = {
  name: string; description: string | null; url: string; language: string | null;
  stars: number; forks: number; topics: string[]; pushedAt: string;
};
type Upstream = {
  title: string;
  url: string;
  state: string;
  repo: string;
  createdAt: string;
  /** When the work actually landed upstream — not when the PR was opened. */
  landedAt?: string | null;
  landed?: boolean;
};

type Live = {
  ok?: boolean;
  updatedAt?: string;
  login?: string;
  url?: string;
  publicRepos?: number | null;
  followers?: number | null;
  memberSince?: string | null;
  commits?: number | null;
  commitsLast90?: number;
  lastActiveAt?: string | null;
  featured?: Featured[];
  upstream?: Upstream[];
  pullRequests?: number | null;
  /** Fields the Worker could not resolve, so the snapshot still supplies them. */
  degraded?: string[];
};

/**
 * `now` is null until the component has mounted. The build machine's clock and
 * the visitor's disagree, so a relative time in the static HTML would not match
 * on hydration; the calendar date does.
 */
function relative(iso: string | null | undefined, now: number | null) {
  if (!iso) return null;
  if (now === null) return `on ${formatDate(iso.slice(0, 10))}`;
  const diff = now - new Date(iso).getTime();
  if (Number.isNaN(diff)) return null;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  return months < 12 ? `${months}mo ago` : `${Math.round(months / 12)}y ago`;
}

/**
 * Live GitHub activity.
 *
 * Renders the build-time snapshot immediately, then swaps in live data from
 * the Worker's /api/github route. Never shows a spinner or an empty state:
 * if the fetch fails the seeded figures simply stay.
 */
export function GithubStats() {
  const [live, setLive] = useState<Live | null>(null);
  const [isLive, setIsLive] = useState(false);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    setNow(Date.now());
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Live | null) => {
        if (cancelled || !data || data.ok === false) return;
        setLive(data);
        setIsLive(true);
      })
      .catch(() => {
        /* keep the seeded values */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  /*
   * Live data only overrides a field it actually has.
   *
   * A plain `{ ...seed, ...live }` let a missing field win: the Worker was
   * sending `publicRepos: null` and `featured: []` whenever GitHub's core API
   * was throttled at the edge, so a successful fetch replaced a real 20 with an
   * em dash and emptied the projects grid. The Worker now omits what it could
   * not resolve, and this strips anything empty that still arrives, so live
   * data can only ever improve on the snapshot.
   */
  const fresh: Live = Object.fromEntries(
    Object.entries(live ?? {}).filter(
      ([, value]) =>
        value !== null &&
        value !== undefined &&
        !(Array.isArray(value) && value.length === 0),
    ),
  );

  const data: Live = { ...seed, ...fresh };
  const lastActive = relative(data.lastActiveAt, now);
  const staleFields = live?.degraded?.length ?? 0;

  const figures = [
    { value: data.commits?.toLocaleString() ?? "—", label: "Commits authored" },
    {
      value: data.commitsLast90 != null ? String(data.commitsLast90) : "—",
      label: "Commits, last 90 days",
    },
    { value: String(data.publicRepos ?? "—"), label: "Public repositories" },
    {
      value: data.pullRequests != null ? String(data.pullRequests) : "—",
      label: "Pull requests opened",
    },
  ];

  // Upstream work already has its own feature above this block, so only list
  // contributions the feature does not cover.
  const upstream = (data.upstream ?? []).filter(
    (pr) => !contributions.some((item) => item.repo === pr.repo && item.title === pr.title),
  );

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h3 className="title-item">On GitHub</h3>
        <a
          href={data.url ?? "https://github.com/vinayreddykalluri"}
          target="_blank"
          rel="noreferrer"
          className="link"
        >
          @{data.login ?? "vinayreddykalluri"}
        </a>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end">
            <dt className="small text-muted">{f.label}</dt>
            <dd className="text-5xl font-extrabold tracking-tight md:text-7xl tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>

      {upstream.length ? (
        <ul className="mt-8">
          {upstream.map((pr) => (
            <li key={pr.url} className="row">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <a href={pr.url} target="_blank" rel="noreferrer" className="row-link font-semibold">
                  {pr.title}
                </a>
                {/*
                  Report whether the work landed, not the PR state. A project
                  that rebases contributions in leaves the PR "closed" with
                  merged=false even though the commit is upstream, and
                  "closed" on a portfolio reads as rejected.
                */}
                <span className="small text-muted">
                  {pr.repo},{" "}
                  {pr.landed
                    ? `merged ${relative(pr.landedAt ?? pr.createdAt, now)}`
                    : `${pr.state}, opened ${relative(pr.createdAt, now)}`}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      {data.featured?.length ? (
        <ul className="mt-8 grid border-b border-line md:grid-cols-2 md:gap-x-10">
          {data.featured.slice(0, 6).map((repo) => (
            <li key={repo.url} className="row">
              <div className="py-5">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="row-link break-words font-semibold"
                >
                  {repo.name}
                </a>
                <p className="small mt-1 text-muted">{repo.description}</p>
                <p className="small mt-1.5 text-faint">
                  {[repo.language, repo.stars > 0 ? `${repo.stars} ${repo.stars === 1 ? "star" : "stars"}` : null]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      {/*
        The footnote states which it is. Claiming "live" over a payload that
        quietly fell back to the last build is the kind of small lie that makes
        every other number on the page unverifiable.
      */}
      <p className="small mt-4 text-faint">
        {lastActive ? `Last pushed ${lastActive}. ` : ""}
        {isLive && staleFields === 0
          ? "Live from the GitHub API, cached for 10 minutes."
          : isLive
            ? `Live from the GitHub API, with ${staleFields} ${
                staleFields === 1 ? "figure" : "figures"
              } from the last build.`
            : "Figures from the last site build."}
      </p>
    </div>
  );
}
