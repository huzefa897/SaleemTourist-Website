"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

const serviceOptions = [
  "Airport Transfer",
  "Corporate Transportation",
  "Outstation Travel",
  "Hotel Transfer",
  "Event Transportation",
  "Full Day Hire",
];

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    pickupDate: "",
    pickupTime: "",
    dropLocation: "",
    passengers: "",
    notes: "",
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
      `Booking request from ${form.name || "website visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nPickup Date: ${form.pickupDate}\nPickup Time: ${form.pickupTime}\nDrop Location: ${form.dropLocation}\nPassengers: ${form.passengers}\n\nNotes:\n${form.notes}`,
    );
    window.location.href = `${siteConfig.emailHref}?subject=${subject}&body=${body}`;
  }

  const fieldClass =
    "w-full rounded-[3px] border border-brand-line bg-white px-4 py-3 text-sm text-brand-ink placeholder:text-brand-ink-muted focus:border-brand-navy focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          name="name"
          required
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className={fieldClass}
        />
        <input
          type="date"
          name="pickupDate"
          required
          aria-label="Pickup Date"
          value={form.pickupDate}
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
          type="time"
          name="pickupTime"
          required
          aria-label="Pickup Time"
          value={form.pickupTime}
          onChange={handleChange}
          className={fieldClass}
        />
        <input
          type="tel"
          name="phone"
          required
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className={fieldClass}
        />
        <input
          type="text"
          name="dropLocation"
          placeholder="Drop Location"
          value={form.dropLocation}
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
            Service Type
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <input
          type="number"
          name="passengers"
          min={1}
          placeholder="Passengers"
          value={form.passengers}
          onChange={handleChange}
          className={fieldClass}
        />
      </div>
      <textarea
        name="notes"
        rows={4}
        placeholder="Additional Notes"
        value={form.notes}
        onChange={handleChange}
        className={fieldClass}
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
      >
        Submit Request
      </button>
    </form>
  );
}
