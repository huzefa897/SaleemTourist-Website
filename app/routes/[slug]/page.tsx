import { notFound } from "next/navigation";
import type { Metadata } from "next";
import WhatsAppButton from "@/components/WhatsAppButton";
import { routes, getRouteBySlug } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) return {};

  return {
    title: `${route.from} to ${route.to} | Executive Chauffeur Service, Fixed Fare`,
    description: route.blurb,
  };
}

export default async function RoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-bronze">
        Outstation Route
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-brand-navy sm:text-5xl">
        {route.from} to {route.to}
      </h1>
      <p className="mt-4 text-lg text-brand-ink-muted">{route.blurb}</p>

      <dl className="mt-10 grid grid-cols-2 gap-6 rounded-[4px] border border-brand-line bg-white p-6 shadow-brand sm:grid-cols-3">
        <div>
          <dt className="text-xs uppercase tracking-wider text-brand-ink-muted">
            Distance
          </dt>
          <dd className="mt-1 font-display text-2xl font-medium text-brand-navy">
            {route.distanceKm}{" "}
            <span className="text-base text-brand-ink-muted">km</span>
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-brand-ink-muted">
            Duration
          </dt>
          <dd className="mt-1 font-display text-2xl font-medium text-brand-navy">
            ~{route.durationHours}{" "}
            <span className="text-base text-brand-ink-muted">hrs</span>
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-brand-ink-muted">
            Fare from
          </dt>
          <dd className="mt-1 font-display text-2xl font-medium text-brand-bronze">
            ₹{route.fare.toLocaleString("en-IN")}
          </dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-wrap gap-3">
        <WhatsAppButton
          message={`Hi, I'd like to book a chauffeur from ${route.from} to ${route.to}.`}
        />
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center justify-center rounded-[3px] border border-brand-navy px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
        >
          Call {siteConfig.phone}
        </a>
      </div>
    </div>
  );
}
