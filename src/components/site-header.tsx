"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MotionToggle } from "@/components/motion-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { primaryNav, secondaryNav, siteConfig } from "@/data/profile";

function isActivePath(currentPath: string, href: string) {
  const path = currentPath.replace(/\/$/, "");
  return path === href || path.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement | null>(null);
  const menuButton = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Away while reading down, back on the way up, and see-through over a field.
  // Written straight to the element: this runs on every scroll event.
  useEffect(() => {
    const element = header.current;
    if (!element) return;
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const ground = document.querySelector('[data-ground="field"]');
      const over = !!ground && ground.getBoundingClientRect().bottom > 72;
      element.toggleAttribute("data-over", over && !menuOpen);
      if (Math.abs(y - last) > 6) {
        element.toggleAttribute("data-hidden", y > last && y > 160 && !menuOpen);
        last = y;
      }
      if (menuOpen) element.removeAttribute("data-hidden");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname, menuOpen]);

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
    <header ref={header} className="site-header">
      <div className="shell flex h-full items-center justify-between gap-4">
        <Link href="/" className="whitespace-nowrap py-2 text-lg font-extrabold tracking-tight">
          <span className="max-sm:hidden">{siteConfig.name}</span>
          <span className="sm:hidden">VRK</span>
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
                      className="nav-link flex"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <MotionToggle />
          <ThemeToggle />
          <Link href="/contact" className="btn btn-primary ml-1 min-h-11 px-4 max-[380px]:hidden">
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
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-background lg:hidden"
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
                    <span className="text-2xl font-extrabold tracking-tight">{item.label}</span>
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
