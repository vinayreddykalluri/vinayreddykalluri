"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Company mark, resolved through the Worker's /api/logo proxy.
 *
 * The logo.dev token lives only as a Cloudflare secret on the Worker, so it
 * never appears in this bundle, in page source, or in git.
 *
 * Falls back to a monogram whenever the image cannot load — no token
 * configured, an unknown domain, or the request failing — so the layout is
 * identical either way and nothing renders as a broken image.
 */
export function CompanyLogo({
  domain,
  name,
  size = 48,
}: {
  domain?: string;
  name: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // An image can fail before hydration attaches onError, in which case the
  // event is never seen and the browser's broken-image icon stays on screen.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  const monogram = name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const box =
    "flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-white";

  if (!domain || failed) {
    return (
      <div
        className={box}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <span className="text-sm font-bold text-[#142d9f]">
          {monogram}
        </span>
      </div>
    );
  }

  return (
    <div className={box} style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={`/api/logo?d=${encodeURIComponent(domain)}&s=${size * 2}`}
        alt={`${name} logo`}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-[70%] w-[70%] object-contain"
      />
    </div>
  );
}
