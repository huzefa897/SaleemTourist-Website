import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reviews from "@/components/Reviews";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";

const trustBadges = [
  "20+ years in service",
  "Professional, vetted chauffeurs",
  "50+ vehicle fleet",
  "Fixed fares, no surge pricing",
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <section className="flex flex-col items-center gap-6 py-16 text-center sm:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-bronze">
          Executive Chauffeur Service &middot; 20+ Years of Trust
        </p>
        <h1 className="font-display text-4xl font-medium leading-tight tracking-tight text-brand-navy sm:text-6xl">
          {siteConfig.businessName}
        </h1>
        <p className="max-w-2xl text-lg text-brand-ink-muted">
          {siteConfig.tagline}
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <WhatsAppButton message="Hi, I'd like to book a chauffeur." />
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center rounded-[3px] border border-brand-navy px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
          >
            Call {siteConfig.phone}
          </a>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 border-y border-brand-line py-6 text-center text-sm font-medium text-brand-ink sm:grid-cols-4">
        {trustBadges.map((badge) => (
          <div key={badge}>{badge}</div>
        ))}
      </section>

      <section className="py-16">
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

      <section className="py-16">
        <h2 className="mb-8 font-display text-3xl font-medium text-brand-navy">
          What Customers Say
        </h2>
        <Reviews />
      </section>
    </div>
  );
}
