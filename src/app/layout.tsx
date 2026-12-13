import type { Metadata } from "next";
import { Source_Sans_3, Playfair_Display } from "next/font/google";
import { headers } from "next/headers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BreakingTicker } from "@/components/layout/BreakingTicker";
import { getBreakingNews } from "@/lib/data/articles";
import { SITE_DESCRIPTION, SITE_NAME } from "@/data/placeholder";
import type { BreakingItem } from "@/types";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — News that matters to Bharat`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://todaybharat.com"
  ),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = (await headers()).get("x-pathname") || "";
  const isAppShell =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/signup") ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/auth/");

  let items: BreakingItem[] = [];
  if (!isAppShell) {
    const breaking = await getBreakingNews();
    items = breaking.map((b) => ({
      id: b.id,
      text: b.text,
      href: b.href || "/latest-news",
    }));
  }

  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${playfair.variable} h-full`}
    >
      <body className="flex min-h-full flex-col font-sans antialiased">
        {!isAppShell ? (
          <>
            <Header />
            {items.length > 0 ? <BreakingTicker items={items} /> : null}
          </>
        ) : null}
        <main className="flex-1">{children}</main>
        {!isAppShell ? <Footer /> : null}
      </body>
    </html>
  );
}
