import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/fares", label: "Fares" },
  { href: "/fleet", label: "Fleet" },
  { href: "/about", label: "About" },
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
        <nav className="hidden items-center gap-7 text-sm font-medium text-brand-ink sm:flex">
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
        <a
          href={siteConfig.phoneHref}
          className="hidden text-sm font-medium text-brand-navy transition-colors hover:text-brand-bronze sm:inline"
        >
          {siteConfig.phone}
        </a>
      </div>
    </header>
  );
}
