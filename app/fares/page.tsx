import type { Metadata } from "next";
import FareCalculator from "@/components/FareCalculator";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Fare Calculator | ${siteConfig.businessName}`,
  description:
    "Estimate your journey fare instantly based on trip distance. Fixed rates, no surge pricing.",
};

export default function FaresPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-bronze">
        Instant Estimate
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-brand-navy sm:text-5xl">
        Fare Calculator
      </h1>
      <p className="mt-4 text-lg text-brand-ink-muted">
        Get an instant fare estimate for your trip. Enter the distance below.
      </p>
      <div className="mt-10">
        <FareCalculator />
      </div>
    </div>
  );
}
