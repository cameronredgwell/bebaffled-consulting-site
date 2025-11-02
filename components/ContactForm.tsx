"use client";

import { useState } from "react";
import CTAButton from "@/components/CTAButton";
import { trackEvent } from "@/lib/tracking";

type Interest = "consulting" | "speaking" | "partnership";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: Interest;
  message: string;
}

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  interest: "consulting",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and message.");
      return;
    }

    try {
      setStatus("loading");
      setFeedback("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Contact request failed");
      }

      const { message } = await response.json();
      setStatus("success");
      setFeedback(message ?? "Thanks for reaching out! We'll reply shortly.");
      setForm(initialState);
      trackEvent("contact_success", { interest: form.interest });
    } catch (error) {
      console.error(error);
      setStatus("error");
      setFeedback("Something went wrong. Please try again or email us directly.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
    >
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Tell me about your project
        </h2>
        <p className="text-sm text-slate-600 sm:text-base">
          Share the essentials and I&apos;ll come back with next steps in two business days.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-slate-700">
            Name*
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            className="h-11 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            disabled={status === "loading"}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm font-medium text-slate-700">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={handleChange}
            className="h-11 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            disabled={status === "loading"}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email*
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            className="h-11 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            disabled={status === "loading"}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-medium text-slate-700">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            className="h-11 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            disabled={status === "loading"}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="interest" className="text-sm font-medium text-slate-700">
          I&apos;m interested in*
        </label>
        <select
          id="interest"
          name="interest"
          value={form.interest}
          onChange={handleChange}
          className="h-11 rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          disabled={status === "loading"}
          required
        >
          <option value="consulting">Consulting</option>
          <option value="speaking">Speaking</option>
          <option value="partnership">Partnership</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-slate-700">
          Project details*
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          disabled={status === "loading"}
          required
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CTAButton
          type="submit"
          className="w-full sm:w-auto"
          eventName="contact_submit"
          eventData={{ interest: form.interest }}
        >
          {status === "loading" ? "Sending..." : "Send message"}
        </CTAButton>
        {feedback ? (
          <p
            className={`text-sm ${status === "success" ? "text-emerald-600" : "text-rose-600"}`}
          >
            {feedback}
          </p>
        ) : null}
      </div>
    </form>
  );
}
