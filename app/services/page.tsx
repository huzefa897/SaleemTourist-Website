import type { Metadata } from "next";
import Link from "next/link";
import { Icon, icons } from "@/components/Icon";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Our Services | ${siteConfig.businessName}`,
  description:
    "Comprehensive transportation solutions for business and leisure travelers — airport transfers, corporate transportation, executive chauffeur, outstation travel, and more.",
};

const services = [
  {
    icon: icons.plane,
    label: "Airport Transfers",
    blurb: "Timely pickups and drop-offs across Hyderabad.",
  },
  {
    icon: icons.briefcase,
    label: "Corporate Transportation",
    blurb: "Reliable, discreet and professional service.",
  },
  {
    icon: icons.userCheck,
    label: "Executive Chauffeur",
    blurb: "Personalized chauffeur service for executives.",
  },
  {
    icon: icons.road,
    label: "Outstation Travel",
    blurb: "Comfortable intercity journeys across India.",
  },
  {
    icon: icons.building,
    label: "Hotel Transportation",
    blurb: "Seamless transfers for hotel guests.",
  },
  {
    icon: icons.users,
    label: "Family Travel",
    blurb: "Safe and comfortable travel for families.",
  },
  {
    icon: icons.calendarHeart,
    label: "Event Transportation",
    blurb: "On-time travel for events and gatherings.",
  },
  {
    icon: icons.clock,
    label: "Full Day Hire",
    blurb: "Dedicated chauffeur for your schedule.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-bronze">
          What We Offer
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-brand-navy sm:text-5xl">
          Our Services
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-brand-ink-muted sm:text-lg">
          Comprehensive transportation solutions for business and leisure
          travelers.
        </p>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-16 sm:pb-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.label}
              className="overflow-hidden rounded-[4px] border border-brand-line bg-white transition-all hover:shadow-brand"
            >
              <div className="flex aspect-4/3 items-center justify-center bg-brand-sand text-brand-navy">
                <Icon d={service.icon} />
              </div>
              <div className="p-4">
                <p className="font-display text-base font-medium text-brand-navy">
                  {service.label}
                </p>
                <p className="mt-1 text-xs text-brand-ink-muted">
                  {service.blurb}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-brand-navy">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 px-4 py-10 text-center sm:flex-row sm:text-left">
          <p className="font-display text-xl font-medium text-white">
            Need a custom travel solution for your business?
            <span className="mt-1 block text-sm font-normal text-white/70">
              Our team is here to help you 24/7.
            </span>
          </p>
          <Link
            href="/corporate"
            className="inline-flex shrink-0 items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
          >
            Corporate Enquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
