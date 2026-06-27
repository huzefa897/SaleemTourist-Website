"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon, icons } from "@/components/Icon";

const categories = [
  "All Vehicles",
  "Sedans",
  "SUVs",
  "Luxury",
  "Vans & Buses",
] as const;
type Category = (typeof categories)[number];

const fleet: { name: string; category: Category; seats: string }[] = [
  { name: "Toyota Camry", category: "Sedans", seats: "4 Seats" },
  { name: "Mercedes-Benz E-Class", category: "Sedans", seats: "4 Seats" },
  { name: "Toyota Fortuner", category: "SUVs", seats: "6 Seats" },
  { name: "Toyota Innova Crysta", category: "SUVs", seats: "6 Seats" },
  { name: "Mercedes-Benz V-Class", category: "Luxury", seats: "6 Seats" },
  { name: "Toyota Innova Hycross", category: "SUVs", seats: "6 Seats" },
  { name: "Tempo Traveller", category: "Vans & Buses", seats: "13 Seater" },
  { name: "Luxury Coach", category: "Vans & Buses", seats: "30 Seater" },
];

export default function FleetGrid() {
  const [active, setActive] = useState<Category>("All Vehicles");
  const visible =
    active === "All Vehicles"
      ? fleet
      : fleet.filter((v) => v.category === active);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2 border-b border-brand-line pb-4">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-[3px] px-4 py-2 text-sm font-medium transition-colors ${
              active === category
                ? "bg-brand-navy text-white"
                : "text-brand-ink-muted hover:bg-brand-sand hover:text-brand-navy"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((vehicle) => (
          <div
            key={vehicle.name}
            className="rounded-[4px] border border-brand-line bg-white p-5"
          >
            <div className="mb-4 flex h-32 items-center justify-center rounded-[4px] bg-brand-sand text-brand-navy">
              <Icon d={icons.briefcase} className="h-10 w-10" />
            </div>
            <p className="font-display text-lg font-medium text-brand-navy">
              {vehicle.name}
            </p>
            <p className="mt-2 text-xs uppercase tracking-wider text-brand-ink-muted">
              {vehicle.category} &middot; {vehicle.seats}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[4px] border border-brand-line bg-brand-sand p-6 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-brand-ink-muted">
          All our vehicles are regularly serviced, insured and maintained to
          ensure your safety and comfort.
        </p>
        <Link
          href="/book"
          className="inline-flex shrink-0 items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
        >
          Request a Booking
        </Link>
      </div>
    </div>
  );
}
