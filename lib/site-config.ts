export const siteConfig = {
  businessName: "City Taxi Service",
  tagline: "Reliable outstation cabs, fixed fares, no surprises.",
  phone: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsappNumber: "919000000000",
  address: "123 Station Road, Pune, Maharashtra 411001",
  serviceArea: "Mumbai, Pune, and surrounding cities",
  url: "https://example.com",
};

export function whatsappHref(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
