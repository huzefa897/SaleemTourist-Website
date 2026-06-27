"use client";

import { useState } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";

const RATE_PER_KM = 18;
const BASE_FARE = 500;

export default function FareCalculator() {
  const [distance, setDistance] = useState(150);

  const estimatedFare = BASE_FARE + distance * RATE_PER_KM;

  return (
    <div className="rounded-[4px] border border-brand-line bg-white p-6 shadow-brand">
      <label
        htmlFor="distance"
        className="block text-xs font-medium uppercase tracking-wider text-brand-ink-muted"
      >
        Trip distance (km)
      </label>
      <input
        id="distance"
        type="number"
        min={1}
        value={distance}
        onChange={(e) => setDistance(Number(e.target.value) || 0)}
        className="mt-2 w-full rounded-[3px] border border-brand-line bg-brand-cream px-3 py-2 text-lg text-brand-ink focus:border-brand-navy focus:outline-none focus:ring-1 focus:ring-brand-navy"
      />

      <p className="mt-6 text-xs uppercase tracking-wider text-brand-ink-muted">
        Estimated fare
      </p>
      <p className="font-display text-4xl font-medium text-brand-navy">
        ₹{estimatedFare.toLocaleString("en-IN")}
      </p>
      <p className="mt-1 text-xs text-brand-ink-muted">
        Base fare ₹{BASE_FARE} + ₹{RATE_PER_KM}/km. Final fare confirmed on
        booking.
      </p>

      <div className="mt-6">
        <WhatsAppButton
          message={`Hi, my estimated fare for a ${distance} km trip is ₹${estimatedFare}. I'd like to book.`}
        />
      </div>
    </div>
  );
}
