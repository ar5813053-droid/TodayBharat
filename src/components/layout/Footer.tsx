import Link from "next/link";
import { CATEGORIES, SITE_NAME, SITE_TAGLINE } from "@/data/placeholder";

const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[var(--color-grey-200)] bg-[var(--color-black)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block text-2xl font-bold">
              <span className="text-[var(--color-primary)]">Today</span>
              <span className="text-white">Bharat</span>
            </Link>
            <p className="mt-2 text-sm text-white/70">{SITE_TAGLINE}</p>
            <p className="mt-3 text-xs leading-relaxed text-white/50">
              A modern digital news portal for India and international readers.
              Phase 1 foundation — editorial content will be powered by a live
              CMS in a later release.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white/90">
              Sections
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={cat.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white/90">
              Explore
            </h3>
            <ul className="space-y-1.5">
              <li>
                <Link
                  href="/latest-news"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Latest News
                </Link>
              </li>
              <li>
                <Link
                  href="/trending"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Trending
                </Link>
              </li>
              <li>
                <Link
                  href="/videos"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Videos
                </Link>
              </li>
              <li>
                <Link
                  href="/photos"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Photos
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white/90">
              Information
            </h3>
            <ul className="space-y-1.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p>Built for Phase 1 — foundation release.</p>
        </div>
      </div>
    </footer>
  );
}
