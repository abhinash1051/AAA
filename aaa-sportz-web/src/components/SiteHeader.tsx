"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { COMPANY, NAV } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y < 400) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // home page opens on the full-screen showreel: no header until the visitor scrolls
  const homeTop = pathname === "/" && !scrolled;

  return (
    <>
      <header className={`nav${scrolled || open ? " is-scrolled" : ""}${(hidden || homeTop) && !open ? " is-hidden" : ""}`}>
        <div className="container nav__in">
          <Link className="brand" href="/" aria-label="AAA Sportz home">
            <Image src="/brand/new1.png" alt="AAA Sportz" width={600} height={200} priority style={{ height: 40, width: "auto" }} />
          </Link>
          <nav className="nav__links" aria-label="Primary">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`nav__link${isActive(n.href) ? " is-active" : ""}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="nav__right">
            <Link href="/contact" className="btn btn--sm nav__cta">
              <span>Start a project</span>
              <span className="arw">→</span>
            </Link>
            <button
              className={`burger${open ? " is-open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.href}>
              <Link className="menu__link" href={n.href} tabIndex={open ? 0 : -1}>
                <i>0{i + 1}</i>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu__foot">
          <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <span>Noida · New Delhi · Kolkata · Patna</span>
        </div>
      </div>
    </>
  );
}
