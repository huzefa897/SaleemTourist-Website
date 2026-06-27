import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/corporate", label: "Corporate" },
  { href: "/fleet", label: "Fleet" },
  { href: "/about", label: "About" },
  { href: "/coverage", label: "Coverage" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="border-b border-brand-line bg-brand-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt={`${siteConfig.businessName} logo`}
            width={40}
            height={60}
            priority
            className="h-10 w-auto"
          />
          <span className="font-display text-lg font-medium text-brand-navy">
            {siteConfig.businessName}
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-brand-ink lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand-bronze"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex">
          <Link
            href="/book"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[3px] bg-brand-bronze px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-bronze-deep"
          >
            Request a Booking
          </Link>
        </div>
        <a
          href={siteConfig.phoneHref}
          className="text-sm font-medium text-brand-navy transition-colors hover:text-brand-bronze lg:hidden"
        >
          {siteConfig.phone}
        </a>
      </div>
    </header>
  );
}
