"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

const serviceOptions = [
  "Airport Transfer",
  "Corporate Transportation",
  "Outstation Travel",
  "Hotel Transfer",
  "Event Transportation",
  "Other",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Enquiry from ${form.name || "website visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\n${form.message}`,
    );
    window.location.href = `${siteConfig.emailHref}?subject=${subject}&body=${body}`;
  }

  const fieldClass =
    "w-full rounded-[3px] border border-brand-line bg-white px-4 py-3 text-sm text-brand-ink placeholder:text-brand-ink-muted focus:border-brand-navy focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="text"
        name="name"
        required
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        className={fieldClass}
      />
      <input
        type="email"
        name="email"
        required
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        className={fieldClass}
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        className={fieldClass}
      />
      <select
        name="service"
        required
        value={form.service}
        onChange={handleChange}
        className={fieldClass}
      >
        <option value="" disabled>
          Select Service
        </option>
        {serviceOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <textarea
        name="message"
        required
        rows={5}
        placeholder="Your Message"
        value={form.message}
        onChange={handleChange}
        className={fieldClass}
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
      >
        Send Message
      </button>
    </form>
  );
}
