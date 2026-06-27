import type { Metadata } from "next";
import Link from "next/link";
import { Icon, icons } from "@/components/Icon";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Our Coverage | ${siteConfig.businessName}`,
  description: `Serving Hyderabad, Telangana and across India with pride and reliability. Coverage areas for ${siteConfig.businessName}.`,
};

const areas = [
  {
    title: "Hyderabad",
    body: "All areas within Hyderabad city and suburbs.",
  },
  {
    title: "Telangana",
    body: "Statewide travel and major cities on request.",
  },
  {
    title: "Andhra Pradesh",
    body: "Intercity travel across major cities and towns.",
  },
  {
    title: "Outstation",
    body: "Long distance travel across India with comfort and care.",
  },
];

export default function CoveragePage() {
  return (
    <div>
      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:grid-cols-2 sm:py-24">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-bronze">
            Service Area
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-brand-navy sm:text-5xl">
            Our Coverage
          </h1>
          <p className="mt-4 text-lg text-brand-ink-muted">
            Serving Hyderabad, Telangana and across India with pride and
            reliability.
          </p>

          <div className="mt-8 flex flex-col gap-5">
            {areas.map((area) => (
              <div key={area.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-sand text-brand-navy">
                  <Icon d={icons.pin} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-medium text-brand-navy">
                    {area.title}
                  </p>
                  <p className="mt-1 text-sm text-brand-ink-muted">
                    {area.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center overflow-hidden rounded-[10px] border border-brand-line bg-brand-sand">
          <svg
            viewBox="0 0 240 280"
            className="h-72 w-60"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M70 20c40-10 90 5 110 40 15 28 5 55-10 80-20 32-10 70-35 95-22 22-55 18-80 0-28-20-40-55-35-90 4-30-2-60 10-90 8-18 25-30 40-35Z"
              fill="var(--color-line)"
              opacity="0.6"
            />
            <path
              d="M120 150c25-8 55 0 70 22 12 20 6 45-10 62-18 20-45 22-65 8-18-13-26-36-20-58 4-16 12-28 25-34Z"
              fill="var(--color-steel)"
              opacity="0.5"
            />
            <circle cx="95" cy="90" r="5" fill="var(--color-bronze)" />
            <text
              x="65"
              y="78"
              className="font-display"
              fontSize="11"
              fill="var(--color-navy)"
            >
              Hyderabad
            </text>
            <circle cx="150" cy="190" r="5" fill="var(--color-bronze)" />
            <text
              x="110"
              y="215"
              className="font-display"
              fontSize="11"
              fill="var(--color-navy)"
            >
              Andhra Pradesh
            </text>
            <text
              x="95"
              y="135"
              className="font-display"
              fontSize="11"
              fill="var(--color-navy)"
            >
              Telangana
            </text>
          </svg>
        </div>
      </section>

      <section className="bg-brand-navy">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 px-4 py-10 text-center sm:flex-row sm:text-left">
          <p className="text-base text-white">
            Have a destination outside our coverage?
            <span className="mt-1 block text-sm text-white/70">
              We&rsquo;ll be glad to help you plan.
            </span>
          </p>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
