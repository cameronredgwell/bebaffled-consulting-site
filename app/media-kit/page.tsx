import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";
import SectionHeading from "@/components/SectionHeading";
import { BIO, MEDIA_LINKS, SITE, SOCIAL_LINKS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Media Kit",
  description:
    "Download bios, approved headshots, and brand assets for Cameron 'Redgie' Redgwell.",
};

export default function MediaKitPage() {
  return (
    <div className="bg-white py-20 sm:py-24">
      <Container className="space-y-16">
        <header className="space-y-6 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
            Media Kit
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Cameron &apos;Redgie&apos; Redgwell
          </h1>
          <p className="max-w-3xl text-lg text-slate-600 sm:text-xl">
            Approved bios, imagery, and brand assets for speaking, consulting, and media appearances.
          </p>
          <CTAButton
            href="/media-kit/media-kit.zip"
            className="min-w-[200px]"
            eventData={{ placement: "media-kit-hero" }}
          >
            Download full media kit
          </CTAButton>
        </header>

        <section className="grid gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)]">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8 shadow-inner">
            <SectionHeading
              eyebrow="Short bio"
              title="Use for intros"
              description={BIO.short}
            />
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <SectionHeading eyebrow="Long bio" title="Full version" />
            <p className="text-base leading-7 text-slate-600">{BIO.long}</p>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <SectionHeading
              eyebrow="Headshot"
              title="Approved portrait"
              description="Available in transparent PNG and layered PSD on request."
            />
            <div className="flex h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/80 via-slate-900 to-slate-900 text-white shadow-lg">
              <p className="text-center text-sm uppercase tracking-[0.3em] text-white/80">
                Headshot placeholder
              </p>
            </div>
            <CTAButton
              href="/media-kit/headshot.jpg"
              variant="secondary"
              className="w-full sm:w-auto"
              eventData={{ placement: "media-kit-headshot" }}
            >
              Download headshot
            </CTAButton>
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-8 shadow-inner">
            <SectionHeading
              eyebrow="Brand assets"
              title="Logos &amp; supporting files"
              description="Use these assets for decks, marketing materials, and editorial formats."
            />
            <ul className="space-y-3 text-sm text-slate-600">
              {MEDIA_LINKS.map((asset) => (
                <li key={asset.href} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
                  <span className="text-base font-medium text-slate-900">{asset.label}</span>
                  <CTAButton
                    href={asset.href}
                    variant="secondary"
                    className="min-w-[140px]"
                    eventData={{ placement: "media-kit-assets", asset: asset.label }}
                  >
                    Download
                  </CTAButton>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-slate-900 px-6 py-10 text-white shadow-lg sm:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Need something specific?
              </h2>
              <p className="max-w-xl text-sm text-slate-300 sm:text-base">
                For alternate crops, layered design files, or interview requests, connect directly with the studio.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-100">
                {SOCIAL_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <CTAButton
              href={`mailto:${SITE.email}`}
              variant="secondary"
              className="border border-white/20 bg-white/10 text-white hover:bg-white/20"
              eventData={{ placement: "media-kit-cta" }}
            >
              Email the studio
            </CTAButton>
          </div>
        </section>
      </Container>
    </div>
  );
}
