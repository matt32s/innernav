"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/content/site";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  function active(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="in-shell header-inner">
        <Link
          prefetch={false}
          href="/"
          className="brand-wordmark"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            IN
          </span>
          Inner Navigation
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              prefetch={false}
              key={link.href}
              href={link.href}
              aria-current={active(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          ref={trigger}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <noscript>
        <style>{".menu-button { display: none; }"}</style>
        <nav
          className="mobile-nav in-shell"
          aria-label="Mobile without JavaScript"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </noscript>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav in-shell"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link) => (
            <Link
              prefetch={false}
              key={link.href}
              href={link.href}
              aria-current={active(link.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
