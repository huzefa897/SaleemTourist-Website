import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import FleetGrid from "@/components/FleetGrid";

export const metadata: Metadata = {
  title: `Our Fleet | ${siteConfig.businessName}`,
  description:
    "Luxury vehicles for a comfortable and premium travel experience — sedans, SUVs, luxury vehicles, vans and buses.",
};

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
        Luxury vehicles for a comfortable and premium travel experience.
      </p>

      <FleetGrid />
    </div>
  );
}
