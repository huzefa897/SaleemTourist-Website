import type { Metadata } from "next";
import Link from "next/link";
import { Icon, icons } from "@/components/Icon";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Corporate Transportation | ${siteConfig.businessName}`,
  description:
    "Reliable corporate transportation for businesses — dedicated account support, automated billing, real-time tracking and 24/7 availability.",
};

const benefits = [
  "Dedicated Account Support",
  "Monthly & Automated Billing",
  "Real-time Ride Tracking",
  "Centralized Reporting",
  "SLA-driven Performance",
  "24/7 Availability",
];

const organizations = [
  "TATA",
  "Infosys",
  "Wipro",
  "Amazon",
  "Accenture",
  "HCL",
];

const stats = [
  { value: "500+", label: "Corporate Clients" },
  { value: "15K+", label: "Corporate Trips" },
  { value: "20+", label: "Years of Experience" },
  { value: "98%", label: "Client Retention" },
];

export default function CorporatePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-brand-navy">
        <svg
          className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] text-white/5 sm:-right-10"
          viewBox="0 0 200 320"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="100"
            cy="160"
            rx="70"
            ry="150"
            stroke="currentColor"
            strokeWidth="10"
          />
          <ellipse
            cx="100"
            cy="160"
            rx="55"
            ry="135"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
        <div className="relative mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:grid-cols-2 sm:py-24">
          <div className="flex flex-col gap-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-bronze">
              Corporate Transportation
            </p>
            <h1 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Built for Business. Backed by Experience.
            </h1>
            <p className="text-base text-white/70">
              We understand the importance of reliability and confidentiality in
              corporate travel. Our solutions are crafted to enhance
              productivity, reduce travel stress, and reflect your business
              values.
            </p>
            <ul className="mt-2 flex flex-col gap-3">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-sm text-white/90"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-bronze text-brand-bronze">
                    <Icon d="M5 12l4 4 10-10" className="h-3 w-3" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
            <Link
              href="/book"
              className="mt-2 inline-flex w-fit items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
            >
              Corporate Enquiry
            </Link>
          </div>
          <div className="flex items-center justify-center rounded-[4px] border border-white/10 bg-white/5">
            <Icon d={icons.briefcase} className="h-24 w-24 text-white/20" />
          </div>
        </div>
      </section>

      <section className="border-b border-brand-line bg-white py-12">
        <div className="mx-auto max-w-5xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand-ink-muted">
            Trusted by Leading Organizations
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
            {organizations.map((org) => (
              <p
                key={org}
                className="font-display text-lg font-semibold text-brand-slate"
              >
                {org}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-sand">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 py-12 text-center sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-semibold text-brand-navy sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-brand-ink-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
