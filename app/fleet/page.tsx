import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Our Fleet | ${siteConfig.businessName}`,
  description: "Sedans, SUVs, and minivans available for outstation trips.",
};

const fleet = [
  { name: "Sedan", seats: 4, ac: true, examples: "Dzire, Etios" },
  { name: "SUV", seats: 6, ac: true, examples: "Innova, Ertiga" },
  { name: "Minivan", seats: 8, ac: true, examples: "Tempo Traveller" },
];

export default function FleetPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-bronze">
        The Fleet
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-brand-navy sm:text-5xl">
        Our Fleet
      </h1>
      <p className="mt-4 text-lg text-brand-ink-muted">
        Choose the vehicle that fits your trip. All cars are AC and
        well-maintained.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {fleet.map((vehicle) => (
          <div
            key={vehicle.name}
            className="rounded-[4px] border border-brand-line bg-white p-5"
          >
            <div className="mb-4 flex h-36 items-center justify-center rounded-[4px] bg-brand-sand text-xs uppercase tracking-wider text-brand-ink-muted">
              Photo coming soon
            </div>
            <p className="font-display text-xl font-medium text-brand-navy">
              {vehicle.name}
            </p>
            <p className="mt-1 text-sm text-brand-ink-muted">
              {vehicle.examples}
            </p>
            <p className="mt-3 text-xs uppercase tracking-wider text-brand-ink-muted">
              {vehicle.seats} seats &middot; {vehicle.ac ? "AC" : "Non-AC"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
