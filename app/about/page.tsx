import type { Metadata } from "next";
import { Icon, icons } from "@/components/Icon";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.businessName}`,
  description: `A legacy of trust and a commitment to excellence — ${siteConfig.businessName} has served Hyderabad with executive chauffeur services since 2004.`,
};

const pillars = [
  {
    icon: icons.shield,
    title: "Our Mission",
    body: "Deliver world-class chauffeur and transportation services with integrity and care.",
  },
  {
    icon: icons.userCheck,
    title: "Our Values",
    body: "Safety, punctuality, respect and customer-centric service in every journey.",
  },
  {
    icon: icons.award,
    title: "Our Commitment",
    body: "Excellence in every journey, every mile and every interaction.",
  },
];

const stats = [
  { value: "2004", label: "Established" },
  { value: "20+", label: "Years of Experience" },
  { value: "500+", label: "Happy Clients" },
  { value: "100%", label: "Commitment" },
];

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:grid-cols-2 sm:py-24">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-bronze">
              About {siteConfig.businessName}
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-brand-navy sm:text-5xl">
              A Legacy of Trust.
              <br />A Commitment to Excellence.
            </h1>
            <p className="mt-4 text-lg text-brand-ink-muted">
              For over two decades, {siteConfig.businessName} has been the
              trusted partner for individuals, executives and businesses across{" "}
              {siteConfig.serviceArea}.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-sand text-brand-navy">
                  <Icon d={pillar.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-medium text-brand-navy">
                    {pillar.title}
                  </p>
                  <p className="mt-1 text-sm text-brand-ink-muted">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[10px] bg-brand-navy">
          <svg
            className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-white/5"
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
          <div className="flex h-full min-h-72 items-center justify-center">
            <Icon d={icons.building} className="h-20 w-20 text-white/30" />
          </div>
        </div>
      </section>

      <section className="border-t border-brand-line bg-white">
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
