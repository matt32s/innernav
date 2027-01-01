"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/content/site";
import AmberPulse from "@/components/motion/AmberPulse";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header border-b border-frequency/20">
      <div className="in-shell flex items-center justify-between gap-5 py-3">
        <Link
          href="/"
          className="brand-wordmark in-label text-cloud"
          style={{ fontWeight: 300 }}
        >
          <span className="brand-mark" aria-hidden="true">
            IN
          </span>
          INNER NAVIGATION
        </Link>

        {/* desktop */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`in-label flex min-h-11 items-center text-[9px] transition-colors ${
                  active
                    ? "border-b border-lift text-cloud"
                    : "text-haze hover:text-lift"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          {/* amber indicator dot, breathing */}
          <AmberPulse />
        </nav>

        {/* mobile trigger */}
        <button
          type="button"
          className="in-label min-h-11 text-haze lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-frequency/20 bg-ink lg:hidden"
        >
          <ul className="in-shell py-4">
            {NAV_LINKS.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`in-label block py-3 ${
                      active ? "text-cloud" : "text-haze"
                    }`}
                  >
                    {active && <AmberPulse className="mr-3 align-middle" />}
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
