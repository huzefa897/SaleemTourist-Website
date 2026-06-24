import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reviews from "@/components/Reviews";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";

const trustBadges = [
  "10+ years in service",
  "Verified, background-checked drivers",
  "50+ vehicle fleet",
  "Fixed fares, no surge pricing",
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <section className="flex flex-col gap-6 py-12 text-center sm:py-20">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {siteConfig.businessName}
        </h1>
        <p className="text-lg text-zinc-600">{siteConfig.tagline}</p>
        <div className="flex justify-center gap-3">
          <WhatsAppButton message="Hi, I'd like to book a taxi." />
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center rounded-md border border-zinc-300 px-5 py-3 font-medium hover:bg-zinc-50"
          >
            Call {siteConfig.phone}
          </a>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 border-y border-zinc-200 py-6 text-center text-sm font-medium text-zinc-700 sm:grid-cols-4">
        {trustBadges.map((badge) => (
          <div key={badge}>{badge}</div>
        ))}
      </section>

      <section className="py-12">
        <h2 className="mb-6 text-2xl font-semibold">Popular Routes</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {routes.map((route) => (
            <Link
              key={route.slug}
              href={`/routes/${route.slug}`}
              className="rounded-lg border border-zinc-200 p-4 hover:border-zinc-400"
            >
              <p className="font-medium">
                {route.from} → {route.to}
              </p>
              <p className="text-sm text-zinc-600">
                {route.distanceKm} km &middot; from ₹{route.fare}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-12">
        <h2 className="mb-6 text-2xl font-semibold">What Customers Say</h2>
        <Reviews />
      </section>
    </div>
  );
}
