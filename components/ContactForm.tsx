"use client";

import { useState, type FormEvent } from "react";
import { SERVICES } from "@/lib/site";

const inputClasses =
  "w-full border-2 border-verde-900 bg-cream-50 px-4 py-3.5 text-base text-verde-900 placeholder:text-verde-900/40 focus:outline-none focus:ring-2 focus:ring-clay-500 focus:ring-offset-2 focus:ring-offset-cream-100";

const labelClasses = "mb-2 block text-xs font-bold uppercase tracking-widest text-verde-800";

/** Quote-request form. UI only — no submission backend is wired up. */
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="border-2 border-verde-900 bg-verde-900 p-8 text-cream-50 md:p-10"
      >
        <p className="font-display text-3xl font-bold md:text-4xl">Got it. 🤠</p>
        <p className="mt-4 max-w-md text-base leading-relaxed text-cream-200/90">
          Thanks for reaching out — we&apos;ll text you a quote, usually the same
          business day. If it&apos;s urgent, call us and a real human will pick up.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate={false} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={labelClasses}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Jane Doe"
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="(214) 555-0000"
          className={inputClasses}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="address" className={labelClasses}>
          Service address
        </label>
        <input
          id="address"
          name="address"
          type="text"
          required
          autoComplete="street-address"
          placeholder="1234 Lakewood Blvd, Dallas, TX"
          className={inputClasses}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="service" className={labelClasses}>
          What do you need?
        </label>
        <select id="service" name="service" required defaultValue="" className={inputClasses}>
          <option value="" disabled>
            Pick a service…
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name} — {s.price}
            </option>
          ))}
          <option value="other">Something else / not sure</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={labelClasses}>
          Anything we should know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Gate code, dog's name, what the last crew got wrong…"
          className={inputClasses}
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full bg-clay-500 px-8 py-4 text-sm font-bold uppercase tracking-wide text-cream-50 transition-colors hover:bg-clay-600 sm:w-auto"
        >
          Send My Free Quote Request
        </button>
        <p className="mt-3 text-xs text-verde-700">
          No spam, no sales calls at dinner. We text once with your quote, and that&apos;s it.
        </p>
      </div>
    </form>
  );
}
