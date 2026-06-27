import type { Metadata } from "next";
import { Icon, icons } from "@/components/Icon";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.businessName}`,
  description: `Get in touch with ${siteConfig.businessName} for executive chauffeur and corporate transportation enquiries.`,
};

const details = [
  {
    icon: icons.phone,
    label: "Phone",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
  },
  {
    icon: icons.mail,
    label: "Email",
    value: siteConfig.email,
    href: siteConfig.emailHref,
  },
  { icon: icons.pin, label: "Address", value: siteConfig.address },
  { icon: icons.clock, label: "Hours", value: "24/7 Available" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr_1fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-bronze">
            Contact
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-brand-navy sm:text-4xl">
            Get in Touch
          </h1>
          <div className="mt-8 flex flex-col gap-5">
            {details.map((detail) => (
              <div key={detail.label} className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-sand text-brand-bronze">
                  <Icon d={detail.icon} className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-brand-ink-muted">
                    {detail.label}
                  </p>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="mt-0.5 block text-sm font-medium text-brand-navy hover:text-brand-bronze"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm text-brand-ink">
                      {detail.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[4px] border border-brand-line bg-white p-6">
          <ContactForm />
        </div>

        <div className="h-72 overflow-hidden rounded-[4px] border border-brand-line lg:h-auto">
          <iframe
            title="Location map"
            className="h-full min-h-72 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              siteConfig.address,
            )}&output=embed`}
          />
        </div>
      </div>
    </div>
  );
}
