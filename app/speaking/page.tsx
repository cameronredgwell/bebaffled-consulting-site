import type { Metadata } from "next";
import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";
import SectionHeading from "@/components/SectionHeading";
import { SPEAKING_FORMATS, SPEAKING_REQUIREMENTS, SPEAKING_TAKEAWAYS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "Book Cameron 'Redgie' Redgwell for keynotes, panels, and fireside chats on loyalty, guest experience, and rewards marketing.",
};

export default function SpeakingPage() {
  return (
    <div className="bg-white py-20 sm:py-24">
      <Container className="space-y-16">
        <header className="space-y-6 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
            Speaking
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Customer Check: What&apos;s Still Missing?
          </h1>
          <p className="max-w-4xl text-lg text-slate-600 sm:text-xl">
            Cameron brings loyalty strategy, creator storytelling, and frontline empathy into the room. Audiences leave with ready-to-run fixes and a renewed obsession with guests.
          </p>
          <CTAButton
            href="/contact"
            className="min-w-[180px]"
            eventData={{ placement: "speaking-hero" }}
          >
            Check availability
          </CTAButton>
        </header>

        <section className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-8 shadow-inner">
            <SectionHeading
              eyebrow="Talk takeaways"
              title="Give your loyalty program a guest-side health check"
              description="Designed for loyalty, CX, and commercial teams who want the creator, guest, and strategist view in one session."
            />
            <ul className="space-y-4 text-sm text-slate-600">
              {SPEAKING_TAKEAWAYS.map((takeaway) => (
                <li key={takeaway} className="flex items-start gap-3">
                  <span className="mt-[6px] inline-flex h-2 w-2 flex-none rounded-full bg-sky-500" />
                  <span className="text-base">{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="space-y-4">
              <SectionHeading
                eyebrow="Formats"
                title="Built for your stage"
                description="Mix and match to suit executive summits, loyalty conferences, and internal kickoffs."
              />
              <ul className="space-y-3 text-sm text-slate-600">
                {SPEAKING_FORMATS.map((format) => (
                  <li key={format} className="flex items-start gap-3">
                    <span className="mt-[6px] inline-flex h-2 w-2 flex-none rounded-full bg-slate-300" />
                    <span className="text-base">{format}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4 rounded-2xl bg-slate-900 p-6 text-white">
              <h2 className="text-lg font-semibold">Tech &amp; media requirements</h2>
              <ul className="space-y-2 text-sm text-slate-200">
                {SPEAKING_REQUIREMENTS.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <span className="mt-[6px] inline-flex h-2 w-2 flex-none rounded-full bg-sky-400" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-slate-900 px-6 py-10 text-white shadow-lg sm:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Let&apos;s put loyalty back in the spotlight
              </h2>
              <p className="max-w-xl text-sm text-slate-300 sm:text-base">
                Share your event brief and we&apos;ll tailor the story to your audience. Stage, studio, or remote keynotes available worldwide.
              </p>
            </div>
            <CTAButton
              href="/contact"
              variant="secondary"
              className="border border-white/20 bg-white/10 text-white hover:bg-white/20"
              eventData={{ placement: "speaking-cta" }}
            >
              Start the conversation
            </CTAButton>
          </div>
        </section>
      </Container>
    </div>
  );
}
