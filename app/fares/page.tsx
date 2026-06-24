import type { Metadata } from "next";
import FareCalculator from "@/components/FareCalculator";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Taxi Fare Calculator | ${siteConfig.businessName}`,
  description:
    "Estimate your taxi fare instantly based on trip distance. Fixed rates, no surge pricing.",
};

export default function FaresPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Fare Calculator</h1>
      <p className="mt-3 text-zinc-600">
        Get an instant fare estimate for your trip. Enter the distance below.
      </p>
      <div className="mt-8">
        <FareCalculator />
      </div>
    </div>
  );
}
