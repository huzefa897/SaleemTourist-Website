import type { Metadata } from "next";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About & Contact | ${siteConfig.businessName}`,
  description: `Contact ${siteConfig.businessName} for executive chauffeur and corporate transportation enquiries. Serving ${siteConfig.serviceArea}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-bronze">
        About &amp; Contact
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-brand-navy sm:text-5xl">
        About Us
      </h1>
      <p className="mt-4 text-lg text-brand-ink-muted">
        {siteConfig.businessName} provides executive chauffeur and corporate
        transportation services across {siteConfig.serviceArea}, with fixed
        fares and professionally trained chauffeurs.
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <div className="rounded-[4px] border border-brand-line bg-white p-6 shadow-brand">
          <h2 className="font-display text-xl font-medium text-brand-navy">
            Contact
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-brand-ink-muted">
                Phone
              </dt>
              <dd className="mt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="font-medium text-brand-navy hover:text-brand-bronze"
                >
                  {siteConfig.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-brand-ink-muted">
                Address
              </dt>
              <dd className="mt-1 text-brand-ink">{siteConfig.address}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-brand-ink-muted">
                Service area
              </dt>
              <dd className="mt-1 text-brand-ink">{siteConfig.serviceArea}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <WhatsAppButton message="Hi, I have a question about your chauffeur service." />
          </div>
        </div>

        <div className="h-64 overflow-hidden rounded-[4px] border border-brand-line sm:h-auto">
          <iframe
            title="Location map"
            className="h-full min-h-64 w-full"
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
