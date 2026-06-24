import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-8 text-sm text-zinc-600">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4">
        <p className="font-medium text-zinc-900">{siteConfig.businessName}</p>
        <p>{siteConfig.address}</p>
        <p>
          {siteConfig.phone} &middot; serving {siteConfig.serviceArea}
        </p>
        <p>&copy; {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
