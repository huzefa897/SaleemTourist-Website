export const siteConfig = {
  businessName: "SaleemTourist",
  tagline:
    "Executive chauffeur services delivered with professionalism and over two decades of trusted experience across Telangana & Andhra Pradesh.",
  phone: "+91 481 234 110",
  phoneHref: "tel:+91481234110",
  email: "info@saleemtourist.com",
  emailHref: "mailto:info@saleemtourist.com",
  whatsappNumber: "91481234110",
  address:
    "Amaan St No. 6, Owaisi Colony, Mannans Colony, KundetiGuda, Kishan Bagh, Hyderabad, Telangana 500064, India",
  serviceArea: "Hyderabad and outstation across Telangana & Andhra Pradesh",
  url: "https://example.com",
};

export function whatsappHref(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message,
  )}`;
}
