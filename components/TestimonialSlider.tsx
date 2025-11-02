"use client";

import { useState } from "react";

interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

interface Props {
  testimonials: Testimonial[];
}

export default function TestimonialSlider({ testimonials }: Props) {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  if (!total) {
    return null;
  }

  const current = testimonials[index];

  const goTo = (direction: "next" | "prev") => {
    setIndex((prev) => {
      if (direction === "next") {
        return (prev + 1) % total;
      }

      return (prev - 1 + total) % total;
    });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="space-y-4" aria-live="polite">
        <p className="text-lg font-medium text-slate-900">
          &ldquo;{current.quote}&rdquo;
        </p>
        <div className="text-sm font-semibold text-slate-700">
          {current.name}
          <span className="ml-2 font-normal text-slate-500">{current.title}</span>
        </div>
      </div>
      {total > 1 ? (
        <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
          <div>
            {index + 1} / {total}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => goTo("prev")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
              aria-label="Previous testimonial"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => goTo("next")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
              aria-label="Next testimonial"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
