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
    title: `${route.from} to ${route.to} Taxi | Fixed Fare, AC Cars`,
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
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        {route.from} to {route.to} Taxi
      </h1>
      <p className="mt-3 text-zinc-600">{route.blurb}</p>

      <dl className="mt-8 grid grid-cols-2 gap-4 rounded-lg border border-zinc-200 p-6 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-zinc-500">Distance</dt>
          <dd className="text-lg font-medium">{route.distanceKm} km</dd>
        </div>
        <div>
          <dt className="text-sm text-zinc-500">Duration</dt>
          <dd className="text-lg font-medium">~{route.durationHours} hrs</dd>
        </div>
        <div>
          <dt className="text-sm text-zinc-500">Fare from</dt>
          <dd className="text-lg font-medium">₹{route.fare}</dd>
        </div>
      </dl>

      <div className="mt-8 flex gap-3">
        <WhatsAppButton
          message={`Hi, I'd like to book a taxi from ${route.from} to ${route.to}.`}
        />
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center justify-center rounded-md border border-zinc-300 px-5 py-3 font-medium hover:bg-zinc-50"
        >
          Call {siteConfig.phone}
        </a>
      </div>
    </div>
  );
}
