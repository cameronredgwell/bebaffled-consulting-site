import type { Metadata } from "next";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book Cameron 'Redgie' Redgwell for loyalty consulting, speaking, or partnerships.",
};

export default function ContactPage() {
  return (
    <div className="bg-white py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <div className="space-y-8 rounded-3xl border border-slate-200 bg-slate-50/70 p-8 shadow-inner">
          <SectionHeading
            eyebrow="Contact"
            title="Let&apos;s design loyalty guests feel"
            description="Share your brief below or email me directly. I reply within two business days with next steps."
          />
          <div className="space-y-4 text-sm text-slate-600">
            <p>
              Email: <a className="font-medium text-slate-900" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
            <p>
              Availability: APAC, Europe, Middle East. Remote-first with in-market sprints by request.
            </p>
            <p>
              Let me know if you need NDAs or procurement setup ahead of time and we&apos;ll handle it.
            </p>
          </div>
        </div>
        <ContactForm />
      </Container>
    </div>
  );
}
