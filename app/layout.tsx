import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";
import { NAV_LINKS, SITE, SOCIAL_LINKS } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.shortName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
  },
  alternates: {
    canonical: SITE.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-50 text-slate-900 antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
            <Container className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
              <Link
                href="/"
                className="flex flex-col text-sm font-semibold leading-tight text-slate-900"
              >
                <span className="text-base font-semibold">
                  Cameron &apos;Redgie&apos; Redgwell
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Loyalty &amp; Hotel Experience Consultant
                </span>
              </Link>
              <div className="flex flex-wrap items-center gap-3 md:justify-end">
                <nav
                  aria-label="Primary"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600"
                >
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="transition hover:text-slate-900"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <CTAButton
                  href="/contact"
                  className="min-w-[160px]"
                  eventData={{ placement: "site-header" }}
                >
                  Book a consult
                </CTAButton>
              </div>
            </Container>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-slate-200 bg-white py-12">
            <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {SITE.shortName}
                </p>
                <p className="text-sm text-slate-500">{SITE.description}</p>
              </div>
              <div className="flex gap-4 text-sm font-medium text-slate-600">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-slate-900"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </Container>
          </footer>
        </div>
      </body>
    </html>
  );
}
