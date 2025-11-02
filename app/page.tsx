import type { Metadata } from "next";
import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";
import EmailCaptureForm from "@/components/EmailCaptureForm";
import SectionHeading from "@/components/SectionHeading";
import TestimonialSlider from "@/components/TestimonialSlider";
import {
  PROOF_POINTS,
  RECENT_WINS,
  SERVICES,
  SITE,
  TESTIMONIALS,
  VALUE_PILLARS,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "365 Nights. Real Loyalty. Real Results.",
  description:
    "Cameron 'Redgie' Redgwell helps hotels, airlines, and banks build loyalty that members feel — not just earn.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.shortName,
      url: SITE.url,
      jobTitle: "Loyalty & Hotel Experience Consultant",
      sameAs: [
        "https://www.linkedin.com/in/redgie-placeholder",
        "https://www.youtube.com/@redgie-placeholder",
        "https://www.instagram.com/redgie-placeholder",
      ],
      knowsAbout: [
        "Hotel loyalty",
        "Guest experience",
        "Rewards marketing",
        "Travel content",
      ],
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.shortName,
      url: SITE.url,
      founder: {
        "@id": `${SITE.url}/#person`,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Consultation",
        email: SITE.email,
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="space-y-24 pb-24 pt-10 sm:space-y-28 sm:pb-32 sm:pt-16 lg:space-y-32">
        <section className="bg-gradient-to-b from-white to-slate-50">
          <Container className="grid gap-14 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-20 lg:py-24">
            <div className="space-y-8">
              <div className="space-y-6 text-left">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
                  Loyalty &amp; hotel experience
                </p>
                <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                  365 Nights. Real Loyalty. Real Results.
                </h1>
                <p className="max-w-xl text-lg text-slate-600 sm:text-xl">
                  I help hotels, airlines, and banks design loyalty that guests
                  feel — not just earn. Let&apos;s turn program mechanics into
                  stories that spark repeat stays and member love.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <CTAButton
                  href="/contact"
                  className="min-w-[160px]"
                  eventData={{ placement: "home-hero", intent: "book-consult" }}
                >
                  Book a consult
                </CTAButton>
                <CTAButton
                  href="/media-kit"
                  variant="secondary"
                  className="min-w-[180px]"
                  eventData={{ placement: "home-hero", intent: "media-kit" }}
                >
                  Download media kit
                </CTAButton>
              </div>
              <div className="flex flex-wrap items-center gap-3 rounded-full border border-slate-200 bg-white p-3 text-xs font-medium uppercase tracking-[0.25em] text-slate-500 shadow-sm sm:text-[0.7rem]">
                {PROOF_POINTS.map((point) => (
                  <span
                    key={point}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-slate-600"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-sm backdrop-blur">
              <SectionHeading
                eyebrow="What changes"
                title="From loyalty mechanics to loyalty moments"
                description="Frontline scripts, creator content, and member journeys that prove the value of your tiers, points, and partnerships."
              />
              <ul className="mt-8 space-y-5 text-sm text-slate-600">
                {SERVICES.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-3 rounded-2xl bg-slate-50/60 p-4"
                  >
                    <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-sky-500" />
                    <span className="text-base">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section>
          <Container className="space-y-12">
            <SectionHeading
              eyebrow="Where we focus"
              title="Three loyalty levers that move the score"
              description="Audits, guest content, and go-to-market plays designed around a year of living as your most demanding member."
              align="center"
            />
            <div className="grid gap-6 md:grid-cols-3">
              {VALUE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="text-xl font-semibold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600">{pillar.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <Container className="space-y-12">
            <SectionHeading
              eyebrow="Recent wins"
              title="Proof from the loyalty trenches"
              description="Engagement spikes that stuck, teams that rallied, and partners that stayed on for more."
              align="center"
            />
            <div className="grid gap-6 md:grid-cols-3">
              {RECENT_WINS.map((win) => (
                <div
                  key={win.title}
                  className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 text-left shadow-inner"
                >
                  <h3 className="text-lg font-semibold text-slate-900">
                    {win.title}
                  </h3>
                  <p className="text-sm text-slate-600">{win.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section>
          <Container className="grid gap-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:items-center">
            <SectionHeading
              eyebrow="Testimonials"
              title="Trusted by teams who obsess over guest loyalty"
              description="Two decades of travel content plus 365 nights in-brand means you get frontline empathy, not slideware."
            />
            <TestimonialSlider testimonials={TESTIMONIALS} />
          </Container>
        </section>

        <section>
          <Container>
            <EmailCaptureForm />
          </Container>
        </section>

        {/* Legacy section preserved for reference:
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
          <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between bg-white py-32 px-16 dark:bg-black sm:items-start">
            <img
              src="/next.svg"
              alt="Next.js logo"
              width={100}
              height={20}
            />
            <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
              <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                To get started, edit the page.tsx file.
              </h1>
              <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                Looking for a starting point or more instructions? Head over to
                Templates or the Learning center.
              </p>
            </div>
          </main>
        </div>
        */}
      </div>
    </>
  );
}
