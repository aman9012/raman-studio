"use client";

import { useRef } from "react";

import ContactField from "./ContactField";
import useContactForm from "./useContactForm";

const SERVICE_OPTIONS = [
  "Wedding Photography",
  "Wedding Videography",
  "Product Photography",
  "Commercial & Ad Shoots",
  "Portraits & Events",
  "Other",
];

const fieldStyles =
  "w-full border-b border-[var(--border)] bg-transparent pb-3 text-[var(--text-primary)] outline-none transition-colors duration-300 focus:border-[var(--accent)]";

export default function ContactForm() {
  const { data, updateField, status, errorMessage, submit } = useContactForm();
  const honeypotRef = useRef<HTMLInputElement>(null);

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-secondary)] p-10 text-center">
        <p className="font-[var(--font-cormorant)] text-3xl text-[var(--text-primary)]">
          Message sent.
        </p>
        <p className="mt-3 text-[var(--text-secondary)]">
          Thank you for reaching out — we&apos;ll get back to you within a day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={(event) => submit(event, honeypotRef.current?.value ?? "")} className="space-y-8">
      {/* Honeypot — invisible to real visitors, bots fill every field they find */}
      <input
        ref={honeypotRef}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <div className="grid gap-8 sm:grid-cols-2">
        <ContactField label="Full Name">
          <input
            required
            type="text"
            value={data.name}
            onChange={(event) => updateField("name", event.target.value)}
            className={fieldStyles}
          />
        </ContactField>

        <ContactField label="Email">
          <input
            required
            type="email"
            value={data.email}
            onChange={(event) => updateField("email", event.target.value)}
            className={fieldStyles}
          />
        </ContactField>

        <ContactField label="Phone">
          <input
            required
            type="tel"
            value={data.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className={fieldStyles}
          />
        </ContactField>

        <ContactField label="Service">
          <select
            value={data.service}
            onChange={(event) => updateField("service", event.target.value)}
            className={fieldStyles}
          >
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </ContactField>
      </div>

      <ContactField label="Event Date (optional)">
        <input
          type="date"
          value={data.eventDate}
          onChange={(event) => updateField("eventDate", event.target.value)}
          className={fieldStyles}
        />
      </ContactField>

      <ContactField label="Message">
        <textarea
          required
          rows={4}
          value={data.message}
          onChange={(event) => updateField("message", event.target.value)}
          className={`${fieldStyles} resize-none`}
        />
      </ContactField>

      {status === "error" && <p className="text-sm text-red-500">{errorMessage}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D4A74B] via-[#E0B65C] to-[#C88A2C] px-10 py-4 text-sm font-medium uppercase tracking-[0.22em] text-black transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(212,167,75,.45)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
