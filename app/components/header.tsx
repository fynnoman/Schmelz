"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/verein", label: "Verein" },
  { href: "/sportarten", label: "Sportarten" },
  { href: "/trainingszeiten", label: "Trainingszeiten" },
  { href: "/veranstaltungen", label: "Veranstaltungen" },
  { href: "/mitgliedschaft", label: "Mitgliedschaft" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 flex items-center justify-between py-4 md:py-5 gap-4">
        <Link
          href="/"
          className="flex items-baseline gap-2 md:gap-3 text-ink min-w-0"
          aria-label="Zur Startseite"
        >
          <span className="font-display text-xl md:text-[1.75rem] leading-none whitespace-nowrap">
            SG Schmelz
          </span>
          <span className="hidden md:inline text-[11px] uppercase tracking-[0.22em] text-muted">
            seit 1963
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-[0.95rem]">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline text-ink hover:text-ocker-deep transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <Link
              href="/mitgliedschaft"
              className="btn-primary text-[0.9rem] py-2.5 px-4"
            >
              Probetraining
            </Link>
          </div>
          <button
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setOpen(!open)}
            className="lg:hidden h-11 w-11 -mr-2 flex flex-col items-center justify-center gap-[6px] shrink-0"
          >
            <span
              className={`h-[1.5px] w-6 bg-ink transition-transform ${
                open ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-ink transition-transform ${
                open ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line bg-cream">
          <div className="mx-auto max-w-[1360px] px-5 py-6 flex flex-col gap-3.5">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl text-ink leading-none"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/mitgliedschaft"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 self-start"
            >
              Kostenloses Probetraining
            </Link>
            <div className="mt-6 pt-6 border-t border-line/80 flex flex-col gap-1 text-sm text-ink/70">
              <a href="tel:06887888666" className="font-medium text-ink">06887 888666</a>
              <a href="mailto:sg-schmelz@t-online.de" className="text-ink/70">sg-schmelz@t-online.de</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
