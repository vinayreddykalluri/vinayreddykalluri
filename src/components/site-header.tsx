"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { primaryNav, secondaryNav, siteConfig } from "@/data/profile";

function isActivePath(currentPath: string, href: string) {
  const path = currentPath.replace(/\/$/, "");
  return path === href || path.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-background">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="py-2 font-bold tracking-tight">
          <span className="max-sm:hidden">{siteConfig.name}</span>
          <span className="sm:hidden">Vinay Kalluri</span>
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="mr-2 hidden lg:block">
            <ul className="flex">
              {primaryNav.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex h-16 items-center border-b-[3px] px-3.5 pt-[3px] font-medium ${
                        active
                          ? "border-accent text-foreground"
                          : "border-transparent text-muted hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ThemeToggle />
          <Link href="/contact" className="btn btn-primary min-h-11 px-4">
            Contact
          </Link>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="btn ml-1 min-h-11 px-3.5 lg:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-background lg:hidden"
        >
          <ul className="shell py-3">
            {[...primaryNav, ...secondaryNav].map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-12 items-baseline justify-between gap-4 py-2.5 ${
                      active ? "text-accent" : ""
                    }`}
                  >
                    <span className="text-lg font-semibold">{item.label}</span>
                    <span className="text-right text-[0.9375rem] text-muted">{item.hint}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
