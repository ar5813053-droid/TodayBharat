"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { MAIN_NAV, SITE_NAME, SITE_TAGLINE } from "@/data/placeholder";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top announcement bar */}
      <div className="bg-[var(--color-black)] px-4 py-1.5 text-center text-xs text-white/90">
        <span className="font-medium">{SITE_NAME}</span>
        <span className="mx-2 text-white/40">|</span>
        <span>{SITE_TAGLINE}</span>
      </div>

      {/* Brand + actions */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-3xl">
            Today<span className="text-[var(--color-black)]">Bharat</span>
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[var(--color-grey-500)] sm:block">
            Digital News Portal
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-grey-700)] transition-colors hover:bg-[var(--color-grey-100)]"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-grey-700)] transition-colors hover:bg-[var(--color-grey-100)] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Search panel */}
      {searchOpen ? (
        <div className="border-t border-[var(--color-grey-200)] bg-white px-4 py-3">
          <form
            action="/search"
            method="get"
            className="mx-auto flex max-w-2xl gap-2"
            role="search"
          >
            <label htmlFor="site-search" className="sr-only">
              Search news
            </label>
            <input
              id="site-search"
              name="q"
              type="search"
              placeholder="Search news, topics, places…"
              autoFocus
              className="flex-1 border border-[var(--color-grey-300)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
            />
            <button
              type="submit"
              className="bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-dark)]"
            >
              Search
            </button>
          </form>
        </div>
      ) : null}

      {/* Desktop navigation */}
      <nav
        className="hidden border-t border-[var(--color-grey-200)] lg:block"
        aria-label="Main navigation"
      >
        <ul className="mx-auto flex max-w-7xl items-center gap-0 overflow-x-auto px-2">
          {MAIN_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block whitespace-nowrap px-3 py-2.5 text-sm font-semibold uppercase tracking-wide text-[var(--color-grey-800)] transition-colors hover:bg-[var(--color-grey-50)] hover:text-[var(--color-primary)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile navigation */}
      {mobileOpen ? (
        <nav
          className="border-t border-[var(--color-grey-200)] bg-white lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col py-2">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-[var(--color-grey-800)] hover:bg-[var(--color-grey-50)] hover:text-[var(--color-primary)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
