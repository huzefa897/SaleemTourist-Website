import { whatsappHref } from "@/lib/site-config";

export default function WhatsAppButton({
  message = "Hi, I'd like to book a taxi.",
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
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700"
      >
        WA
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-md bg-green-600 px-5 py-3 font-medium text-white hover:bg-green-700"
    >
      Book on WhatsApp
    </a>
  );
}
