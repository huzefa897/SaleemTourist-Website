import Link from "next/link";
import Reviews from "@/components/Reviews";
import { Icon, icons } from "@/components/Icon";
import { routes } from "@/lib/routes";

const stats = [
  { icon: icons.award, value: "20+", label: "Years of Excellence" },
  { icon: icons.briefcase, value: "500+", label: "Corporate Clients" },
  { icon: icons.userCheck, value: "Professional", label: "Chauffeurs" },
  { icon: icons.clock, value: "24/7", label: "Availability" },
  { icon: icons.map, value: "Nationwide", label: "Transport Network" },
];

const services = [
  {
    icon: icons.plane,
    label: "Airport Transfers",
    blurb: "Punctual pickups and meet-and-greet at every terminal.",
  },
  {
    icon: icons.briefcase,
    label: "Corporate Travel",
    blurb: "Reliable mobility for executives and visiting teams.",
  },
  {
    icon: icons.road,
    label: "Outstation Travel",
    blurb: "Comfortable, fixed-fare journeys across Telangana & AP.",
  },
  {
    icon: icons.building,
    label: "Hotel Transfers",
    blurb: "Seamless arrivals and departures for guests and events.",
  },
];

export default function Home() {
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
        <div className="relative mx-auto flex max-w-5xl flex-col gap-6 px-4 py-20 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-bronze">
            Executive Chauffeur Services
          </p>
          <h1 className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Trusted Chauffeur Services in Hyderabad Since 2004
          </h1>
          <p className="max-w-xl text-base text-white/70 sm:text-lg">
            Executive transportation, airport transfers, outstation travel and
            corporate mobility — crafted around you.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
            >
              Request a Booking
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-[3px] border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-brand-line bg-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 py-10 text-center sm:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-2 text-brand-navy"
            >
              <Icon d={stat.icon} />
              <p className="font-display text-base font-semibold sm:text-lg">
                {stat.value}
              </p>
              <p className="text-xs text-brand-ink-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-bronze">
            Premium Chauffeur Services
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-brand-navy">
            Designed for every journey
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.label}
              href="/services"
              className="group overflow-hidden rounded-[4px] border border-brand-line bg-white transition-all hover:shadow-brand"
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-brand-sand text-brand-navy">
                <Icon d={service.icon} />
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <div>
                  <p className="font-display text-base font-medium text-brand-navy">
                    {service.label}
                  </p>
                  <p className="mt-1 text-xs text-brand-ink-muted">
                    {service.blurb}
                  </p>
                </div>
                <span className="text-brand-bronze transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-8 font-display text-3xl font-medium text-brand-navy">
          Popular Routes
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {routes.map((route) => (
            <Link
              key={route.slug}
              href={`/routes/${route.slug}`}
              className="group rounded-[4px] border border-brand-line bg-white p-5 transition-all hover:border-brand-navy hover:shadow-brand"
            >
              <p className="font-display text-lg font-medium text-brand-navy">
                {route.from} → {route.to}
              </p>
              <p className="mt-1 text-sm text-brand-ink-muted">
                {route.distanceKm} km &middot; from{" "}
                <span className="font-medium text-brand-bronze">
                  ₹{route.fare}
                </span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-8 font-display text-3xl font-medium text-brand-navy">
          What Customers Say
        </h2>
        <Reviews />
      </section>
    </div>
  );
}
