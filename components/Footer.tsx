import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="mt-16 bg-brand-navy text-sm text-white/80">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-10">
        <p className="font-display text-lg font-medium text-white">
          {siteConfig.businessName}
        </p>
        <p>{siteConfig.address}</p>
        <p>
          <a
            href={siteConfig.phoneHref}
            className="text-white transition-colors hover:text-white/80"
          >
            {siteConfig.phone}
          </a>{" "}
          &middot; serving {siteConfig.serviceArea}
        </p>
        <p className="mt-4 text-xs text-white/60">
          &copy; {new Date().getFullYear()} {siteConfig.businessName}. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
