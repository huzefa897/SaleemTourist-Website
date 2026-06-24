import type { Metadata } from "next";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About & Contact | ${siteConfig.businessName}`,
  description: `Contact ${siteConfig.businessName} for outstation taxi bookings. Serving ${siteConfig.serviceArea}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">About Us</h1>
      <p className="mt-3 text-zinc-600">
        {siteConfig.businessName} provides reliable outstation taxi service
        across {siteConfig.serviceArea}, with fixed fares and verified
        drivers.
      </p>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold">Contact</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div>
              <dt className="text-zinc-500">Phone</dt>
              <dd>
                <a href={siteConfig.phoneHref} className="font-medium">
                  {siteConfig.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">Address</dt>
              <dd className="font-medium">{siteConfig.address}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Service area</dt>
              <dd className="font-medium">{siteConfig.serviceArea}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <WhatsAppButton message="Hi, I have a question about your taxi service." />
          </div>
        </div>

        <div className="h-64 overflow-hidden rounded-lg border border-zinc-200">
          <iframe
            title="Location map"
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              siteConfig.address
            )}&output=embed`}
          />
        </div>
      </div>
    </div>
  );
}
