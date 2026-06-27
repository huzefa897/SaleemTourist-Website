import { whatsappHref } from "@/lib/site-config";

export default function WhatsAppButton({
  message = "Hi, I'd like to book a chauffeur.",
  floating = false,
}: {
  message?: string;
  floating?: boolean;
}) {
  const href = whatsappHref(message);

  if (floating) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-bronze text-sm font-semibold tracking-wide text-white shadow-lg shadow-brand-bronze/30 transition-all hover:bg-brand-bronze-deep hover:shadow-xl"
      >
        Chat
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-[3px] bg-brand-bronze px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
    >
      Book on WhatsApp
    </a>
  );
}
