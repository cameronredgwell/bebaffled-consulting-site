"use client";

import { useState } from "react";
import CTAButton from "@/components/CTAButton";
import { trackEvent } from "@/lib/tracking";

interface FormState {
  name: string;
  email: string;
}

const initialState: FormState = {
  name: "",
  email: "",
};

export default function EmailCaptureForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      setStatus("error");
      setMessage("Please add your name and email.");
      return;
    }

    try {
      setStatus("loading");
      setMessage("");

      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Subscription failed");
      }

      setStatus("success");
      setForm(initialState);
      setMessage("Thanks! Check your inbox for the latest loyalty insights soon.");
      trackEvent("subscribe_success", { placement: "home" });
    } catch (error) {
      console.error(error);
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-2">
        <h3 className="text-2xl font-semibold text-slate-900">Stay in the loop</h3>
        <p className="text-sm text-slate-600">
          Insights from 365 nights on the road. No fluff, just plays you can run next week.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-slate-700">
            Name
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
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email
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
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <CTAButton
          type="submit"
          className="w-full sm:w-auto"
          eventName="subscribe_submit"
          eventData={{ placement: "home" }}
        >
          {status === "loading" ? "Submitting..." : "Join the list"}
        </CTAButton>
        {message ? (
          <p
            className={`text-sm ${status === "success" ? "text-emerald-600" : "text-rose-600"}`}
          >
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
