"use client";

import { useState } from "react";
import WhatsAppButton from "@/components/WhatsAppButton";

const RATE_PER_KM = 18;
const BASE_FARE = 500;

export default function FareCalculator() {
  const [distance, setDistance] = useState(150);

  const estimatedFare = BASE_FARE + distance * RATE_PER_KM;

  return (
    <div className="rounded-lg border border-zinc-200 p-6">
      <label htmlFor="distance" className="block text-sm font-medium">
        Trip distance (km)
      </label>
      <input
        id="distance"
        type="number"
        min={1}
        value={distance}
        onChange={(e) => setDistance(Number(e.target.value) || 0)}
        className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-2"
      />

      <p className="mt-6 text-sm text-zinc-500">Estimated fare</p>
      <p className="text-3xl font-bold">₹{estimatedFare}</p>
      <p className="mt-1 text-xs text-zinc-500">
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
