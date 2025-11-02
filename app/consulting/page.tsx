import type { Metadata } from "next";
import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";
import SectionHeading from "@/components/SectionHeading";
import {
  CONSULTING_ENGAGEMENTS,
  CONSULTING_FEE_START,
  CONSULTING_OFFERS,
  SITE,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Consulting",
  description:
    "Strategy audits, journey mapping, and ambassador programs that turn loyalty mechanics into moments guests feel.",
};

export default function ConsultingPage() {
  return (
    <div className="bg-white py-20 sm:py-24">
      <Container className="space-y-16">
        <header className="space-y-6 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
            Consulting
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Loyalty strategy shaped by 365 nights on the road
          </h1>
          <p className="max-w-3xl text-lg text-slate-600 sm:text-xl">
            I partner with loyalty leaders to uncover member friction, script new frontline moments, and launch programs that make elite recognition feel inevitable.
          </p>
          <CTAButton
            href="/contact"
            className="min-w-[180px]"
            eventData={{ placement: "consulting-hero" }}
          >
            Book a consult
          </CTAButton>
        </header>

        <section className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-8 shadow-inner">
            <SectionHeading
              eyebrow="What I do"
              title="Program tune-ups with frontline empathy"
              description="We focus on the member stories and guest touchpoints that make your loyalty mechanics worth remembering."
            />
            <ul className="space-y-4 text-sm text-slate-600">
              {CONSULTING_OFFERS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-[6px] inline-flex h-2 w-2 flex-none rounded-full bg-sky-500" />
                  <span className="text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <SectionHeading
              eyebrow="How we engage"
              title="Formats that fit your sprint"
              description="Flexible engagement options to debrief executives, unlock your next launch, or stay on as an embedded advisor."
            />
            <ul className="space-y-4 text-sm text-slate-600">
              {CONSULTING_ENGAGEMENTS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-[6px] inline-flex h-2 w-2 flex-none rounded-full bg-slate-300" />
                  <span className="text-base">{item}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-slate-900 p-6 text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">
                Fees
              </p>
              <p className="mt-3 text-2xl font-semibold">
                From {CONSULTING_FEE_START} per engagement
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Rates scale with scope, markets, and required travel. Remote-first advisory available worldwide.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-slate-900 px-6 py-10 text-white shadow-lg sm:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Ready to audit your loyalty experience?
              </h2>
              <p className="max-w-xl text-sm text-slate-300 sm:text-base">
                Share your brief and we&apos;ll schedule a discovery call within two business days. You&apos;ll get a tailored outline and timeline before we start.
              </p>
            </div>
            <CTAButton
              href="/contact"
              variant="secondary"
              className="border border-white/20 bg-white/10 text-white hover:bg-white/20"
              eventData={{ placement: "consulting-cta" }}
            >
              Talk to {SITE.shortName.split(" ")[0]}
            </CTAButton>
          </div>
        </section>
      </Container>
    </div>
  );
}
