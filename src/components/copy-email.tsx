"use client";

import { useEffect, useState } from "react";

/** For anyone whose browser has no mail client behind mailto: links. */
export function CopyEmail({ email }: { email: string }) {
  const [result, setResult] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (result !== "copied") return;
    const timer = setTimeout(() => setResult("idle"), 2500);
    return () => clearTimeout(timer);
  }, [result]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  };

  return (
    <button type="button" className="btn" onClick={copy}>
      <span aria-live="polite">
        {result === "copied" ? "Copied" : result === "failed" ? email : "Copy address"}
      </span>
    </button>
  );
}
