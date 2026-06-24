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
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Our Fleet</h1>
      <p className="mt-3 text-zinc-600">
        Choose the vehicle that fits your trip. All cars are AC and
        well-maintained.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {fleet.map((vehicle) => (
          <div
            key={vehicle.name}
            className="rounded-lg border border-zinc-200 p-4"
          >
            <div className="mb-4 flex h-32 items-center justify-center rounded-md bg-zinc-100 text-sm text-zinc-400">
              Photo coming soon
            </div>
            <p className="font-medium">{vehicle.name}</p>
            <p className="text-sm text-zinc-600">{vehicle.examples}</p>
            <p className="mt-2 text-sm text-zinc-500">
              {vehicle.seats} seats &middot; {vehicle.ac ? "AC" : "Non-AC"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
