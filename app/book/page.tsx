import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Request a Booking | ${siteConfig.businessName}`,
  description: `Request an executive chauffeur booking with ${siteConfig.businessName}. Fill in your trip details and our team will confirm shortly.`,
};

const steps = [
  "We will confirm your booking details.",
  "Our team will allocate your chauffeur and vehicle.",
  "You will receive booking confirmation.",
];

export default function BookPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
      <div className="text-center">
        <h1 className="font-display text-3xl font-medium leading-tight text-brand-navy sm:text-4xl">
          Request a Booking
        </h1>
        <p className="mt-3 text-base text-brand-ink-muted">
          Fill the details below and our team will get back to you shortly.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.55fr]">
        <div className="rounded-[4px] border border-brand-line bg-white p-6 sm:p-8">
          <BookingForm />
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <p className="font-display text-lg font-medium text-brand-navy">
              What happens next?
            </p>
            <ol className="mt-4 flex flex-col gap-4">
              {steps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-3 text-sm text-brand-ink-muted"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[4px] border border-brand-line bg-brand-sand p-5">
            <p className="text-xs uppercase tracking-wider text-brand-ink-muted">
              For immediate assistance
            </p>
            <p className="mt-1 text-sm text-brand-ink-muted">
              Call or WhatsApp us
            </p>
            <a
              href={siteConfig.phoneHref}
              className="mt-1 block font-display text-xl font-medium text-brand-navy hover:text-brand-bronze"
            >
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
