"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/health-assistant", label: "Health Assistant" },
  { href: "/resources", label: "Resources" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || (href !== "/about" && pathname.startsWith(href));

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/about" className="site-brand" onClick={() => setOpen(false)}>
          <span className="site-brand-mark">dp</span>
          <span>
            <span className="site-brand-name">dp4health</span>
            <span className="site-brand-tagline">Digital Platform for Health</span>
          </span>
        </Link>

        <div className="site-nav-links">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`site-nav-link${isActive(item.href) ? " active" : ""}`}>
              {item.label}
            </Link>
          ))}
        </div>

        <button className="site-menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Open menu" aria-expanded={open}>
          <span />
          <span />
          <span />
        </button>
      </nav>

      {open ? (
        <div className="site-mobile-menu">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`site-mobile-link${isActive(item.href) ? " active" : ""}`} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
